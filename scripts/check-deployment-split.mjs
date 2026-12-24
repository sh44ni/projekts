import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import net from 'node:net';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { randomBytes, randomUUID } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { signRequest, verifyRequest, chatCookie } from '../packages/contracts/site-api.js';
import { proxySiteRequest } from '../apps/website/lib/site-api.js';

const wait = ms => new Promise(r => setTimeout(r, ms));
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pv-split-'));
const secret = randomBytes(32).toString('hex');
process.env.NODE_ENV = 'test';
process.env.SITE_API_SECRET = secret;
let checks = 0;
function equal(actual, expected, label) { assert.equal(actual, expected, label); checks++; }
const bytes = Buffer.from('{"fixture":true}');
const headers = new Headers({ 'content-type': 'application/json', cookie: 'pv_chat_auth=fixture' });
Object.entries(signRequest({ method: 'POST', path: '/api/site/v1/contact?x=1', body: bytes, headers, secret })).forEach(([k,v])=>headers.set(k,v));
const verify = overrides => verifyRequest({ method: 'POST', path: '/api/site/v1/contact?x=1', body: bytes, headers, secret, ...overrides });
equal(verify(), true, 'Valid signature');
equal(verify({ body: Buffer.from('changed') }), false, 'Body tampering');
equal(verify({ path: '/api/site/v1/contact?x=2' }), false, 'Query tampering');
equal(verify({ now: Date.now()+100000 }), false, 'Expired signature');
const modified = new Headers(headers); modified.set('cookie', 'pv_chat_auth=other');
equal(verify({ headers: modified }), false, 'Session tampering');
equal(chatCookie('pv_crm_session=private; pv_chat_auth=visitor; unrelated=secret'), 'pv_chat_auth=visitor');

