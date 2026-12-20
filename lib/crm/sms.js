import { activity, ensure, transaction } from './core.js';
import { recordWithdrawal, smsDetails, smsState } from './sms-events.js';
import { SMS_PURPOSE, smsNumber } from '../sms-consent.js';

export function withdrawSms(input, actor) {
  ensure(actor?.id && !actor.legacy && actor.role === 'admin', 'Named administrator required.', 403);
  ensure(['email', 'phone', 'customer_service'].includes(input.source), 'Select the request channel.');
  const reason = typeof input.reason === 'string' && input.reason.trim();
  ensure(reason && reason.length <= 500, 'Document the withdrawal request in up to 500 characters.');
  return transaction(db => {
    const contact = input.kind === 'contact';
    ensure(contact || input.kind === 'lead', 'Invalid recipient.');
    const person = db.prepare(contact ? 'SELECT * FROM crm_contacts WHERE id=?' : 'SELECT * FROM leads WHERE id=?').get(input.id);
    ensure(person, 'Recipient not found.', 404);
    const current = smsDetails(db, person, actor, input.kind);
    ensure(current.phone && current.phone === input.phone && current.target.version === input.version &&
      current.target.revision === input.revision, 'Recipient or consent changed. Refresh and review.', 409);
    const eventId = recordWithdrawal(db, {
      phone: current.phone, source: input.source, actor, reason,
      leadId: contact ? null : person.id, contactId: contact ? person.id : null,
    });
    activity(db, actor, 'sms_withdrawal', 'Recorded customer withdrawal. SMS event #' + eventId,
      { leadId: contact ? null : person.id, clientId: person.client_id });
    return { eventId };
  });
}

// Internal interface only. No HTTP route, provider client, credentials or SMS delivery.
// A future adapter must bind validateRequest to Twilio's SDK, token and fixed public URL.
// Its second argument is the complete, unmodified form parameter map.
export function processInboundSms({ signature, params }, adapter) {
  ensure(signature && adapter?.validateRequest?.(signature, params) === true, 'Invalid webhook signature.', 403);
  ensure(adapter.to && params.To === adapter.to && params.AccountSid === adapter.accountSid &&
    adapter.accountSid && /^SM[0-9a-f]{32}$/i.test(params.MessageSid), 'Unexpected message.', 403);
  const phone = smsNumber(params.From);
  ensure(phone && phone === params.From, 'Invalid sender.');
  const word = String(params.Body || '').trim().toUpperCase();
  const type = params.OptOutType || word;
  if (['STOP', 'STOPALL', 'UNSUBSCRIBE', 'CANCEL', 'END', 'QUIT', 'REVOKE', 'OPTOUT'].includes(type)) {
    return transaction(db => {
      const key = 'twilio:' + params.MessageSid;
      if (db.prepare('SELECT id FROM crm_sms_events WHERE provider_event_id=?').get(key)) return { replayed: true };
      const id = recordWithdrawal(db, { phone, source: 'sms_stop', eventId: key });
      activity(db, null, 'sms_stop', 'SMS opt-out recorded. Event #' + id);
      return { stopped: true };
    });
  }
  if (type === 'HELP' || type === 'INFO') return {
    // Configuration copy only. Never reply twice to provider-handled keywords.
    help: 'Projekts Vision support: info@projektsvision.com. Reply STOP to opt out.',
    providerHandled: Boolean(params.OptOutType),
  };
  return { ignored: true }; // START or any other inbound text cannot create a grant.
}

// There is deliberately no transport or request-controlled enable switch. All proposed
// manual/automated jobs, including retries, must be re-evaluated at dispatch time.
export function checkSmsDispatch(job, actor) {
  return transaction(db => {
    const lead = db.prepare('SELECT * FROM leads WHERE id=? AND archived_at IS NULL').get(job.leadId ?? null);
    const phone = smsNumber(job.to);
    const state = lead && smsState(db, lead, lead.id);
    const reasons = ['provider_disabled'];
    if (!actor?.id || actor.legacy || !['admin', 'sales'].includes(actor.role)) reasons.push('unauthorized');
    if (!phone || phone !== job.to) reasons.push('invalid_destination');
    if (job.purpose !== SMS_PURPOSE ||
        !['inquiry', 'consultation', 'proposal', 'support', 'project_update'].includes(job.kind)) reasons.push('out_of_scope');
    if (!state || state.phone !== phone || state.status !== 'granted') reasons.push('no_consent');
    if (state?.status === 'revoked') reasons.push('revoked');
    // Pin queued work to the original grant. Re-enrollment never revives old jobs.
    if (!state?.grantId || job.grantId !== state.grantId) reasons.push('stale_grant');
    if (lead?.contact_id) {
      const contact = db.prepare('SELECT * FROM crm_contacts WHERE id=? AND client_id=? AND archived_at IS NULL')
        .get(lead.contact_id, lead.client_id);
      if (!contact || smsState(db, contact, lead.id).grantId !== state.grantId ||
          smsNumber(contact.phone) !== phone) reasons.push('contact_changed');
    }
    activity(db, actor, 'sms_blocked', 'SMS blocked · ' + reasons.join(', '), { leadId: lead?.id });
    return { allowed: false, reasons };
  });
}
