const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const buildId = fs.readFileSync(path.join(root, 'apps/website/.next/BUILD_ID'), 'utf8').trim();
const cli = path.join(root, '.perf/tools/node_modules/lighthouse/cli/index.js');
if (!fs.existsSync(cli)) throw Error('Use the existing pinned Lighthouse tools before running this measurement.');
const targets = [['home','/'],['service','/services/apple-google-wallet-development'],['solution','/solutions/salon-loyalty-software'],['guide','/blog/apple-wallet-vs-google-wallet-loyalty-implementation'],['case','/case-studies/glitz-and-glamour-studio'],['wallet-tool','/tools/wallet-loyalty-cost-calculator'],['tco-tool','/tools/custom-software-tco-calculator']];
const directory = path.join(root,'.local-seo/lighthouse'); fs.mkdirSync(directory,{recursive:true});
const selected=process.argv.slice(2);
const summary=selected.length&&fs.existsSync(path.join(directory,'summary.json'))?JSON.parse(fs.readFileSync(path.join(directory,'summary.json'),'utf8')).filter(r=>!selected.includes(r.name)):[];
for(const [name,route] of targets.filter(([name])=>!selected.length||selected.includes(name))) for(const device of ['mobile','desktop']) {
  const output=path.join(directory,`${name}-${device}.json`);
  const args=[cli,`http://127.0.0.1:3100${route}`,'--output=json',`--output-path=${output}`,'--quiet','--only-categories=performance,accessibility,best-practices,seo','--chrome-flags=--headless --no-first-run --disable-extensions'];
  if(device==='desktop')args.push('--preset=desktop');
  const run=spawnSync(process.execPath,args,{cwd:root,encoding:'utf8',windowsHide:true,timeout:120000,env:{...process.env,CHROME_PATH:'C:/Program Files/Google/Chrome/Application/chrome.exe'}});
  if(run.status!==0){summary.push({name,route,device,error:(run.stderr||run.error?.message||'Lighthouse failed').slice(-1000)});console.log(name,device,'failed');continue;}
  const report=JSON.parse(fs.readFileSync(output,'utf8'));
  const entry={name,route,device,buildId,testedAt:report.fetchTime,version:report.lighthouseVersion,browser:report.environment.hostUserAgent,scores:Object.fromEntries(Object.entries(report.categories).map(([k,v])=>[k,Math.round(v.score*100)])),lcpMs:report.audits['largest-contentful-paint'].numericValue,tbtMs:report.audits['total-blocking-time'].numericValue,cls:report.audits['cumulative-layout-shift'].numericValue,issues:Object.entries(report.audits).filter(([,a])=>a.score!==null&&a.score<1&&a.details?.type==='table').map(([id,a])=>({id,title:a.title,score:a.score})),runtimeError:report.runtimeError};
  summary.push(entry);console.log(name,device,JSON.stringify(entry.scores),'LCP',Math.round(entry.lcpMs));
  fs.writeFileSync(path.join(directory,'summary.json'),JSON.stringify(summary,null,2));
}
fs.writeFileSync(path.join(directory,'summary.json'),JSON.stringify(summary,null,2));
if(summary.some(r=>r.error||r.runtimeError))process.exitCode=1;
