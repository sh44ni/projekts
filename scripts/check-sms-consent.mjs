// Isolated domain checks. Twilio signature verification is injected as a mock.
// No network, real credentials, messages or production records.
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const root = mkdtempSync(join(tmpdir(), 'projekts-sms-'));
Object.assign(process.env, {
  CRM_DB_PATH: join(root, 'fixture.sqlite'), CRM_DOCUMENTS_PATH: join(root, 'files'),
  CRM_ADMIN_PASSWORD: 'Local isolated SMS test', CONTACT_WEBHOOK_URL: '', RESEND_API_KEY: '',
});
const { createContactLeadOnce, getCrmDb, closeCrmDb } = await import('../lib/crm-db.js');
const { SMS_PURPOSE, smsNumber, validateSms } = await import('../lib/sms-consent.js');
const { smsDetails, smsState } = await import('../lib/crm/sms-events.js');
const { processInboundSms, withdrawSms, checkSmsDispatch } = await import('../lib/crm/sms.js');
const { createLead, leadDetails, saveLead } = await import('../lib/crm/leads.js');
const { clientFromLead, clientDetails, addContact } = await import('../lib/crm/clients.js');
const admin = { id: 'qa-admin', role: 'admin', name: 'Fixture' };
const sales = { ...admin, role: 'sales' };
const db = getCrmDb();
const phone = '+14155550133';
const details = lead => leadDetails(lead.id, admin).sms;
function submit(granted, key = randomUUID(), number = phone) {
  const errors = {};
  const sms = validateSms({ smsConsent: granted, phone: number }, errors);
  assert.deepEqual(errors, {});
  return createContactLeadOnce({
    name: 'Example', email: 'example@example.test', phone: number,
    sms: { ...sms, path: '/contact?private=yes', source: 'contact_form' },
  }, key, key).lead;
}
try {
  assert.equal(smsNumber('+92 300 1234567'), '+923001234567');
  assert.equal(smsNumber('415 555 0133'), phone);
  for (const bad of ['text +1 415 555 0133', phone+' ext 12', '', '123', 42, null]) {
    assert.equal(smsNumber(bad), null);
    const errors = {};
    validateSms({ smsConsent: true, phone: bad }, errors);
    assert.ok(errors.phone);
  }
  for (const smsConsent of ['true', 'false', null, [], {}, 1, 0]) {
    const errors = {};
    validateSms({smsConsent, phone}, errors);
    assert.ok(errors.smsConsent);
  }
  const legacy = createLead({ name: 'Legacy', phone, smsConsent: true }, admin);
  assert.equal(details(legacy).status, 'unknown');
  assert.equal(details(submit(false)).status, 'not_granted');
  assert.equal(details(submit(false,randomUUID(), '')).status, 'not_granted');
  const key = randomUUID();
  const a = submit(true, key), b = submit(true);
  assert.equal(submit(true, key).id, a.id);
  const state = details(a);
  assert.equal(state.events.length, 1);
  assert.equal(state.status, 'granted');
  assert.equal(state.events[0].page_url, 'https://projektsvision.com/contact');
  assert.equal(state.events[0].sender, 'Projekts Vision Private Limited');
  assert.equal(state.events[0].wording, 'I agree to receive text messages from Projekts Vision Pvt. Ltd. about my inquiry and any subsequent client-project updates at the number provided. Message frequency varies. Message and data rates may apply. Reply STOP to opt out, HELP for help.');
  assert.equal(smsDetails(db,a,sales).events, undefined);
  assert.equal(smsDetails(db,a,{...admin,legacy:true}), undefined);
  assert.equal(smsDetails(db,a,{role:'finance'}), undefined);
  assert.equal(smsState(db,{...a,email:'another@example.test'},a.id).status,'unknown');
  for (const sql of ["UPDATE crm_sms_events SET source='x'",'DELETE FROM crm_sms_events']) {
    assert.throws(() => db.exec(sql), /append-only/);
  }
  const job = { leadId: a.id, grantId: state.grantId, to: phone, purpose: SMS_PURPOSE, kind: 'consultation' };
  const gate = (overrides,actor = admin) => {
    const result = checkSmsDispatch({ ...job, ...overrides }, actor);
    assert.equal(result.allowed, false);
    return result.reasons;
  };
  assert.deepEqual(gate({}), ['provider_disabled']);
  assert.ok(gate({leadId:legacy.id}).includes('no_consent'));
  assert.ok(gate({kind:'marketing'}).includes('out_of_scope'));
  assert.ok(gate({purpose:'promotion'}).includes('out_of_scope'));
  assert.ok(gate({to:'invalid'}).includes('invalid_destination'));
  assert.ok(gate({},{role:'finance'}).includes('unauthorized'));
  const client = clientFromLead({lead_id:a.id,version:a.version},admin);
  const contact = () => clientDetails(client.id,admin,true).contacts[0];
  assert.equal(contact().sms.status,'granted');
  assert.equal(clientDetails(client.id,{role:'finance'},true).contacts[0].sms,undefined);
  const stop = { signature:'valid-fixture', params:{ From:phone, To:'+18005550123',
    MessageSid:'SM'+'a'.repeat(32), AccountSid:'fixture', OptOutType:'STOP', Body:'Stop' } };
  const mock = {to:stop.params.To, accountSid:'fixture', validateRequest:(sig,params)=>sig==='valid-fixture' && !!params};
  const inbound = changes => processInboundSms({...stop,params:{...stop.params,...changes}}, mock);
  assert.throws(()=>processInboundSms({...stop,signature:'invalid'},mock),e=>e.status===403);
  assert.throws(()=>inbound({To:'+18005550124'}),e=>e.status===403);
  assert.equal(details(b).status,'granted');
  assert.equal(inbound({}).stopped,true);
  assert.equal(inbound({}).replayed,true);
  assert.equal(db.prepare("SELECT COUNT(*) n FROM crm_activities WHERE kind='sms_stop'").get().n,1);
  assert.equal(details(a).status,'revoked');
  assert.equal(details(b).status,'revoked');
  assert.equal(contact().sms.status,'revoked');
  assert.equal(details(submit(false)).status,'revoked');
  assert.equal(details(submit(true,key)).status,'revoked');
  assert.equal(inbound({OptOutType:'START'}).ignored,true);
  assert.match(inbound({OptOutType:'HELP'}).help,/Projekts Vision.*info@projektsvision.com/);
  assert.ok(gate({scheduled:true,provider:'another'}).includes('revoked'));
  const newer = submit(true);
  assert.equal(details(newer).status,'granted');
  assert.equal(details(a).status,'revoked');
  assert.ok(gate({leadId:newer.id}).includes('stale_grant'));
  const request = {...details(newer).target, source:'email', reason:'Fixture request'};
  assert.throws(()=>withdrawSms(request,sales),e=>e.status===403);
  assert.throws(()=>withdrawSms({...request,reason:' '},admin));
  withdrawSms(request,admin);
  assert.throws(()=>withdrawSms(request,admin),e=>e.status===409);
  assert.equal(details(newer).events[0].actor_id,admin.id);
  assert.equal(details(newer).status,'revoked');
  assert.equal(details(newer).events.filter(event => event.lead_id === newer.id).length,2);
  assert.equal(details(a).events[0].reason, undefined);
  assert.equal(details(a).events.some(event => event.source === 'sms_stop'), true);
  const alternate = '+14155550134';
  addContact({...contact(),phone:alternate},admin);
  assert.equal(contact().sms.status,'unknown');
  assert.ok(gate({}).includes('contact_changed'));
  const edit = submit(true);
  saveLead({id:edit.id,version:edit.version,phone:alternate},admin);
  assert.equal(details(edit).status,'unknown');
  assert.equal(details(edit).events[0].phone,phone);
  assert.ok(db.prepare("SELECT COUNT(*) n FROM crm_activities WHERE kind='sms_blocked'").get().n>=8);
  assert.equal(db.prepare('PRAGMA integrity_check').get().integrity_check, 'ok');
  console.log('SMS domain passed: validation, history, roles, phone binding, duplicate suppression, mock signature/STOP/HELP, replay, re-opt-in, scheduled and manual blocks.');
} finally { closeCrmDb(); }
