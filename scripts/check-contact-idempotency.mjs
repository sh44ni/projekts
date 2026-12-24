import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
fs.mkdirSync('.local-seo',{recursive:true});
process.env.CRM_DB_PATH=path.resolve(`.local-seo/idempotency-${Date.now()}.sqlite`);
const {createContactLeadOnce,getCrmDb,closeCrmDb}=await import('../lib/crm-db.js');
try {
  const input={name:'Local QA',email:'local@example.test',phone:'+14155550199',projectType:'nextjs-seo-audit',source:'contact_form',brief:'Test only'};
  const first=createContactLeadOnce(input,'test-submission-1','same-payload');
  const retry=createContactLeadOnce(input,'test-submission-1','same-payload');
  assert.equal(first.replayed,false);assert.equal(retry.replayed,true);assert.equal(first.lead.id,retry.lead.id);
  assert.equal(getCrmDb().prepare('SELECT COUNT(*) AS n FROM leads').get().n,1);
  assert.throws(()=>createContactLeadOnce({...input,brief:'Changed'},'test-submission-1','different-payload'),e=>e.code==='CONTACT_SUBMISSION_CONFLICT');
  assert.equal(getCrmDb().prepare('SELECT COUNT(*) AS n FROM leads').get().n,1);
  const fresh=createContactLeadOnce(input,'test-submission-2','same-payload');assert.notEqual(fresh.lead.id,first.lead.id);
  assert.equal(fresh.lead.service_slug,'nextjs-seo-audit');
  console.log('Contact receipts passed retry, conflict, new-inquiry and service mapping checks in isolated SQLite.');
} finally { closeCrmDb(); }
