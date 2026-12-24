// Production builds, loopback only, temporary CRM, no delivery. Run from the repo root.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { createServer } from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const { chromium } = createRequire(import.meta.url)('../.perf/tools/node_modules/playwright');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'projekts-sms-browser-'));
const out = '.local-seo/sms-review';
fs.mkdirSync(out, { recursive: true });
const allocate = () => new Promise((resolve,reject) => {
  const s = createServer();
  s.once('error',reject);
  s.listen(0,'127.0.0.1',() => {
    const port = s.address().port;
    s.close(() => resolve('http://127.0.0.1:' + port));
  });
});
const control = await allocate(), website = await allocate();
Object.assign(process.env, {
  CRM_DB_PATH: path.join(dir,'isolated.sqlite'), CRM_DOCUMENTS_PATH:path.join(dir,'files'),
  CRM_ADMIN_PASSWORD:randomUUID(), SITE_API_SECRET:randomUUID()+randomUUID(), SITE_NOINDEX:'1',
  CRM_APP_ORIGIN:control, CONTROL_API_ORIGIN:control, OPENAI_API_KEY:'', CONTACT_WEBHOOK_URL:'',
  RESEND_API_KEY:'', LEAD_ALERT_BCC:'', LEGACY_SITE_HOSTS:'', NODE_ENV:'test',
});
const { proxySiteRequest } = await import('../apps/website/lib/site-api.js');
const { createUser } = await import('../lib/crm/access.js');
const { closeCrmDb, getCrmDb } = await import('../lib/crm-db.js');
const { clientFromLead } = await import('../lib/crm/clients.js');
const login = { email:'owner@example.test', password:randomUUID() };
const actor = createUser({name:'QA Administrator', ...login}, {id:'legacy-admin',role:'admin',legacy:true,name:'Setup'}, true);
const db = getCrmDb();
const servers = [];
let browser, logs = '';
async function serve(app, origin, route) {
  const child = spawn(process.execPath, ['node_modules/next/dist/bin/next','start','apps/'+app,
    '--hostname','127.0.0.1','--port',new URL(origin).port], {env:{...process.env,NODE_ENV:'production'},stdio:['ignore','pipe','pipe'], windowsHide:true});
  servers.push(child);
  for (const stream of [child.stdout,child.stderr]) stream.on('data',data=>{ logs+=data; });
  for (let n=0;n<100;n++) {
    if (child.exitCode!==null) throw Error('Local server failed');
    try { if ((await fetch(origin+route)).ok) return; } catch {}
    await delay(150);
  }
  throw Error('Local server timed out');
}
try {
  await serve('control',control,'/api/health');
  await serve('website',website,'/contact');
  browser = await chromium.launch({headless:true,...(process.platform==='win32'
    ? {executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'} : {})});
  const errors=[];
  async function open(width,height,mobile=false) {
    const context=await browser.newContext({viewport:{width,height},reducedMotion:'reduce',
      isMobile:mobile,hasTouch:mobile,deviceScaleFactor:mobile?2:1});
    await context.route('**/*', async route => {
      const url = new URL(route.request().url());
      if (![website,control].includes(url.origin)) return route.abort();
      // Production transport requires HTTPS. Exercise the exact proxy helper in
      // the Node test process, where HTTP is permitted only for loopback.
      if (url.origin===website && url.pathname==='/api/contact') {
        const signed = await proxySiteRequest(new Request(url,{method:'POST',
          headers:{'content-type':'application/json'},body:route.request().postData()}),
          {params:Promise.resolve({path:['contact']})});
        return route.fulfill({status:signed.status,body:await signed.text(),contentType:'application/json'});
      }
      if (url.origin===website && url.pathname.startsWith('/api/') && url.pathname!=='/api/contact')
        return route.fulfill({json:{ok:true}});
      return route.continue();
    });
    const page = await context.newPage();
    page.setDefaultTimeout(9000);
    page.on('pageerror',e=>errors.push(e.message));
    return page;
  }
  const visit = async (page,url) => {
    assert.equal((await page.goto(url,{waitUntil:'networkidle'})).status(),200);
    await page.evaluate(()=>document.fonts.ready);
  };
  const fit = async page => assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'No horizontal overflow');
  let opted;
  for (const [name,w,h] of [['desktop',1440,1000],['mobile',390,844],['narrow',320,640]]) {
    const page=await open(w,h,w<600);
    await visit(page,website+'/contact?intro=0');
    const form=page.locator('form.pv-contact-form');
    const box=form.getByRole('checkbox',{name:/SMS \(optional\).*Projekts Vision/});
    assert.equal(await box.isChecked(), false);
    await fit(page);
    const links=form.locator('.pv-sms a');
    for(const [index,href] of ['/privacy','/terms'].entries()) {
      assert.equal(await links.nth(index).getAttribute('href'),href);
      assert.ok(await links.nth(index).isVisible());
    }
    assert.ok(await form.locator('.pv-sms label').evaluate(el=>parseFloat(getComputedStyle(el).fontSize)>=14 && el.scrollWidth<=el.clientWidth+1));
    const shot = async state => {
      // Capture the complete form in document coordinates so fixed navigation
      // stays at the page top instead of bisecting a long mobile capture.
      await page.evaluate(() => window.scrollTo({top:0,behavior:'instant'}));
      await delay(300);
      const rect = await page.locator('.pv-contact-main').boundingBox();
      const pad = 18;
      await page.screenshot({path:out+'/'+name+'-'+state+'.png', animations:'disabled',fullPage:true,
        clip:{x:rect.x-pad,y:rect.y-pad,width:rect.width+2*pad,height:rect.height+2*pad}});
    };
    if(w!==320) await shot('default');
    const phone=form.locator('#contact-phone');
    await form.locator('#contact-name').fill('Alex Example');
    await form.locator('#contact-email').fill('alex@example.test');
    const otherPill=form.getByRole('button',{name:'AI / Other'});
    await otherPill.click();
    assert.equal(await otherPill.getAttribute('aria-pressed'),'true');
    await form.locator('.pv-optional-toggle').focus();
    await page.keyboard.press('Tab');
    assert.ok(await box.evaluate(el=>document.activeElement===el));
    await page.keyboard.press('Space');
    assert.ok(await box.isChecked());
    await form.locator('button[type=submit]').click();
    await page.locator('#contact-phone-error').waitFor();
    await phone.fill('+1 415 555 0133');
    assert.ok(!await box.isChecked());
    await box.check();
    await phone.fill('+1 415 555 0134');
    assert.ok(!await box.isChecked());
    if (w!==320) {
      await box.check();
      await shot('opted-in');
    } else {
      await phone.fill('');
      await form.locator('button[type=submit]').click();
      await page.locator('#contact-phone-error').waitFor();
      await phone.fill('+96891234567');
      assert.equal(await box.isChecked(),false);
    }
    const response=page.waitForResponse(r=>r.url()===website+'/api/contact');
    await form.locator('button[type=submit]').click();
    const r=await response;
    assert.equal(r.request().postDataJSON().smsConsent,w!==320);
    if (w===320) assert.equal(r.request().postDataJSON().phone,'+96891234567');
    const result=await r.json();
    assert.equal(r.status(),200,JSON.stringify(result));
    await page.getByText('Send another message').waitFor();
    const choice=db.prepare('SELECT * FROM crm_sms_events WHERE lead_id=?').get(result.leadId);
    assert.equal(choice.status,w===320?'not_granted':'granted');
    if (w===1440) opted=result.leadId;
    console.log(name,choice.status,'passed through signed bridge');
    await page.context().close();
  }
  const page=await open(1440,1000);
  for (const route of ['/privacy','/terms']) {
    await visit(page,website+route);
    assert.match(await page.locator('section#sms').innerText(),/STOP.*HELP/s);
    assert.match(await page.locator('section#sms').innerText(),/Projekts Vision Private Limited/);
    await fit(page);
  }
  assert.equal(await page.locator('section#sms a').getAttribute('href'),'/privacy#sms');
  for(const route of ['/?intro=0','/lp/salon-booking-and-loyalty-software']) {
    await visit(page,website+route);
    assert.equal(await page.locator('form.pv-contact-form [name=smsConsent]').isChecked(),false);
  }
  const linked=clientFromLead({lead_id:opted,version:db.prepare('SELECT version FROM leads WHERE id=?').get(opted).version},actor);
  const auth=await page.context().request.post(control+'/api/crm/auth',{data:login});
  assert.equal(auth.status(),200);
  await visit(page,control+'/crm/leads?lead='+opted);
  const panel=page.locator('section.cw-section').filter({hasText:'SMS consent'}).first();
  await panel.getByText('Granted',{exact:true}).waitFor();
  await panel.locator('summary').click();
  await panel.screenshot({path:out+'/crm-proof.png'});
  await visit(page,control+'/crm/clients?client='+linked.id);
  await panel.getByText('Granted',{exact:true}).waitFor();
  await panel.getByRole('button',{name:'Record SMS withdrawal'}).click();
  await panel.locator('select').selectOption('email');
  await panel.locator('textarea').fill('Fictional test request #6');
  await panel.getByRole('button',{name:'Confirm withdrawal'}).click();
  await panel.getByText('Revoked',{exact:true}).waitFor();
  await visit(page,control+'/crm/leads?lead='+opted);
  await panel.getByText('Revoked',{exact:true}).waitFor();
  await panel.locator('summary').click();
  await panel.getByText(/Fictional test request #6/).waitFor();
  await panel.screenshot({path:out+'/crm-revoked.png'});
  // Exercise the optional Probo report without enabling its deployment flag,
  // requesting AI services or loading a real chat. The report and handoff are fixtures.
  const { build } = await import('esbuild');
  const report = await open(390,844,true);
  const code = await build({
    stdin:{ contents:`import {createRoot} from 'react-dom/client';
      import Report from './components/chat/ProboReportModal';
      createRoot(document.getElementById('root')).render(
        <Report isOpen={true} chatSessionId="fixture" reportId="fixture" onClose={()=>{}} />);`,
      resolveDir:process.cwd(), loader:'jsx' },
    write:false, bundle:true, jsx:'automatic', loader:{'.css':'empty'}, define:{'process.env.NODE_ENV':'"production"'},
  });
  const handoffs=[];
  await report.route(website+'/report-fixture',r=>r.fulfill({
    contentType:'text/html',body:'<meta name="viewport" content="width=device-width"><div id="root"></div>',
  }));
  await report.route(website+'/api/chat/report?*',r=>r.fulfill({json:{ok:true,report:{report:{title:'Fixture'}}}}));
  await report.route(website+'/api/chat/handoff',r=>{
    handoffs.push(r.request().postDataJSON());
    return r.fulfill({json:{ok:true,leadId:1}});
  });
  await report.goto(website+'/report-fixture');
  await report.addScriptTag({content:code.outputFiles[0].text});
  await report.addStyleTag({path:'components/shared/SmsConsent.css'});
  await report.getByRole('button',{name:'Send to Projekts Vision team'}).click();
  const reportSms = report.locator('[name="smsConsent"]');
  assert.equal(await reportSms.isChecked(),false);
  await report.locator('input[id$="-name"]').fill('Fixture Visitor');
  await report.locator('input[type=email]').fill('visitor@example.test');
  await report.getByLabel(/I confirm sending/).check();
  assert.equal(await reportSms.isChecked(),false);
  await reportSms.check();
  await report.getByRole('button',{name:'Confirm & send'}).click();
  await report.getByText(/For texts, enter/).waitFor();
  assert.equal(handoffs.length,0);
  await report.locator('input[type=tel]').fill('+14155550135');
  assert.equal(await reportSms.isChecked(),false);
  await reportSms.check();
  const sent = report.waitForResponse(r=>r.url().endsWith('/api/chat/handoff'));
  await report.getByRole('button',{name:'Confirm & send'}).click();
  await sent;
  assert.equal(handoffs.length,1);
  assert.equal(handoffs[0].smsConsent,true);
  assert.equal(handoffs[0].marketingOptIn,false);
  console.log('Probo report consent and marketing separation passed using mocked report endpoints.');
  assert.deepEqual(errors,[]);
  console.log('SMS evidence, policies, client withdrawal and linked lead status passed.');
} catch(error) {
  console.error(logs.slice(-1400));
  throw error;
} finally {
  await browser?.close();
  for (const server of servers) server.kill();
  closeCrmDb();
}
