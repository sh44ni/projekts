import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {offers,quoteLink,publicPath} from '../lib/lead-context.js';
const {parse}=createRequire(import.meta.url)('next/dist/compiled/node-html-parser');
const source='http://127.0.0.1:3100';
const audit=offers['nextjs-audit'].path;
const booking=offers['booking-system'].path;
const crm=offers['custom-crm'].path;
const glitz='/case-studies/glitz-and-glamour-studio';
const rise='/case-studies/rise-up-construction';
const guide='/blog/how-much-does-custom-software-development-cost';
const scoped=crm+'#custom-crm';
const routes=new Map([
  [glitz,[booking,audit]],[rise,[scoped,'/solutions/roofing-construction-crm']],
  [audit,[glitz]],[booking,[glitz]],[crm,[rise,quoteLink(offers['custom-crm'].service)]],
  [guide,[scoped,quoteLink(offers['custom-crm'].service,'custom-crm')]],
  ['/blog/check-nextjs-page-indexability',[audit]],
  ['/blog/website-migration-url-preservation-checklist',[audit]],
  ['/blog/ai-chatbot-for-bookings-lead-qualification-build-vs-buy',[booking]],
  ['/services/web-application-development',[booking]],
  ['/solutions/salon-loyalty-software',[booking]],
  ['/solutions/roofing-construction-crm',[scoped]],
  ['/solutions/spreadsheet-to-custom-crm',[scoped]],
  ['/tools/custom-software-tco-calculator',[scoped]],
]);
for(const [id,offer] of Object.entries(offers)) routes.get(offer.path).push(quoteLink(offer.service,id));
const sitemap=await (await fetch(source+'/sitemap.xml')).text();
for(const loc of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)){
  const path=new URL(loc[1]).pathname;
  assert.equal(publicPath(path),path);
}
const issues=[];
for(const [path,targets] of routes) {
  const body=await (await fetch(source+path)).text();
  const main=parse(body).querySelector('main');
  const links=main.querySelectorAll('a[href]').map(el=>el.getAttribute('href').replaceAll('&amp;','&'));
  for(const target of targets) if(!links.includes(target)) issues.push(path+' → '+target);
  if(path===crm) assert(main.querySelector('#custom-crm'));
  if(path===guide) assert(main.structuredText.includes('Acceptance test'));
}
assert.deepEqual(issues,[]);
console.log('Main-content referrals and offers verified on', routes.size,'pages. All sitemap paths recognized.');
