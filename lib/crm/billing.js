import { getCrmDb } from "../crm-db.js";
import { toMinor } from "./money.js";
import {
  documentDetails,
  invoiceBalance,
  numberDocument,
  today,
} from "./documents.js";
import {
  ensure,
  text,
  now,
  id,
  transaction,
  version,
  activity,
  dateOnly,
} from "./core.js";

export function recordPayment(input, actor) {
  return transaction((db) => {
    const document = db
      .prepare("SELECT * FROM crm_documents WHERE id=?")
      .get(input.document_id);
    version(document, input.version);
    ensure(
      document.kind === "invoice" && document.status === "issued",
      "Select an issued invoice.",
    );
    let payment;
    if (input.payment_id) {
      payment = db
        .prepare(
          "SELECT * FROM crm_payments WHERE id=? AND reversed_at IS NULL",
        )
        .get(input.payment_id);
      ensure(
        payment &&
          payment.client_id === document.client_id &&
          payment.currency === document.currency,
        "Receipt does not match this client and currency.",
      );
    } else {
      ensure(
        input.verified === true,
        "Confirm that this receipt has been verified.",
      );
      const amount = toMinor(input.amount, document.currency);
      ensure(amount > 0, "Payment amount must be positive.");
      const paidDate = dateOnly(input.paid_date, true);
      ensure(
        paidDate <= today(),
        "A received payment cannot be dated in the future.",
      );
      const method = text(input.method, 40),
        reference = text(input.reference, 160).toUpperCase();
      ensure(
        ["bank", "cash", "card", "other"].includes(method) &&
          reference.length >= 3,
        "Choose a method and enter a payment reference.",
      );
      ensure(
        !db
          .prepare("SELECT id FROM crm_payments WHERE method=? AND reference=?")
          .get(method, reference),
        "This receipt reference is already recorded. Allocate the existing receipt instead.",
        409,
      );
      if (input.evidence_file_id)
        ensure(
          db
            .prepare("SELECT id FROM crm_files WHERE id=? AND document_id=?")
            .get(input.evidence_file_id, document.id),
          "Receipt evidence is not linked to this invoice.",
        );
      const paymentId = id();
      db.prepare(
        "INSERT INTO crm_payments(id,client_id,currency,amount_minor,paid_date,method,reference,note,evidence_file_id,verified_by,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)",
      ).run(
        paymentId,
        document.client_id,
        document.currency,
        amount,
        paidDate,
        method,
        reference,
        text(input.note, 2000),
        input.evidence_file_id || null,
        actor.id,
        now(),
      );
      payment = db
        .prepare("SELECT * FROM crm_payments WHERE id=?")
        .get(paymentId);
    }
    const allocated = db
      .prepare(
        "SELECT COALESCE(SUM(amount_minor),0) AS n FROM crm_allocations WHERE payment_id=? AND released_at IS NULL",
      )
      .get(payment.id).n;
    const available = payment.amount_minor - allocated,
      balance = invoiceBalance(db, document).balanceMinor;
    const allocation =
      input.allocate_amount === ""
        ? 0
        : input.allocate_amount === undefined
          ? Math.min(available, balance)
          : toMinor(input.allocate_amount, document.currency);
    ensure(
      allocation >= 0 && allocation <= available && allocation <= balance,
      "Allocation exceeds the receipt available or invoice outstanding amount.",
    );
    if (allocation)
      db.prepare(
        "INSERT INTO crm_allocations(id,payment_id,document_id,amount_minor,created_at) VALUES(?,?,?,?,?)",
      ).run(id(), payment.id, document.id, allocation, now());
    db.prepare(
      "UPDATE crm_documents SET version=version+1,updated_at=? WHERE id=?",
    ).run(now(), document.id);
    activity(
      db,
      actor,
      "payment_recorded",
      `Recorded receipt ${payment.reference}; allocated ${allocation} minor units in ${document.currency}. Unapplied funds remain available to this client.`,
      { documentId: document.id, clientId: document.client_id },
    );
    return documentDetails(document.id);
  });
}
export function reversePayment(input, actor) {
  return transaction((db) => {
    const payment = db
      .prepare("SELECT * FROM crm_payments WHERE id=?")
      .get(input.payment_id);
    ensure(payment && !payment.reversed_at, "Active receipt not found.", 404);
    ensure(text(input.reason, 2000).length >= 3, "Record the reversal reason.");
    const docs = db
      .prepare(
        "SELECT DISTINCT document_id FROM crm_allocations WHERE payment_id=?",
      )
      .all(payment.id);
    db.prepare(
      "UPDATE crm_payments SET reversed_at=?,reversal_reason=? WHERE id=?",
    ).run(now(), text(input.reason, 2000), payment.id);
    for (const row of docs) {
      db.prepare(
        "UPDATE crm_documents SET version=version+1,updated_at=? WHERE id=?",
      ).run(now(), row.document_id);
      activity(
        db,
        actor,
        "payment_reversed",
        `Reversed the receipt record ${payment.reference}: ${text(input.reason, 2000)}. No bank transaction was performed.`,
        { documentId: row.document_id, clientId: payment.client_id },
      );
    }
    return { saved: true };
  });
}
export function releaseAllocation(input, actor) {
  return transaction((db) => {
    const allocation = db
      .prepare(
        "SELECT a.*,p.client_id,p.reversed_at FROM crm_allocations a JOIN crm_payments p ON p.id=a.payment_id WHERE a.id=?",
      )
      .get(input.allocation_id);
    ensure(
      allocation && !allocation.reversed_at && !allocation.released_at,
      "Active allocation not found.",
      404,
    );
    ensure(
      text(input.reason, 2000).length >= 3,
      "Record why this allocation is being released.",
    );
    const doc = db
      .prepare("SELECT * FROM crm_documents WHERE id=?")
      .get(allocation.document_id);
    version(doc, input.version);
    // Retain the original allocation as an audit event before releasing its funds.
    activity(
      db,
      actor,
      "allocation_released",
      `Released allocation ${allocation.id} of ${allocation.amount_minor} minor units from receipt ${allocation.payment_id}: ${text(input.reason, 2000)}`,
      { documentId: doc.id, clientId: allocation.client_id },
    );
    db.prepare(
      "UPDATE crm_allocations SET released_at=?,release_reason=? WHERE id=?",
    ).run(now(), text(input.reason, 2000), allocation.id);
    db.prepare(
      "UPDATE crm_documents SET version=version+1,updated_at=? WHERE id=?",
    ).run(now(), doc.id);
    return documentDetails(doc.id);
  });
}
export function creditInvoice(input, actor) {
  return transaction((db) => {
    const doc = db
      .prepare("SELECT * FROM crm_documents WHERE id=?")
      .get(input.id);
    version(doc, input.version);
    ensure(
      doc.kind === "invoice" && doc.status === "issued",
      "Select an issued invoice.",
    );
    const amount = toMinor(input.amount, doc.currency);
    ensure(
      amount > 0 && amount <= invoiceBalance(db, doc).balanceMinor,
      "Credit must be positive and no greater than the unallocated outstanding amount. Release payment allocations first if needed.",
    );
    ensure(text(input.reason, 2000).length >= 3, "Record the credit reason.");
    const number = numberDocument(db, "credit");
    db.prepare("INSERT INTO crm_credits VALUES(?,?,?,?,?,?,?)").run(
      id(),
      doc.id,
      number,
      amount,
      text(input.reason, 2000),
      actor.id,
      now(),
    );
    db.prepare(
      "UPDATE crm_documents SET version=version+1,updated_at=? WHERE id=?",
    ).run(now(), doc.id);
    activity(
      db,
      actor,
      "credit_issued",
      `Issued credit ${number}: ${text(input.reason, 2000)}`,
      { documentId: doc.id, clientId: doc.client_id },
    );
    return documentDetails(doc.id);
  });
}
export function billingSummary() {
  const db = getCrmDb(),
    rows = db
      .prepare(
        "SELECT * FROM crm_documents WHERE kind='invoice' AND status='issued'",
      )
      .all(),
    currencies = {};
  for (const row of rows) {
    const balance = invoiceBalance(db, row),
      group = (currencies[row.currency] ||= {
        currency: row.currency,
        issuedMinor: 0,
        creditsMinor: 0,
        allocatedMinor: 0,
        outstandingMinor: 0,
        overdueCount: 0,
      });
    group.issuedMinor += row.total_minor;
    group.creditsMinor += balance.creditMinor;
    group.allocatedMinor += balance.paidMinor;
    group.outstandingMinor += balance.balanceMinor;
    if (balance.displayStatus === "overdue") group.overdueCount++;
  }
  return {
    currencies: Object.values(currencies),
    qualification:
      "Operational invoice and recorded-payment totals. No bank balance or general ledger.",
  };
}
