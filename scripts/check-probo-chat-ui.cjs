// Production-build interaction gate. All API traffic is mocked; no leads or AI calls.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { spawn } = require('node:child_process');
const { chromium } = require('../.perf/tools/node_modules/playwright');
const base='http://127.0.0.1:3115';
const child=spawn(process.execPath,['node_modules/next/dist/bin/next','start','apps/website','--hostname','127.0.0.1','--port','3115'],{env:{...process.env,SITE_API_SECRET:'',NODE_ENV:'production'},stdio:['ignore','pipe','pipe'],windowsHide:true});
let output='';child.stdout.on('data',b=>output+=b);child.stderr.on('data',b=>output+=b);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 let browser;
 try{
  for(let i=0;i<100;i++){try{if((await fetch(base)).ok)break;}catch{}if(child.exitCode!==null)throw Error(output);await wait(150);}
  browser=await chromium.launch({headless:true,...(process.platform==='win32'?{executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'}:{})});
  const context=await browser.newContext({viewport:{width:1366,height:900},reducedMotion:'reduce'});
  const errors=[];const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
  let contacts=[];
  await context.route('**/*',async route=>{
   const url=new URL(route.request().url());
   if(url.origin!==base)return route.abort();
   if(url.pathname==='/api/chat'){
    const body=route.request().postDataJSON(),last=body.messages.at(-1).content;
    if(last==='fail this request')return route.fulfill({status:503,contentType:'application/json',body:JSON.stringify({ok:false,message:'Please retry in a moment.'})});
    await wait(250);
    const reply=/Sam|contact|team/i.test(last)
     ? 'Sure — review your details below, then choose Send to team. [[LEAD:web-application-development|A salon website with online bookings.]]'
     : 'We can make booking simpler for your customers. Do you already use a booking tool?';
    return route.fulfill({status:200,contentType:'text/plain',headers:{'x-chat-session-id':'ui-conversation-fixture'},body:reply});
   }
   if(url.pathname==='/api/contact'){
    contacts.push(route.request().postDataJSON());
    return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({ok:true,leadId:12345})});
   }
   if(url.pathname.startsWith('/api/analytics'))return route.fulfill({status:200,body:'{}'});
   return route.continue();
  });
  await page.goto(base+'/?intro=0',{waitUntil:'networkidle'});
  await page.locator('[data-probo-chat-toggle]').click();
  const panel=page.getByRole('dialog',{name:'Chat with Probo'});
  await panel.waitFor();
  assert.equal(await panel.locator('.probo-chat-header [data-probo-open-lead]').count(),0);
  assert.equal(await panel.locator('[data-probo-nudge]').count(),0);
  assert.equal(await panel.locator('[data-probo-starter]').count(),3);
  fs.mkdirSync('.local-seo/probo-tuning',{recursive:true});
  async function checkControlsVisible(){
   assert.ok(await panel.evaluate(el=>{const r=el.getBoundingClientRect();return r.left>=8&&r.right<=innerWidth-8&&r.top>=8&&r.bottom<=innerHeight-8;}),'Panel stays inside the viewport');
   for(const selector of ['.probo-chat-header button[aria-label="Close chat"]','.probo-chat-composer']){
    assert.ok(await panel.locator(selector).evaluate(el=>{const r=el.getBoundingClientRect();const top=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return r.top>=0&&r.bottom<=innerHeight&&(el===top||el.contains(top));}),'Header and composer are unobscured');
   }
   assert.equal(await page.locator('[data-probo-chat-toggle]').isVisible(),false,'No duplicate launcher while chatting');
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  }
  for(const viewport of [{width:1816,height:873},{width:1440,height:600},{width:1024,height:450},{width:390,height:700},{width:320,height:568}]){
   await page.setViewportSize(viewport);
   await checkControlsVisible();
   assert.ok((await panel.boundingBox()).height<=510,'Welcome has no large empty conversation area');
  }
  await page.setViewportSize({width:1440,height:700});
  await panel.screenshot({path:'.local-seo/probo-tuning/welcome.png'});
  await page.screenshot({path:'.local-seo/probo-tuning/welcome-context.png'});
  const input=panel.getByRole('textbox',{name:/Ask Probo about your software/});
  async function send(text){await input.fill(text);await panel.getByRole('button',{name:'Send message',exact:true}).click();await page.waitForFunction(()=>!document.querySelector('.probo-chat-cancel'));}
  await send('I run a salon and need online bookings.');
  await send('Bookings are handled manually.');
  for(const viewport of [{width:1440,height:600},{width:1024,height:450},{width:390,height:700},{width:320,height:568}]){
   await page.setViewportSize(viewport);
   await checkControlsVisible();
  }
  await page.setViewportSize({width:1440,height:700});
  assert.equal(await panel.locator('[data-probo-nudge]').count(),0,'No sticky pitch after two turns');
  assert.equal(await panel.locator('[data-probo-lead-card]').count(),0,'No unsolicited contact form');
  await send("I'm Sam Khan, sam@example.test. Please ask the team to contact me.");
  assert.equal(contacts.length,0,'Contact details are never submitted silently');
  await panel.getByRole('button',{name:/Review & send my details/}).click();
  assert.equal(await panel.getByLabel('Name',{exact:true}).inputValue(),'Sam Khan');
  assert.equal(await panel.getByLabel('Work email',{exact:true}).inputValue(),'sam@example.test');
  const sms=panel.locator('input[name="smsConsent"]');
  await page.setViewportSize({width:390,height:740});
  await sms.scrollIntoViewIfNeeded();
  assert.ok(await panel.locator('.pv-sms').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
  assert.equal(await sms.isChecked(),false);
  await panel.locator('input[type=tel]').fill('+14155550133');
  await sms.check();
  await panel.locator('input[type=tel]').fill('+14155550134');
  assert.equal(await sms.isChecked(),false);
  await page.setViewportSize({width:1440,height:700});
  await panel.screenshot({path:'.local-seo/probo-tuning/review.png'});
  assert.equal(contacts.length,0,'Opening the review is not submission');
  await panel.getByRole('button',{name:'Send to team',exact:true}).click();
  await panel.getByText(/your request is saved for our team/).waitFor();
  assert.equal(contacts[0].smsConsent,false);
  assert.equal(contacts.length,1);assert.equal(contacts[0].name,'Sam Khan');assert.equal(contacts[0].source,'probo_chat_card');assert.equal(contacts[0].chatSessionId,'ui-conversation-fixture');
  await send('fail this request');
  assert.equal(await input.inputValue(),'fail this request');
  await panel.getByRole('button',{name:'Retry last message'}).waitFor();
  fs.mkdirSync('.local-seo/probo-tuning',{recursive:true});
  await panel.screenshot({path:'.local-seo/probo-tuning/desktop.png'});
  for(const width of [390,320]){
   await page.setViewportSize({width,height:844});
   assert.ok(await panel.evaluate(el=>{const r=el.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.bottom<=innerHeight;}),'Mobile panel fits');
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  }
  await panel.screenshot({path:'.local-seo/probo-tuning/mobile.png'});
  assert.deepEqual(errors,[]);
  console.log('Probo UI passed: clean header/composer, no sticky scope pitch, no unsolicited form, conversational prefilling, explicit save receipt, session linkage, retry and mobile layout. All traffic used isolated mocks.');
 }catch(e){console.error(output.slice(-1500));throw e;}
 finally{if(browser)await browser.close();child.kill();}
})().catch(e=>{console.error(e);process.exitCode=1;});
