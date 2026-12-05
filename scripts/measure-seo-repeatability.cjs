// Sequential cold profiles. Never run a competing build/audit alongside this.
const fs = require('node:fs');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const root = path.resolve(__dirname, '..');
const buildId = fs.readFileSync(path.join(root,'apps/website/.next/BUILD_ID'),'utf8').trim();
const cli = path.join(root,'.perf/tools/node_modules/lighthouse/cli/index.js');
const out = path.join(root,'.local-seo/repeatability');fs.mkdirSync(out,{recursive:true});
const samples=[];
const median = values => values.toSorted((a,b)=>a-b)[Math.floor(values.length/2)];
const metric = (entries,key) => ({median:median(entries.map(x=>x[key])),min:Math.min(...entries.map(x=>x[key])),max:Math.max(...entries.map(x=>x[key]))});
for (let run=1;run<=5;run++) for(const [name,route] of [['home','/'],['service','/services/apple-google-wallet-development']]) for(const device of ['mobile','desktop']) {
  const output=path.join(out,`${name}-${device}-${run}.json`);
  const args=[cli,`http://127.0.0.1:3100${route}`,'--output=json',`--output-path=${output}`,'--quiet','--only-categories=performance,accessibility,best-practices,seo','--chrome-flags=--headless --no-first-run --disable-extensions'];
  if(device==='desktop')args.push('--preset=desktop');
  const result=spawnSync(process.execPath,args,{cwd:root,encoding:'utf8',windowsHide:true,timeout:120000,env:{...process.env,CHROME_PATH:'C:/Program Files/Google/Chrome/Application/chrome.exe'}});
  if(result.status!==0)throw Error((result.stderr||result.error?.message||'Audit failed').slice(-1200));
  const report=JSON.parse(fs.readFileSync(output,'utf8'));
  if(report.runtimeError)throw Error(JSON.stringify(report.runtimeError));
  const entry={name,device,run,buildId,fetchTime:report.fetchTime,lighthouseVersion:report.lighthouseVersion,browser:report.environment.hostUserAgent,score:Math.round(report.categories.performance.score*100),lcpMs:report.audits['largest-contentful-paint'].numericValue,tbtMs:report.audits['total-blocking-time'].numericValue,cls:report.audits['cumulative-layout-shift'].numericValue,scores:Object.fromEntries(Object.entries(report.categories).map(([key,value])=>[key,Math.round(value.score*100)]))};
  samples.push(entry);console.log(name,device,run,'score',entry.score,'TBT',Math.round(entry.tbtMs),'LCP',Math.round(entry.lcpMs));
  fs.writeFileSync(path.join(out,'samples.json'),JSON.stringify(samples,null,2));
}
if(fs.readFileSync(path.join(root,'apps/website/.next/BUILD_ID'),'utf8').trim()!==buildId)throw Error('Build changed during measurements');
const groups=[];
for(const name of ['home','service'])for(const device of ['mobile','desktop']) {
  const entries=samples.filter(x=>x.name===name&&x.device===device);
  groups.push({name,device,runs:entries.length,score:metric(entries,'score'),lcpMs:metric(entries,'lcpMs'),tbtMs:metric(entries,'tbtMs'),cls:metric(entries,'cls')});
}
fs.writeFileSync(path.join(out,'summary.json'),JSON.stringify({buildId,conditions:'Five fresh Chrome profiles per template/device, sequential Lighthouse 12.8.2 default simulated presets on the same local production build; no parallel build or audit. Lab results, not field Core Web Vitals.',groups,samples},null,2));
console.log(JSON.stringify(groups,null,2));
