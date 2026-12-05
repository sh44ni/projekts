import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { CRM_COOKIE_NAME, getCrmActor } from "../../../../../../lib/crm-auth";
import {
  documentDetails,
  documentVersion,
} from "../../../../../../lib/crm/documents";
import { canAccess, formatMoney } from "../../../../../../lib/crm/definitions";
import PrintButton from "../../../../../../components/crm/workspace/PrintButton";
export const dynamic = "force-dynamic";
export default async function DocumentPrint({ params, searchParams }) {
  const actor = getCrmActor((await cookies()).get(CRM_COOKIE_NAME)?.value);
  if (!actor) return null;
  const { id } = await params,
    query = await searchParams;
  let current, historical;
  try {
    current = documentDetails(id);
    if (!canAccess(actor.role, `${current.kind}s`)) notFound();
    if (query.revision)
      historical = documentVersion(id, Number(query.revision));
  } catch {
    notFound();
  }
  const doc = historical
      ? {
          ...current,
          ...historical,
          status: "draft",
          number: null,
          status_date: null,
          revision: query.revision,
        }
      : current,
    content = doc.content,
    calc = content.calculation,
    money = (n) => formatMoney(n, doc.currency);
  return (
    <div className="cw-print-view">
      <div className="cw-print-toolbar">
        <p>
          {historical
            ? `Historical draft snapshot ${query.revision}.`
            : "Private document preview."}{" "}
          Printing does not send, sign or settle a document.
        </p>
        <PrintButton />
      </div>
      <article className="cw-paper">
        <header>
          <div>
            <strong>
              {content.issuer.legalName || "Issuing details incomplete"}
            </strong>
            <p>{content.issuer.address}</p>
            <p>
              {content.issuer.email} {content.issuer.phone}
            </p>
            {content.issuer.registration && (
              <p>{content.issuer.registration}</p>
            )}
          </div>
          <div>
            <h1>{doc.kind}</h1>
            <p>
              {doc.number || "DRAFT"} · {doc.status.replaceAll("_", " ")}
            </p>
            <p>Revision {doc.revision}</p>
            {doc.status_date && <p>Event date: {doc.status_date}</p>}
            {doc.due_date && <p>Due: {doc.due_date}</p>}
            {content.validUntil && <p>Valid until: {content.validUntil}</p>}
          </div>
        </header>
        <h2>{doc.title}</h2>
        <section>
          <h3>Prepared for</h3>
          <strong>{content.client.name}</strong>
          <p>{content.client.billingAddress}</p>
          <p>
            {content.client.email} {content.client.phone}
          </p>
        </section>
        <table>
          <thead>
            <tr>
              <th>Description</th>
              <th>Quantity</th>
              <th>Unit price</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {calc.lines.map((line, i) => (
              <tr key={i}>
                <td>{line.description}</td>
                <td>{line.quantity}</td>
                <td>{money(line.unitMinor)}</td>
                <td>{money(line.totalMinor)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <dl className="cw-paper-totals">
          <dt>Subtotal</dt>
          <dd>{money(calc.subtotalMinor)}</dd>
          <dt>Discount</dt>
          <dd>{money(calc.discountMinor)}</dd>
          <dt>Tax ({calc.taxRate}%)</dt>
          <dd>{money(calc.taxMinor)}</dd>
          <dt>Total · {doc.currency}</dt>
          <dd>
            <strong>{money(calc.totalMinor)}</strong>
          </dd>
        </dl>
        {[
          ["scope", "Scope and deliverables"],
          ["schedule", "Schedule"],
          ["milestones", "Payment milestones"],
          ["exclusions", "Exclusions"],
          ["terms", "Terms"],
        ].map(
          ([key, title]) =>
            content[key] && (
              <section key={key}>
                <h3>{title}</h3>
                <p>{content[key]}</p>
              </section>
            ),
        )}
        {doc.kind === "contract" && content.signerName && (
          <section>
            <h3>Intended signer</h3>
            <p>
              {content.signerName} · {content.signerEmail}
            </p>
            <p>
              External signing evidence is recorded separately in the workspace.
            </p>
          </section>
        )}
        {doc.kind === "invoice" && content.issuer.paymentInstructions && (
          <section>
            <h3>Payment instructions</h3>
            <p>{content.issuer.paymentInstructions}</p>
          </section>
        )}
        {!historical && doc.credits?.length > 0 && (
          <section>
            <h3>Recorded credits</h3>
            {doc.credits.map((credit) => (
              <p key={credit.id}>
                {credit.number} · {money(credit.amount_minor)} · {credit.reason}
              </p>
            ))}
          </section>
        )}
        <footer>
          {doc.number || "Private draft"} ·{" "}
          {content.issuer.legalName || "Issuing details incomplete"}
        </footer>
      </article>
    </div>
  );
}
