import fs from 'node:fs';
import http from 'node:http';
const origin = process.argv[2] || 'http://127.0.0.1:3100';
if (!['127.0.0.1','localhost'].includes(new URL(origin).hostname)) throw Error('This checker only targets a local preview.');
const manifest = JSON.parse(fs.readFileSync(new URL('../SEO-SINGLE-LAUNCH-MANIFEST.json', import.meta.url), 'utf8'));
const redirects = JSON.parse(fs.readFileSync(new URL('../content/redirects.json', import.meta.url), 'utf8'));
const active = manifest.pages.filter(p => p.release !== 'excluded-standalone');
const errors = [], records = [], titles = new Map(), htmlByPath = new Map();
const strip = s => s.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,' ').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
const attr = (tag,key) => tag.match(new RegExp(`${key}="([^"]*)"`,'i'))?.[1];
async function fetchPage(path, init = {}) { const r = await fetch(origin+path, { signal: AbortSignal.timeout(30000), headers: { 'user-agent': 'Lighthouse SEO local verification' }, ...init }); return { r, html: await r.text() }; }
for (let i=0;i<active.length;i+=5) await Promise.all(active.slice(i,i+5).map(async page => {
  const {r,html} = await fetchPage(page.path); htmlByPath.set(page.path,html);
  const meta = [...html.matchAll(/<meta\b[^>]*>/gi)].map(m=>m[0]);
  const robots = meta.filter(t=>attr(t,'name')==='robots').map(t=>attr(t,'content')).join(' ');
  const canonical = [...html.matchAll(/<link\b[^>]*>/gi)].map(m=>m[0]).filter(t=>attr(t,'rel')==='canonical').map(t=>attr(t,'href'));
  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1];
  const description = meta.find(t=>attr(t,'name')==='description');
  const h1 = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  if(r.status!==200)errors.push(`${page.path}: status ${r.status}`);
  if(!title)errors.push(`${page.path}: missing title`);
  if(!description||!attr(description,'content')?.trim())errors.push(`${page.path}: missing description`);
  if(h1.length!==1)errors.push(`${page.path}: ${h1.length} H1 elements`);
  if(page.indexable && (/noindex/i.test(robots)||/noindex/i.test(r.headers.get('x-robots-tag')||'')))errors.push(`${page.path}: unexpectedly noindex`);
  if(!page.indexable&&!/noindex/i.test(robots))errors.push(`${page.path}: legal policy needs noindex`);
  if(canonical.length!==1||canonical[0]!==`https://projektsvision.com${page.path==='/'?'/':page.path}`)errors.push(`${page.path}: incorrect canonical ${canonical.join(',')}`);
  if(title&&titles.has(title))errors.push(`${page.path}: duplicate title with ${titles.get(title)}`); else titles.set(title,page.path);
  if(page.type==='guide'&&strip(html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i)?.[1]||'').length<500)errors.push(`${page.path}: primary guide content missing`);
  for(const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)){try{JSON.parse(match[1]);}catch{errors.push(`${page.path}: invalid JSON-LD`);}}
  records.push({path:page.path,status:r.status,indexable:page.indexable,h1:h1.length,bytes:Buffer.byteLength(html)});
}));
const sitemap=(await fetchPage('/sitemap.xml')).html;
const listed=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
const expected=active.filter(p=>p.indexable).map(p=>`https://projektsvision.com${p.path==='/'?'/':p.path}`);
if(new Set(listed).size!==listed.length)errors.push('Duplicate sitemap URLs');
for(const url of expected)if(!listed.includes(url))errors.push(`Missing sitemap URL ${url}`);
for(const url of listed)if(!expected.includes(url))errors.push(`Unexpected sitemap URL ${url}`);
const negative=['/blog/not-a-published-guide','/solutions/not-a-solution','/tools/not-a-tool','/services/not-a-service',...manifest.pages.filter(p=>p.release==='excluded-standalone').map(p=>p.path)];
for(const p of negative){const {r,html}=await fetchPage(p);if(r.status!==404)errors.push(`${p}: expected 404, received ${r.status}`);if(!/<meta[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(html))errors.push(`${p}: missing error-page noindex`);}
const paths=new Set(active.map(p=>p.path));const linked=new Set();const assets=new Set();
for(const [path,html]of htmlByPath){
  for(const m of html.matchAll(/<a\b[^>]*href="([^"#]*)[^\"]*"/g)){
    const href=m[1].replace(/&amp;/g,'&');if(!href.startsWith('/')||href.startsWith('//'))continue;
    const target=href.split(/[?#]/)[0]||'/';linked.add(target);
    if(!paths.has(target)&&!target.startsWith('/clients/')&&!/\.[a-z0-9]+$/i.test(target))errors.push(`${path}: unmapped internal link ${target}`);
  }
  for(const m of html.matchAll(/<img\b[^>]*src="([^"?]+)[^"]*"/g))if(m[1].startsWith('/'))assets.add(m[1]);
}
for(const p of active)if(p.path!=='/'&&!linked.has(p.path))errors.push(`${p.path}: no incoming crawlable link`);
for(const [type,hub]of [['guide','/blog'],['solution','/solutions'],['service','/services'],['tool','/tools']]){
  const doc=htmlByPath.get(hub)||'';
  for(const p of active.filter(p=>p.type===type))if(!doc.includes(`href="${p.path}"`))errors.push(`${hub}: missing server-rendered link to ${p.path}`);
}
for(const asset of assets){const {r}=await fetchPage(asset);if(r.status!==200)errors.push(`Broken image ${asset}: ${r.status}`);}
const llmsRes=await fetchPage('/llms.txt');
if(llmsRes.r.status!==200||!llmsRes.html.startsWith('# Projekts Vision'))errors.push(`Missing or invalid /llms.txt (${llmsRes.r.status})`);
if(!/max-age=31536000/i.test(llmsRes.r.headers.get('strict-transport-security')||''))errors.push('/llms.txt missing Strict-Transport-Security header');
const apexRootRes=await fetchPage('/');
if(!/max-age=31536000/i.test(apexRootRes.r.headers.get('strict-transport-security')||''))errors.push('/ missing Strict-Transport-Security header');
// Exercise the actual host rule without leaving localhost.
const hostRootResponse=await new Promise((resolve,reject)=>{const req=http.get(origin+'/',{headers:{Host:'www.projektsvision.com'}},r=>{r.resume();resolve({status:r.statusCode,location:r.headers.location,hsts:r.headers['strict-transport-security']||''});});req.on('error',reject);});
if(hostRootResponse.status!==308||hostRootResponse.location!=='https://projektsvision.com/')errors.push(`Host root redirect returned ${hostRootResponse.status} -> ${hostRootResponse.location}`);
if(!/max-age=31536000/i.test(hostRootResponse.hsts))errors.push('Host root redirect missing Strict-Transport-Security header');
const hostResponse=await new Promise((resolve,reject)=>{const req=http.get(origin+'/solutions/salon-loyalty-software?utm_source=qa',{headers:{Host:'www.projektsvision.com'}},r=>{r.resume();resolve({status:r.statusCode,location:r.headers.location,hsts:r.headers['strict-transport-security']||''});});req.on('error',reject);});
if(hostResponse.status!==308||hostResponse.location!=='https://projektsvision.com/solutions/salon-loyalty-software?utm_source=qa')errors.push('Host redirect did not preserve path/query');
if(!/max-age=31536000/i.test(hostResponse.hsts))errors.push('Host redirect missing Strict-Transport-Security header');
for(const {source,destination}of redirects){
  const {r}=await fetchPage(source,{redirect:'manual'});
  if(r.status!==301&&r.status!==308){errors.push(`Redirect ${source}: expected 301/308, received ${r.status}`);continue;}
  const loc=r.headers.get('location')||'';
  let locPath='';
  try{locPath=new URL(loc,origin).pathname;}catch{}
  if(locPath!==destination){errors.push(`Redirect ${source}: expected Location ${destination}, received ${loc}`);continue;}
  const destRes=await fetchPage(destination,{redirect:'manual'});
  if(destRes.r.status!==200)errors.push(`Redirect ${source} -> ${destination}: destination returned ${destRes.r.status}`);
}
const result={testedAt:new Date().toISOString(),buildId:fs.readFileSync('apps/website/.next/BUILD_ID','utf8').trim(),origin,indexable:expected.length,publicPages:active.length,sitemap:listed.length,redirects:redirects.length,negativeRoutes:negative.length,images:assets.size,errors,records};
fs.mkdirSync('.local-seo',{recursive:true});fs.writeFileSync('.local-seo/release-crawl.json',JSON.stringify(result,null,2));
console.log(JSON.stringify({...result,records:undefined},null,2));if(errors.length)process.exitCode=1;