const port = await new Promise((resolve,reject)=>{const s=net.createServer();s.once('error',reject);s.listen(0,'127.0.0.1',()=>{const p=s.address().port;s.close(()=>resolve(p));});});
const base = `http://127.0.0.1:${port}`;
const dbFile = path.join(root, 'crm.sqlite');
// Intercept the real Resend request in the isolated child. No production credentials or mail.
const alertLog = path.join(root,'alerts.jsonl');
const preload = path.join(root,'mock-resend.cjs');
fs.writeFileSync(preload, `
  const fs = require('node:fs');
  const original = globalThis.fetch;
  globalThis.fetch = async (input, opts) => {
    if (String(input?.url || input) !== 'https://api.resend.com/emails') return original(input, opts);
    if (opts.headers.Authorization !== 'Bearer fixture-only') throw Error('Unexpected mail configuration');
    const payload = JSON.parse(opts.body);
    fs.appendFileSync(${JSON.stringify(alertLog)}, JSON.stringify({...payload, key:opts.headers['Idempotency-Key']})+'\\n');
    return payload.reply_to==='failure@example.test' ? new Response(null,{status:503}) : Response.json({id:'fixture'});
  };
`);
const alerts = () => fs.existsSync(alertLog) ? fs.readFileSync(alertLog,'utf8').trim().split('\n').map(line=>JSON.parse(line)) : [];
const child = spawn(process.execPath, ['--require',preload,'node_modules/next/dist/bin/next','start','apps/control','--hostname','127.0.0.1','--port',String(port)], {
  env: { ...process.env, NODE_ENV:'production', CRM_DB_PATH:dbFile, CRM_DOCUMENTS_PATH:path.join(root,'files'), CRM_ADMIN_PASSWORD:'Isolated split fixture', CRM_APP_ORIGIN:base, SITE_API_SECRET:secret, LEGACY_SITE_HOSTS:'', OPENAI_API_KEY:'', CONTACT_WEBHOOK_URL:process.argv.includes('--organic') ? base+'/api/health/missing-fixture' : '', RESEND_API_KEY:'fixture-only', LEAD_ALERT_BCC:'alerts@example.test', CONTACT_FROM_EMAIL:'notify@example.test', PROBO_ADVISOR_V2:'true' },
  stdio:['ignore','pipe','pipe'], windowsHide:true,
});
let output=''; child.stdout.on('data',b=>output+=b);child.stderr.on('data',b=>output+=b);
process.env.CONTROL_API_ORIGIN=base;
async function bridge(key, { method='POST', body, cookie='', ip='192.0.2.1', ua='' }={}) {
  return proxySiteRequest(new Request(`https://projektsvision.com/api/${key}`, { method, headers:{'content-type':'application/json',cookie,'user-agent':ua,'x-vercel-ip-country':'PK','x-forwarded-for':ip}, ...(body ? {body:JSON.stringify(body)} : {}) }), {params:Promise.resolve({path:key.split('/')})});
}
try {
  for(let i=0;i<120;i++) {
    if(child.exitCode!==null)throw Error(output);
    try { if((await fetch(base+'/api/health')).ok)break; } catch {}
    if(i===119)throw Error('Control server did not start.');
    await wait(200);
  }
  equal((await bridge('crm/leads')).status,404,'Administrative routes excluded');
  equal((await bridge('contact',{method:'GET'})).status,404,'Method allowlist');
  equal((await bridge('contact',{body:{}})).status,400,'Validation survives bridge');
  const lead={submissionId:randomUUID(),name:'Split transport fixture',email:'split@example.test',phone:'+14155550199',projectType:'other',message:'Isolated end-to-end test',visitorId:'split-visitor',sessionId:'split-session',utmSource:'split-test'};
  const { phone: _omittedPhone, ...leadWithoutPhone } = lead;
  equal((await bridge('contact',{body:{...leadWithoutPhone,submissionId:randomUUID()},ip:'192.0.2.10'})).status,400,'Omitted phone rejected');
  equal((await bridge('contact',{body:{...lead,submissionId:randomUUID(),phone:''},ip:'192.0.2.10'})).status,400,'Empty phone rejected');
  equal((await bridge('contact',{body:{...lead,submissionId:randomUUID(),phone:'not-a-phone'},ip:'192.0.2.10'})).status,400,'Invalid phone rejected');
  const first=await bridge('contact',{body:lead});equal(first.status,200,'Lead accepted');
  const firstBody=await first.json();
  const retry=await bridge('contact',{body:lead});equal(retry.status,200);equal((await retry.json()).leadId,firstBody.leadId,'Retry deduplicated');
  equal((await bridge('contact',{body:{...lead,message:'changed'}})).status,409,'Changed retry rejected');
  const chat=await bridge('chat',{body:{messages:[{role:'user',content:'I need a booking website.'}],pageContext:{pathname:'/services/web-application-development'}}});
  equal(chat.status,200,'Chat streamed');
  assert.match(chat.headers.get('content-type'),/x-ndjson/);checks++;
  const cookie=chat.headers.getSetCookie().find(x=>x.startsWith('pv_chat_auth='));
  assert.ok(cookie && cookie.includes('Path=/api/chat') && cookie.includes('Secure'));checks++;
  const transcript=await chat.text();
  assert.ok(transcript.trim().split('\n').every(line=>JSON.parse(line).type));checks++;
  const db=new DatabaseSync(dbFile,{readOnly:true});
  const beacon = {visitorId:'qa-v',sessionId:'qa-s',events:[{type:'pageview',path:'/'}]};
  for (const [ua,body] of [['HeadlessChrome/159',beacon],['Chrome/159',{...beacon,sessionMeta:{utmSource:'projekts_qa'}}],['Chrome/159',{...beacon,events:[]}]]) {
    equal((await (await bridge('analytics/collect',{body,ua})).json()).skipped,true,'Skip automation or empty beacons');
  }
  equal(db.prepare("SELECT COUNT(*) n FROM analytics_sessions WHERE session_id='qa-s'").get().n,0);
  const saved=db.prepare('SELECT * FROM leads WHERE id=?').get(firstBody.leadId);
  equal(saved.country,'PK','Country forwarded');equal(saved.utm_source,'split-test','Campaign attribution preserved');
  const session=db.prepare('SELECT chat_session_id FROM chat_profiles LIMIT 1').get();
  assert.ok(session);checks++;
  equal(chat.headers.get('x-chat-session-id'),session.chat_session_id,'Backend chat session reaches the visitor');
  db.close();
  const handoff={submissionId:randomUUID(),offerId:'nextjs-audit',serviceSlug:'nextjs-seo-audit',sessionId:'session-audit',visitorId:'visitor-audit',entryPath:'/services/nextjs-seo-audit',pagePath:'/services/nextjs-seo-audit',referrer:'https://www.google.com/search?q=private',chatSessionId:session.chat_session_id,consentConfirmed:true,name:'Handoff fixture',email:'handoff@example.test',projectType:'other',shareReport:false,shareTranscript:true};
  equal((await bridge('chat/handoff',{body:handoff})).status,403,'Missing chat cookie rejected');
  const authCookie=cookie.split(';')[0];
  equal((await bridge('chat/handoff',{body:{...handoff,consentConfirmed:false},cookie:authCookie})).status,400,'Declined handoff');
  const review = new DatabaseSync(dbFile,{readOnly:true});
  equal(review.prepare('SELECT count(*) n FROM leads').get().n,1,'No inquiry without consent');
  equal((await bridge('chat/handoff',{body:handoff,cookie:authCookie})).status,200,'Chat cookie and consent preserved');
  const audit = review.prepare("SELECT * FROM leads WHERE session_id='session-audit'").get();
  equal(audit.offer_id,'nextjs-audit','Advisor offer');
  equal(audit.channel,'Organic Search','Advisor acquisition');
  equal(audit.referrer,'https://www.google.com','No search text');
  equal(review.prepare('SELECT share_report FROM lead_consents WHERE lead_id=?').get(audit.id).share_report,0);
  equal(review.prepare('SELECT share_transcript FROM lead_consents WHERE lead_id=?').get(audit.id).share_transcript,1);
  const handoffRetry = await bridge('chat/handoff',{body:handoff,cookie:authCookie});
  equal((await handoffRetry.json()).replayed,true,'Handoff retry deduplicated');
  if (!process.argv.includes('--organic')) {
    const sent=alerts();
    equal(sent.length,2,'Only a new form and consented handoff trigger alerts');
    for (const [alert,record] of [[sent[0],saved],[sent[1],audit]]) {
      equal(alert.to.join(','),'info@projektsvision.com','Team inbox preserved');
      equal(alert.bcc.join(','),'alerts@example.test','Private server-side copy');
      equal(alert.reply_to,record.email,'Reply goes to the prospect');
      equal(alert.key,'projekts-lead/'+record.id,'One key per lead');
    }
    equal(sent[1].text.includes('Consented transcript'),false,'No chat transcript emailed');
    const failed=await bridge('contact',{body:{...lead,submissionId:randomUUID(),email:'failure@example.test',bcc:['injected@example.test']}});
    equal(failed.status,200,'A failed alert does not lose the inquiry');
    const failedId=(await failed.json()).leadId;
    equal(Boolean(review.prepare('SELECT notification_failed_at FROM leads WHERE id=?').get(failedId)?.notification_failed_at),true,'Failed alert flagged');
    equal(alerts()[2].bcc.join(','),'alerts@example.test','Client cannot change the destination');
    const evidence = id => review.prepare('SELECT * FROM crm_sms_events WHERE submission_id=?').get(id);
    equal(evidence(lead.submissionId).status,'not_granted','Omission never grants');
    equal(evidence(lead.submissionId).wording,null,'No proof of displayed wording on legacy requests');
    equal(evidence(handoff.submissionId).status,'not_granted','Sharing is independent');
    const phone = '(415) 555-0133';
    for (const extra of [{smsConsent:true,phone:''},{smsConsent:true,phone:'not a number'},
      {smsConsent:'true',phone},{smsConsent:null,phone},{smsConsent:1,phone}]) {
      equal((await bridge('contact',{body:{...lead,submissionId:randomUUID(),...extra}})).status,400);
    }
    const unchecked = {...lead,submissionId:randomUUID(),phone,smsConsent:false};
    equal((await bridge('contact',{body:unchecked})).status,200);
    equal(evidence(unchecked.submissionId).status,'not_granted');
    for (const intlPhone of ['+96891234567', '+923001234567']) {
      const intlLead = {...lead,submissionId:randomUUID(),phone:intlPhone,smsConsent:false};
      const intlRes = await bridge('contact',{body:intlLead,ip:'192.0.2.11'});
      equal(intlRes.status,200,`International phone ${intlPhone} accepted without SMS opt-in`);
      const intlBody = await intlRes.json();
      equal(evidence(intlLead.submissionId).status,'not_granted',`No SMS grant for ${intlPhone}`);
      equal(review.prepare('SELECT phone FROM leads WHERE id=?').get(intlBody.leadId).phone,intlPhone,`Normalized E.164 stored for ${intlPhone}`);
    }
    const affirmative = {...lead,submissionId:randomUUID(),phone,smsConsent:true,pagePath:'/contact?token=private',
      smsVersion:'fake',consentedAt:'1900-01-01',smsTimestamp:'1900-01-01',wording:'fake'};
    const accepted = await bridge('contact',{body:affirmative});
    equal(accepted.status,200);
    const event = evidence(affirmative.submissionId);
    equal(event.lead_id,(await accepted.json()).leadId);
    equal(event.phone,'+14155550133');
    equal(event.status,'granted');
    equal(event.page_url,'https://projektsvision.com/contact');
    equal(event.wording_version,'2026-12-20-v1');
    assert.ok(Math.abs(Date.now()-Date.parse(event.created_at)) < 60000);
    equal((await (await bridge('contact',{body:affirmative})).json()).replayed,true);
    equal((await bridge('contact',{body:{...affirmative,smsConsent:false}})).status,409);
    const probo = {...handoff,submissionId:randomUUID(),phone,smsConsent:true,marketingOptIn:false};
    for (const extra of [{smsConsent:'yes'},{phone:''}]) {
      equal((await bridge('chat/handoff',{body:{...probo,...extra},cookie:authCookie})).status,400);
    }
    equal((await bridge('chat/handoff',{body:probo,cookie:authCookie})).status,200);
    equal(evidence(probo.submissionId).source,'probo_chat_card');
    equal(evidence(probo.submissionId).status,'granted');
    equal((await (await bridge('chat/handoff',{body:probo,cookie:authCookie})).json()).replayed,true);
    equal(review.prepare("SELECT count(*) n FROM crm_sms_events WHERE status='granted'").get().n,2);
    assert.ok(!JSON.stringify(alerts()).includes('smsConsent') && !JSON.stringify(alerts()).includes('2026-12-20-v1'));
  }
  review.close();
  if (process.argv.includes('--organic')) {
    const { checkJourneys } = await import('./check-organic-journeys.mjs');
    await checkJourneys({dbFile,bridge});
  }
  equal((await bridge('chat/report?reportId=unknown',{method:'GET',cookie:authCookie})).status,404);
  const directStatus = await new Promise((resolve,reject)=>{
    const req=http.request(base+'/api/contact',{method:'POST',headers:{Host:'control.projektsvision.com','content-type':'application/json'}},res=>{res.resume();resolve(res.statusCode);});
    req.on('error',reject);req.end('{}');
  });
  equal(directStatus,404,'Direct public handlers blocked on control hostname');
  const gateway=base+'/api/site/v1/contact';
  equal((await fetch(gateway,{method:'POST',body:'{}'})).status,401,'Unsigned origin calls rejected');
  const body=Buffer.from('{}'), replayHeaders=new Headers({'content-type':'application/json','user-agent':'split-test'});
  Object.entries(signRequest({method:'POST',path:'/api/site/v1/contact',body,headers:replayHeaders,secret})).forEach(([k,v])=>replayHeaders.set(k,v));
  equal((await fetch(gateway,{method:'POST',body,headers:replayHeaders})).status,400);
  equal((await fetch(gateway,{method:'POST',body,headers:replayHeaders})).status,409,'Replay rejected');
  // A mock origin verifies the bridge does not buffer streams or leak staff cookies.
  const mock=http.createServer((req,res)=>{
    equal(req.headers.cookie,'pv_chat_auth=visitor','Only visitor cookie forwarded');
    res.writeHead(200,{'content-type':'text/event-stream','set-cookie':['pv_chat_auth=next; Path=/api/chat; HttpOnly; Secure; SameSite=Lax','pv_crm_session=never-relay; Path=/; HttpOnly']});
    res.write('data: first\n\n');setTimeout(()=>res.end('data: last\n\n'),500);
  });
  await new Promise(r=>mock.listen(0,'127.0.0.1',r));
  process.env.CONTROL_API_ORIGIN=`http://127.0.0.1:${mock.address().port}`;
  try {
    const streamed=await bridge('chat',{body:{},cookie:'pv_crm_session=private; pv_chat_auth=visitor'});
    equal(streamed.headers.getSetCookie().length,1,'Staff Set-Cookie excluded');
    const reader=streamed.body.getReader();
    const first=await reader.read();assert.match(new TextDecoder().decode(first.value),/first/);checks++;
    const second=await reader.read();assert.match(new TextDecoder().decode(second.value),/last/);checks++;
    await reader.cancel();
  } finally { await new Promise(r=>mock.close(r)); }
  process.env.CONTROL_API_ORIGIN='https://127.0.0.1:1';
  equal((await bridge('contact',{body:lead})).status,503,'Unavailable backend never reports success');
  const manifest=JSON.parse(fs.readFileSync('apps/website/.next/server/app-paths-manifest.json','utf8'));
  assert.ok(!Object.keys(manifest).some(k=>k.startsWith('/crm')));checks++;
  for(const name of ['apps/website/.next/server/app/api/[...path]/route.js.nft.json']) {
    const trace=JSON.parse(fs.readFileSync(name,'utf8'));
    assert.ok(!trace.files.some(x=>/crm-db|crm-auth|crm-documents|\.sqlite|probo-agent/.test(x)),'Website bridge contains no CRM persistence dependencies');checks++;
  }
  console.log(`Deployment split passed ${checks} checks: signed transport, lead retries, attribution, chat streaming/cookies, consent, API isolation, replay rejection and failure handling.`);
} catch(error) { console.error(output.slice(-2000));throw error; }
finally { child.kill(); await Promise.race([new Promise(r=>child.once('exit',r)),wait(4000)]); }
