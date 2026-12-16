const fs = require('node:fs');
const assert = require('node:assert/strict');
const {parse} = require('next/dist/compiled/node-html-parser');
const {urls} = require('../.local-seo/buyer-pages-2026-12-16.json');
const {inspections} = require('../.local-seo/gsc-intent-2026-12-16.json');
const origin = 'https://projektsvision.com';
const live = process.argv.includes('--live');
const host = live ? origin : 'http://127.0.0.1:3100';
const retired = ['/services/app-development','/services/ai-solutions','/services/digital-strategy'];
const report = {host,checked:new Date().toISOString(),pages:{},errors:[]};
const fetchOne = url => fetch(url,{redirect:'manual',signal:AbortSignal.timeout(18000)});
async function check(path) {
  const page = report.pages[path] = {};
  const res = await fetchOne(host+path);
  page.status = res.status;
  if (retired.includes(path)) {
    assert.equal(res.status,404);
    return;
  }
  assert.equal(res.status,200);
  const dom = parse(await res.text());
  page.canonical=dom.querySelector('link[rel="canonical"]')?.getAttribute('href');
  assert.equal(page.canonical,origin+path);
  assert.doesNotMatch((res.headers.get('x-robots-tag')||'')+(dom.querySelector('meta[name="robots"]')?.getAttribute('content')||''),/noindex/i);
  const main=dom.querySelector('main')||dom;
  page.h1=main.querySelector('h1')?.structuredText;
  page.links=[...new Set(dom.querySelectorAll('a[href]').map(a=>new URL(a.getAttribute('href'),origin+path)).filter(u=>u.origin===origin).map(u=>u.pathname))];
  assert(!page.links.some(u=>retired.includes(u)));
  if (/^\/(services|solutions)\//.test(path)) {
    page.stored=inspections[path]?.coverageState;
    page.text=main.structuredText.replace(/\s+/g,' ').trim();
    assert(page.h1 && page.text.length>500);
  }
  if(live) {
    const q='?route_check=1&source=canonical';
    const alt=await fetchOne('https://www.projektsvision.com'+path+q);
    page.alternate=[alt.status,alt.headers.get('location')];
    assert.deepEqual(page.alternate,[308,origin+path+q]);
  }
}
(async()=>{
  const sitemap=await (await fetchOne(host+'/sitemap.xml')).text();
  const paths=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
  assert.equal(paths.length,62);
  assert.deepEqual(paths.sort(),urls.map(p=>origin+p).sort());
  const robots=await (await fetchOne(host+'/robots.txt')).text();
  assert.match(robots,/Sitemap: https:\/\/projektsvision.com\/sitemap.xml/i);
  assert.doesNotMatch(robots,/^Disallow:\s*\/(?:services|solutions)?\s*$/mi);
  const queue=[...urls,...retired];
  await Promise.all(Array.from({length:4},async()=>{
    while(queue.length){
      const path=queue.shift();
      await check(path).catch(e=>report.errors.push([path,e.message,e.cause?.code]));
    }
  }));
  for(const [path,row] of Object.entries(report.pages)) if(row.text) {
    row.inbound=urls.filter(p=>p!==path&&report.pages[p]?.links?.includes(path));
    if(!row.inbound.length) report.errors.push([path,'orphan']);
  }
  fs.writeFileSync('.local-seo/discovery-'+(live?'live':'local')+'.json',JSON.stringify(report,null,2));
  console.log(host, Object.keys(report.pages).length,'paths',report.errors.length,'errors',report.errors.slice(0,2));
  if(report.errors.length) process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1});
