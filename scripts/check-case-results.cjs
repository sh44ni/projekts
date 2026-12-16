// Exercise the production build locally. Never submit forms or contact external hosts.
const { chromium } = require('../.perf/tools/node_modules/playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const origin = 'http://127.0.0.1:3100';
const dir = '.local-seo/cases-gate';
const cases = [
  ['glitz', 'glitz-and-glamour-studio', 'web-application-development', 'booking-system', ['314','69','$1,440']],
  ['riseup', 'rise-up-construction', 'custom-software-development','custom-crm',['16','31','21','$150K+']],
];
const options = process.platform === 'win32' ? { executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe' } : {};
const widths = [1440,390,360,768,1280];
const errors=[];
const results=[];
async function run(browser,width) {
  const page=await browser.newPage({ viewport:{width,height:width<500?844:980}, hasTouch:width<800, isMobile:width<500, reducedMotion:width===1280?'no-preference':'reduce' });
  page.setDefaultTimeout(9000);
  page.on('pageerror',e=>errors.push([width,e.message]));
  await page.route('**/*',r=>r.request().url().startsWith(origin+'/') ? r.continue() : r.abort());
  const snap = async name=>{
    if([1440,390].includes(width)) await page.screenshot({path:dir+'/'+name+'-'+width+'.png', animations:'disabled'});
  };
  async function check(path) {
    const response=await page.goto(origin+path,{waitUntil:'domcontentloaded'});
    assert.equal(response.status(),200,path);
    await page.evaluate(()=>document.fonts.ready);
    await page.waitForFunction(()=>document.readyState==='complete');
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
    assert(overflow<=1,path+' overflow by '+overflow);
    assert.equal(await page.locator('h1').count(),1);
  }
  try{
    await check('/');
    for(const [id,slug,service,offer,counts] of cases){
      const card=page.locator('#work-'+id);
      await card.scrollIntoViewIfNeeded();
      await card.locator('img').evaluate(i=>i.decode());
      assert.deepEqual(await card.locator('dt').allInnerTexts(),counts);
      assert.equal(await card.getByRole('link',{name:/Read the/}).getAttribute('href'),'/case-studies/'+slug);
      await card.evaluate(el=>window.scrollBy(0,el.getBoundingClientRect().top-80));
      await snap('home-'+id);
      for (const tab of await card.locator('button').all()){
        await tab.click();
        await page.waitForFunction(t=>t.getAttribute('aria-pressed')==='true',await tab.elementHandle());
        await card.locator('img').evaluate(i=>i.decode());
      }
    }
    await check('/case-studies');
    const directory=await page.locator('main').innerText();
    for(const [,slug,,,counts] of cases) {
      for(const n of counts) assert(directory.includes(n),'directory missing '+n);
      assert(await page.locator('a[href="/case-studies/'+slug+'"]').count());
    }
    for(const [id,slug,service,offer,counts] of cases){
      await check('/case-studies/'+slug);
      const hero=page.locator('[data-client] header');
      assert.deepEqual(await hero.locator('dd').allInnerTexts(),counts);
      const title=await page.locator('h1').innerText();
      assert.match(title,id==='glitz'?/314 booking requests/i:/16 roofing leads.*organic Google Search/i);
      const text=await page.locator('main').innerText();
      assert(!/BLOCKED-OWNER|pending owner sign-off|\.local-seo|\$16,000|[A-Z]:\\/.test(text),slug+' leaked note');
      await hero.locator('button img').evaluateAll(imgs=>Promise.all(imgs.map(i=>i.decode())));
      await snap(id);
      if(id==='glitz'){
        for(const state of ['Before visit','After visit']){
          const button=page.getByRole('button',{name:state,exact:true});
          await button.click();
          await page.waitForFunction(t=>t.getAttribute('aria-pressed')==='true',await button.elementHandle());
          assert((await hero.locator('button img').getAttribute('src')).includes(state.startsWith('Before')?'before-dec26':'card-dec26'));
        }
      }else{
        assert.deepEqual(await page.locator('[aria-labelledby="current-pipeline"] dd').allInnerTexts(),['4','4','8','4','1']);
        assert(text.includes('Over $150,000 in pipeline value across 21 active deals'));
      }
      const photos=page.locator('button[aria-label^="Enlarge "]');
      const photoCount=await photos.count();
      assert.equal(photoCount,id==='glitz'?3:5);
      for(const btn of await photos.all()){
        await btn.scrollIntoViewIfNeeded();
        await btn.locator('img').evaluate(i=>i.decode());
        await btn.focus();
        await page.keyboard.press('Enter');
        const dialog=page.locator('dialog[open]');
        await dialog.waitFor();
        await dialog.locator('img').evaluate(i=>i.decode());
        await page.keyboard.press('Escape');
        await dialog.waitFor({state:'hidden'});
        assert(await btn.evaluate(el=>document.activeElement===el));
      }
      const link=hero.locator('a[data-offer]');
      await link.click();
      await page.waitForURL('**/contact?**');
      const params=new URL(page.url()).searchParams;
      assert.equal(params.get('offer'),offer);
      assert.equal(params.get('case'),slug);
      assert.equal(params.get('service'),service);
      await page.waitForFunction(service=>document.querySelector('#contact-project-type')?.value===service,service);
      results.push({width,slug,service,offer,images:photoCount});
    }
    await check('/case-studies/telal-al-bidaya');
    assert.equal(await page.locator('[data-client]').count(),0);
    console.log(width,'homepage, directory, both stories, contact preselection, Telal OK');
  }catch(e){errors.push([width,page.url(),e.stack.slice(0,500)]);await snap('failure')}
  finally{await page.close()}
}
(async()=>{
 fs.mkdirSync(dir,{recursive:true});
 const browser=await chromium.launch({headless:true,...options});
 try{
  for(const width of widths) await run(browser,width);
  const plain=await browser.newPage({javaScriptEnabled:false,viewport:{width:390,height:844}});
  for(const [,slug,,,counts] of cases){
    await plain.goto(origin+'/case-studies/'+slug);
    assert.deepEqual(await plain.locator('[data-client] header dd').allInnerTexts(),counts);
    assert(await plain.locator('[data-placement=case-hero]').isVisible());
  }
  await plain.close();
  fs.writeFileSync(dir+'/report.json',JSON.stringify({results,errors},null,2));
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
