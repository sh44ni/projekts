// Reproduce the pre-launch comparison without exposing search strings in version control.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');
const dictionary = require('../docs/organic-leads/intent-v1.json');
const base = require('../.local-seo/gsc-projekts-2026-12-15.json');
const evidence = require('../.local-seo/gsc-intent-2026-12-16.json');
const {urls} = require('../.local-seo/buyer-pages-2026-12-16.json');
const rules = new Map();
for (const [intent, terms] of Object.entries(dictionary)) {
  for (const key of terms) {
    assert(!rules.has(key), 'ambiguous rule');
    rules.set(key, intent);
  }
}
const classify = term => {
  const key = createHash('sha256').update(term).digest('hex');
  assert(rules.has(key), 'new query requires review and a new dictionary version');
  return rules.get(key);
};
const sum = (rows, field='impressions') => rows.reduce((t,r)=>t+r[field],0);
const buying = row => ['Provider or quote','Service or audit'].includes(classify(row.keys[0]));
assert.equal(base.site, 'sc-domain:projektsvision.com');
assert.equal(evidence.site, base.site);
assert.equal(base.type, 'web');
assert.equal(base.recent.metadata.firstIncompleteDate,'2026-12-14');
const targets = urls.filter(p=>/^\/(services|solutions)\//.test(p));
assert.equal(targets.length,23);
assert.equal(targets.filter(p=>evidence.inspections[p]?.verdict==='PASS').length,17);
const windows = {};
for (const key of ['previous28','latest28']) {
  const period = base.periods[key];
  const {start,end,total:[{impressions,clicks}],query,page,device} = period;
  const day = base.daily.rows.filter(r=>r.keys[0]>=start && r.keys[0]<=end);
  assert.equal(day.length,28);
  for(const rows of [day,device]){
    assert.equal(sum(rows),impressions);
    assert.equal(sum(rows,'clicks'),clicks);
  }
  const byIntent = Object.fromEntries(Object.keys(dictionary).map(k=>[k,sum(query.filter(r=>classify(r.keys[0])===k))]));
  const current = page.filter(r=>targets.includes(new URL(r.keys[0]).pathname));
  const service = query.filter(buying);
  const countries = key==='latest28'?evidence.periods.commercial['query,country']:null;
  if(countries) {
    assert.equal(sum(countries),sum(query));
    assert.equal(sum(countries.filter(r=>r.keys[1]==='usa' && buying(r))),20);
  }
  const summary = {start,end,impressions,clicks,terms:query.length,disclosed:sum(query),unknown:impressions-sum(query),byIntent,service:sum(service),serviceClicks:sum(service,'clicks'),commercial:sum(current),commercialClicks:sum(current,'clicks')};
  windows[key] = {...period,day,'query,country':countries,summary};
  console.log(summary);
}
const x=windows.latest28.summary;
assert.deepEqual([x.impressions,x.clicks,x.terms,x.disclosed,x.unknown,x.byIntent['Provider or quote'],x.service,x.byIntent['Budget research'],x.commercial,x.commercialClicks,x.serviceClicks],[746,2,107,415,331,11,23,239,135,0,0]);
assert.equal(windows.previous28.summary.impressions,21);
fs.writeFileSync('.local-seo/organic-baseline-v1.json', JSON.stringify({site:base.site,type:base.type,retrieved:[base.retrieved,evidence.retrieved],firstIncomplete:base.recent.metadata.firstIncompleteDate,windows},null,2));
