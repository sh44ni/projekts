import { publicPath } from '../lead-context.js';
import { SMS_DISCLOSURE, SMS_PURPOSE, SMS_SENDER, SMS_VERSION, smsNumber } from '../sms-consent.js';

const identity = value => String(value || '').trim().toLowerCase();

function sourceUrl(raw) {
  if (typeof raw !== 'string' || !raw.startsWith('/')) return null;
  const path = raw.split(/[?#]/)[0].replace(/\/$/, '') || '/';
  // Only known public routes. Do not store arbitrary URLs, tokens or query strings.
  return publicPath(path) || /^\/lp\/[a-z0-9-]{1,100}$/.test(path) || ['/privacy', '/terms'].includes(path)
    ? 'https://projektsvision.com' + path : null;
}

// Called only on first acceptance, inside the same transaction as the lead and receipt.
export function recordSmsChoice(db, lead, input, submissionId) {
  const { granted, number, path, source } = input.sms;
  if (typeof granted !== 'boolean') throw Error('Invalid SMS choice.');
  if (granted && (!number || number !== smsNumber(lead.phone) ||
      !lead.email || identity(lead.email) !== identity(input.email))) {
    throw Error('SMS recipient does not match the submitted inquiry.');
  }
  db.prepare('INSERT INTO crm_sms_events ' +
    '(lead_id,recipient_email,phone,sender,purpose,status,created_at,source,page_url,wording,wording_version,submission_id) ' +
    'VALUES(?,?,?,?,?,?,?,?,?,?,?,?)').run(
    lead.id, identity(input.email), number, SMS_SENDER, SMS_PURPOSE,
    granted ? 'granted' : 'not_granted', new Date().toISOString(), source,
    sourceUrl(path), input.sms.present ? SMS_DISCLOSURE : null, input.sms.present ? SMS_VERSION : null, submissionId,
  );
}

export function recordWithdrawal(db, { phone, leadId, contactId, source, actor, reason, eventId }) {
  return db.prepare("INSERT INTO crm_sms_events " +
    "(lead_id,contact_id,phone,sender,purpose,status,created_at,source,actor_id,actor_name,reason,provider_event_id) " +
    "VALUES(?,?,?,?,?,'revoked',?,?,?,?,?,?)").run(
    leadId ?? null, contactId ?? null, phone, SMS_SENDER, SMS_PURPOSE, new Date().toISOString(),
    source, actor?.id ?? null, actor?.name ?? null, reason ?? null, eventId ?? null,
  ).lastInsertRowid;
}

// A grant belongs to one recipient. A withdrawal applies to the sender's entire
// program for that destination, even when there is no matching lead yet.
export function smsState(db, person, leadId) {
  const phone = smsNumber(person.phone);
  const last = leadId && (!person.phone || phone) ? db.prepare(
    'SELECT id,status,created_at,source,wording_version FROM crm_sms_events ' +
    'WHERE lead_id=? AND recipient_email=? AND phone IS ? AND sender=? AND purpose=? ORDER BY id DESC LIMIT 1',
  ).get(leadId, identity(person.email), phone, SMS_SENDER, SMS_PURPOSE) : null;
  const stop = phone && db.prepare(
    "SELECT id,created_at,source FROM crm_sms_events WHERE phone=? AND sender=? AND purpose=? " +
    "AND status='revoked' ORDER BY id DESC LIMIT 1",
  ).get(phone, SMS_SENDER, SMS_PURPOSE);
  const revoked = stop && !(last?.status === 'granted' && last.id > stop.id);
  const status = revoked ? 'revoked' : last?.status || 'unknown';
  return {
    status, phone,
    grantedAt: last?.status === 'granted' ? last.created_at : null,
    source: last?.source, version: last?.wording_version,
    revokedAt: revoked ? stop.created_at : null, revokedVia: revoked ? stop.source : null,
    grantId: status === 'granted' ? last.id : null,
  };
}

// Only an actual conversion link can carry proof to a CRM contact. A copied
// address, a matching phone number or another employee of a company cannot.
export function smsDetails(db, person, actor, kind = 'lead') {
  if (actor?.legacy || !['admin', 'sales'].includes(actor?.role)) return undefined;
  const contact = kind === 'contact';
  const leadId = contact ? db.prepare(
    'SELECT id FROM leads WHERE client_id=? AND contact_id=? AND archived_at IS NULL ORDER BY id DESC LIMIT 1',
  ).get(person.client_id, person.id)?.id : person.id;
  const state = smsState(db, person, leadId);
  if (actor.role !== 'admin') return state;
  // Show withdrawals from the linked contact as well as the original lead.
  // On duplicates only expose the suppression time and channel, never another
  // customer's identity, staff notes or affirmative evidence.
  const owner = leadId ?? null;
  const linked = contact ? person.id : person.contact_id ?? null;
  const events = db.prepare(
    "SELECT * FROM crm_sms_events WHERE lead_id=? OR contact_id=? OR " +
    "(status='revoked' AND sender=? AND purpose=? AND (phone=? OR phone IN " +
    "(SELECT phone FROM crm_sms_events WHERE lead_id=?))) ORDER BY id DESC",
  ).all(owner, linked, SMS_SENDER, SMS_PURPOSE, state.phone, owner).map(event => {
    if ((owner && event.lead_id === owner) || (linked && event.contact_id === linked)) return event;
    const { id, phone, sender, purpose, status, created_at, source } = event;
    return { id, phone, sender, purpose, status, created_at, source };
  });
  const revision = state.phone && db.prepare(
    'SELECT max(id) id FROM crm_sms_events WHERE phone=? AND sender=? AND purpose=?',
  ).get(state.phone, SMS_SENDER, SMS_PURPOSE).id;
  return { ...state, events, target: { kind, id: person.id, version: person.version, phone: state.phone, revision } };
}
