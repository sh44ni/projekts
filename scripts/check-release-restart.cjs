// Local process/directory switch only. Never connect to production or send mail.
const fs = require('node:fs');
const path = require('node:path');
const {spawn} = require('node:child_process');
const {once} = require('node:events');
const {randomUUID} = require('node:crypto');
const assert = require('node:assert/strict');
const {DatabaseSync} = require('node:sqlite');
const root = path.resolve(__dirname,'..');
const directory = path.join(root,'.local-seo','restart-drill',randomUUID());
const candidate = path.join(directory,'candidate');
const database = path.join(directory,'shared','crm.sqlite');
const origin = 'http://127.0.0.1:3108';
const buildId = fs.readFileSync(path.join(root,'apps/website/.next/BUILD_ID'),'utf8').trim();
let child;
async function stop() {
  if (!child || child.exitCode !== null) { child=null; return; }
  const ended=once(child,'exit');child.kill('SIGTERM');await ended;child=null;
}
async function start(cwd) {
  // Refuse to reuse a port occupied by any other process.
  try {await fetch(origin,{signal:AbortSignal.timeout(700)});throw Error('QA port 3108 is already occupied');}
  catch(error) {if(error.message==='QA port 3108 is already occupied')throw error;}
  child=spawn(process.execPath,[path.join(root,'node_modules/next/dist/bin/next'),'start','--hostname','127.0.0.1','--port','3108'],{cwd,windowsHide:true,stdio:['ignore','pipe','pipe'],env:{...process.env,NODE_ENV:'production',CRM_DB_PATH:database,CONTACT_WEBHOOK_URL:'',RESEND_API_KEY:'',OPENAI_API_KEY:''}});
  let log='';child.stdout.on('data',chunk=>{log=(log+chunk).slice(-4000);});child.stderr.on('data',chunk=>{log=(log+chunk).slice(-4000);});
  for(let tries=0;tries<100;tries++) {
    if(child.exitCode!==null)throw Error(`QA server failed: ${log}`);
    try {const response=await fetch(origin,{signal:AbortSignal.timeout(700)});if(response.status===200)return;}catch{}
    await new Promise(resolve=>setTimeout(resolve,200));
  }
  throw Error(`QA server never became healthy: ${log}`);
}
async function submit(payload) {
  const response=await fetch(origin+'/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
  assert.equal(response.status,200);return response.json();
}
(async()=>{
  fs.mkdirSync(path.join(candidate,'content'),{recursive:true});fs.mkdirSync(path.dirname(database),{recursive:true});
  for(const name of ['apps/website/.next','apps/website/public','clients'])fs.cpSync(path.join(root,name),path.join(candidate,name),{recursive:true,filter:file=>path.relative(root,file).split(path.sep).slice(0,2).join('/')!=='apps/website/public/uploads'});
  for(const name of ['package.json','next.config.mjs','content/redirects.json'])fs.copyFileSync(path.join(root,name),path.join(candidate,name));
  const payload={submissionId:randomUUID(),name:'Local restart fixture',email:'restart@example.test',projectType:'apple-google-wallet-development',message:'Disposable directory-switch verification'};
  try {
    await start(root);const first=await submit(payload);await stop();
    await start(candidate);
    for(const route of ['/services/apple-google-wallet-development','/clients/glitzandglamour.svg','/sitemap.xml'])assert.equal((await fetch(origin+route)).status,200,route);
    const redir=await fetch(origin+'/blog/wallet-loyalty-measurement-retention',{redirect:'manual'});assert.equal(redir.status,308);assert.equal(redir.headers.get('location'),'/blog/apple-google-wallet-loyalty-cards-for-business');
    const replay=await submit(payload);assert.equal(replay.leadId,first.leadId);assert.equal(replay.replayed,true);await stop();
    const db=new DatabaseSync(database,{readOnly:true});assert.equal(db.prepare('SELECT count(*) AS count FROM leads').get().count,1);db.close();
    const result={testedAt:new Date().toISOString(),buildId,productionTouched:false,sourceDirectorySwitch:true,sharedDatabasePreserved:true,retryReceiptPreserved:true,uniqueLeads:1,qualification:'Same Windows candidate build restarted from two directories using a disposable shared database; not an old-production-version rollback, Linux, PM2 or Nginx rehearsal.'};
    fs.writeFileSync(path.join(root,'.local-seo/restart-drill.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));
  } finally {await stop();}
})().catch(error=>{console.error(error.message);process.exitCode=1;});
