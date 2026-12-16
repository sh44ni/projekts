// Invoked only by the isolated deployment split runner. Browser traffic stays on loopback.
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { createRequire } from 'node:module';
import { acquisitionReport, organicActivity } from '../lib/crm/acquisition.js';
const { chromium } = createRequire(import.meta.url)('../.perf/tools/node_modules/playwright');
const origin = 'http://127.0.0.1:3100';
const google = 'https://www.google.com/search?q=private';
const booking = '/solutions/custom-booking-platform';
const crm = '/services/custom-software-development';
const guide = '/blog/how-much-does-custom-software-development-cost';

export async function checkJourneys({dbFile,bridge}) {
  process.env.CRM_DB_PATH = dbFile;
  const {getCrmDb,closeCrmDb,createContactLeadOnce,recordAnalyticsBatch} = await import('../lib/crm-db.js');
  const sales=await import('../lib/crm/leads.js');
  const db=getCrmDb();
  const actor={id:'organic-test',name:'Test Reviewer',role:'admin'};
  const browser = await chromium.launch(process.platform==='win32' ? {executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'} : {});
  const submissions=[],events=[];
  const pageErrors=[];
  async function visit(width,blocked=false) {
    const page=await browser.newPage({viewport:{width,height:890},reducedMotion:'reduce'});
    page.setDefaultTimeout(7000);
    if(blocked) await page.addInitScript(()=>{
      for(const key of ['localStorage','sessionStorage']) Object.defineProperty(window,key,{get(){throw Error('Unavailable')}});
    });
    page.on('pageerror',e=>pageErrors.push(e.message));
    await page.route('**/*',async route=>{
      const request=route.request(),url=new URL(request.url());
      if (url.origin!==origin) return route.abort();
      if (!url.pathname.startsWith('/api/')) return route.continue();
      const key=url.pathname.slice(5);
      if(!['contact','analytics/collect'].includes(key)) return route.abort();
      const body=JSON.parse(request.postData()||'{}');
      if(key==='contact') submissions.push(body);
      else {
        events.push(...(body.events||[]));
        if(blocked) return route.abort();
      }
      const response=await bridge(key,{body});
      await route.fulfill({status:response.status,contentType:'application/json',body:await response.text()});
    });
    return page;
  }
  const record=mail=>db.prepare("SELECT * FROM leads WHERE email=?").get(mail);
  const count=()=>db.prepare('SELECT count(*) n FROM leads').get().n;
  async function submit(page,email,fail=false) {
    await page.fill('#contact-name','Synthetic buyer');
    await page.fill('#contact-email',email);
    const button=page.locator('form:has(#contact-email) [type=submit]');
    const submit=async()=>{
      const result=page.waitForResponse(r=>r.url().endsWith('/api/contact'));
      await button.click();
      return (await result).status();
    };
    if(fail) {
      db.exec("CREATE TRIGGER stop_test BEFORE INSERT ON leads BEGIN SELECT RAISE(ABORT,'synthetic write error'); END;");
      try { assert.equal(await submit(),503); } finally {db.exec('DROP TRIGGER stop_test');}
      assert(!record(email));
      assert.equal(await page.inputValue('#contact-email'),email);
      assert.equal(await page.locator('.pv-contact-success').count(),0);
    }
    assert.equal(await submit(),200);
    await page.locator('.pv-contact-success').waitFor();
    return record(email);
  }
  try {
    const p=await visit(390);
    await p.goto(origin+booking,{referer:google,waitUntil:'networkidle'});
    await p.locator('a[data-placement=hero]').first().click();
    await p.waitForSelector('.pv-contact-offer');
    assert.equal(await p.inputValue('#contact-project-type'),'web-application-development');
    const buyer=await submit(p,'booking@example.test',true);
    assert.equal(buyer.entry_path_at_submit,booking);
    assert.equal(buyer.page_path,'/contact');
    assert.equal(buyer.channel,'Organic Search');
    assert.equal(buyer.offer_id,'booking-system');
    assert.equal(buyer.service_slug,'web-application-development');
    assert(buyer.notification_failed_at && buyer.owner_id);
    const detail=sales.leadDetails(buyer.id);
    assert.equal(detail.tasks.length,1);
    assert.equal(detail.tasks[0].owner_id,buyer.owner_id);
    const original=submissions.at(-1);
    const n=count();
    for(const req of await Promise.all([bridge('contact',{body:original}),bridge('contact',{body:original})])) assert((await req.json()).replayed);
    assert.equal((await bridge('contact',{body:{...original,offerId:''}})).status,409);
    const trap=await bridge('contact',{body:{...original,companyWebsite:'bot',submissionId:randomUUID()}});
    assert.equal(trap.status,200);
    assert(!(await trap.json()).leadId);
    assert.equal(n,count());
    await p.waitForTimeout(650);
    assert.equal(events.filter(e=>e.event_type==='cta_click'&&e.meta?.offerId==='booking-system').length,1);
    assert(!JSON.stringify(events).includes('private'));
    const activity=organicActivity(db).find(row=>row.offer==='booking-system');
    assert.equal(activity.views,1);
    assert.equal(activity.actions,1);
    assert.equal(activity.forms,1);
    assert.equal(activity.failures,1);
    assert.equal(activity.affected,1);
    await p.close();
    console.log('T01 T05 T06 · mobile save, CRM, notification failure, retry and deduplication passed');

    const c=await visit(1440,true);
    await c.goto(origin+guide,{referer:google,waitUntil:'networkidle'});
    // Use same-document client links to preserve memory when storage is denied.
    await c.locator('main a[href="'+crm+'#custom-crm"]').first().click();
    await c.waitForURL('**'+crm+'#custom-crm');
    await c.waitForTimeout(400);
    await c.locator('a[href="/pricing"]:visible').first().click();
    await c.waitForURL('**/pricing');
    await c.locator('main a[href="/contact"]').first().click();
    await c.waitForSelector('.pv-contact-offer');
    const project=await submit(c,'crm@example.test');
    assert.equal(project.entry_path_at_submit,guide);
    assert.equal(project.offer_id,'custom-crm');
    assert.equal(project.service_slug,'custom-software-development');
    assert.equal(project.channel,'Organic Search');
    assert.equal(project.attribution_basis,'submission');
    await c.close();
    console.log('T02 · original guide, CRM section, pricing and blocked storage passed');

    const other=await visit(360);
    const contact='/contact?service=web-application-development&offer=booking-system';
    await other.goto(origin+contact);
    await other.waitForSelector('.pv-contact-offer');
    await other.selectOption('#contact-project-type','custom-software-development');
    await other.waitForSelector('.pv-contact-offer',{state:'detached'});
    await other.goto(origin+contact+'-bad',{waitUntil:'networkidle'});
    assert.equal(await other.locator('.pv-contact-offer').count(),0);
    await other.goBack();
    await other.waitForSelector('.pv-contact-offer');
    await other.close();
    console.log('T07 · invalid offer, correction and back navigation passed');

    const make=(extra={})=>createContactLeadOnce({name:'Test',email:'test@example.test',projectType:'other',pagePath:'/contact',...extra},randomUUID(),'test').lead;
    assert.equal(make({referrer:google,hasClickId:true}).channel,'Paid Ads');
    assert.equal(make({}).attribution_basis,'unknown');
    assert.equal(make({entryPath:'/notpublic',sessionId:'no-landing'}).entry_path_at_submit,null);
    assert.equal(make({referrer:'https://agency.example.test'}).channel,'Referral');
    const late=make({sessionId:'late',visitorId:'late-v'});
    recordAnalyticsBatch({sessionId:'late',visitorId:'late-v',sessionMeta:{referrer:google,entryPath:booking},events:[{event_type:'pageview',path:booking}]});
    assert.equal(sales.leadDetails(late.id).attribution_basis,'session');
    assert.equal(sales.leadDetails(late.id).channel,'Organic Search');
    const inferred=make({visitorId:'late-v'});
    assert.equal(inferred.attribution_basis,'inferred');
    const manual=sales.createLead({name:'Test manual',email:'manual@example.test'},actor);
    assert.equal(manual.attribution_basis,null);
    const duplicate=make({sessionId:'late',visitorId:'late-v'});
    sales.saveLead({id:duplicate.id,version:duplicate.version,exclusion_reason:'duplicate'},actor);
    sales.saveLead({id:late.id,version:sales.leadDetails(late.id).version,exclusion_reason:'test'},actor);
    const move=stage=>sales.moveLead({id:buyer.id,version:sales.leadDetails(buyer.id).version,stage,reason:'Timing changed'},actor);
    move('contacted');
    sales.saveTask({lead_id:buyer.id,title:'Review written scope',owner_id:buyer.owner_id,due_at:new Date(Date.now()+86400000).toISOString()},actor);
    const reviewed=sales.saveLead({id:buyer.id,version:sales.leadDetails(buyer.id).version,confirm_reply:true,confirm_qualified:true,currency:'USD',amount:'400'},actor);
    assert(reviewed.first_human_reply_at && reviewed.first_qualified_at);
    sales.saveLead({id:project.id,version:sales.leadDetails(project.id).version,currency:'EUR',amount:'200'},actor);
    for(const stage of ['scoping','proposal','lost','new']) move(stage);
    const reopened=sales.leadDetails(buyer.id);
    assert.equal(reopened.first_qualified_at,reviewed.first_qualified_at);
    assert(reopened.first_proposal_at && reopened.lost_reason && !reopened.first_won_at);
    assert.equal(reopened.status,'new');
    const report=acquisitionReport(db);
    assert.equal(report.reduce((n,r)=>n+r.inquiries,0),3);
    assert.equal(report.find(r=>r.offer==='booking-system').qualified,1);
    const {offers,quoteLink}=await import('../lib/lead-context.js');
    for(const id of process.argv.slice(process.argv.indexOf('--organic')+1)){
      const offer=offers[id];
      const href=quoteLink(offer.service,id);
      for(const width of [360,390,768,1280,1440]){
        const view=await visit(width,width===1440);
        await view.goto(origin+offer.path,{referer:google,waitUntil:'networkidle'});
        const hero=view.locator('[data-pilot="'+id+'"] header');
        assert.equal(await view.locator('main h1').count(),1);
        assert.equal(await hero.locator('[data-placement="hero"]').getAttribute('href'),href);
        const action=hero.locator('[data-placement="hero"]');
        const box=await action.boundingBox();
        assert(box.y+box.height<890, 'Primary action visible at '+width);
        assert(await view.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
        assert(await hero.locator('a[href^="/case-studies/"]').count());
        await action.focus();
        if([390,1440].includes(width)){
          await view.screenshot({path:'.local-seo/'+id+'-'+width+'.png'});
          await view.keyboard.press('Enter');
          await view.waitForSelector('.pv-contact-offer');
          assert.equal(await view.inputValue('#contact-project-type'),offer.service);
          const email=id+width+'@example.test';
          const row=await submit(view,email);
          assert.equal(row.offer_id,id);
          assert.equal(row.channel,'Organic Search');
          assert.equal(row.entry_path_at_submit,offer.path);
          // One replay per pilot. Leave room for the general CRM path in the same rate window.
          if(width===390) {
            const replay=await bridge('contact',{body:submissions.at(-1)});
            assert((await replay.json()).replayed);
          }
          assert.equal(db.prepare('SELECT count(*) n FROM leads WHERE email=?').get(email).n,1);
        }
        await view.close();
      }
      if (id==='custom-crm') {
        const general=await visit(390);
        await general.goto(origin+crm,{waitUntil:'networkidle'});
        await general.locator('a[data-placement=general]').click();
        await general.waitForFunction(()=>document.querySelector('#contact-project-type')?.value==='custom-software-development');
        assert.equal(await general.locator('.pv-contact-offer').count(),0);
        const plainLead=await submit(general,'general@example.test');
        assert.equal(plainLead.offer_id,null);
        await general.close();
      }
      const plain=await browser.newPage({javaScriptEnabled:false,viewport:{width:390,height:844}});
      await plain.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());
      await plain.goto(origin+offer.path);
      assert(await plain.locator('[data-pilot] h1').isVisible());
      assert(await plain.locator('[data-pilot] a[data-placement=hero]').isVisible());
      await plain.close();
      console.log('T10 · '+id+' fits five widths, server HTML, keyboard, mobile and desktop saves and replay passed');
    }
    assert.deepEqual(pageErrors,[]);
    console.log('T03 T04 T06 T08 T09 · consent, channel, reconciliation, milestone history and exclusions passed');
  } finally { await browser.close(); closeCrmDb(); }
}
