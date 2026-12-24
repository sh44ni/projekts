import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { getSessionAttribution, isCrawlerUserAgent, skipBrowserAnalytics } from '../lib/analytics.js';
import {
  classifyTrafficChannel as classify, createContactLeadOnce, getCrmDb, closeCrmDb,
  recordAnalyticsBatch, getAnalyticsOverview,
} from '../lib/crm-db.js';

const fb = 'https://l.facebook.com';
for (const referrer of [fb, 'http://m.facebook.com', 'https://www.facebook.com']) {
  assert.equal(classify({ referrer, hasClickId: true }), 'Social');
  assert.equal(classify({ referrer, utmMedium: 'paid_social' }), 'Paid Ads');
}
assert.equal(classify({ utmMedium: 'unpaid', utmSource: 'facebook' }), 'Social');
assert.equal(classify({ referrer: 'https://example.org/?gclid=test' }), 'Referral');
assert.equal(classify({ referrer: 'https://google.com', hasClickId: true }), 'Paid Ads');
assert.equal(classify({ referrer: 'https://google.com' }), 'Organic Search');
assert.equal(classify({ hasClickId: 'false' }), 'Direct');
assert.equal(classify({ utmMedium: 'cpc' }), 'Paid Ads');
assert.equal(isCrawlerUserAgent('Mozilla/5.0 HeadlessChrome/159.0.0.0'), true);
assert.equal(isCrawlerUserAgent('Mozilla/5.0 Chrome/159.0.0.0'), false);

const storage = new Map();
globalThis.window = {
  location: { hostname:'projektsvision.com', pathname:'/', search:'?fbclid=private-test' },
  navigator: { webdriver:false },
  sessionStorage: { getItem:k=>storage.get(k), setItem:(k,v)=>storage.set(k,v) },
};
const social = getSessionAttribution();
assert.equal(social.hasClickId, false);
assert.equal(classify(social), 'Social');
window.location.search = '';
assert.equal(classify(getSessionAttribution()), 'Social');
assert.ok(!JSON.stringify([...storage]).includes('private-test'));
assert.equal(skipBrowserAnalytics(), false);
window.navigator.webdriver = true;
assert.equal(skipBrowserAnalytics(), true);
window.navigator.webdriver = false;
storage.clear();
window.location.search = '?utm_source=projekts_qa';
assert.equal(skipBrowserAnalytics(), true);
window.location.search = '';
assert.equal(skipBrowserAnalytics(), true);
storage.clear();
window.location.search = '?gclid=private-test';
assert.equal(classify(getSessionAttribution()), 'Paid Ads');
assert.ok(!JSON.stringify([...storage]).includes('private-test'));
delete globalThis.window;

const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'pv-attribution-'));
process.env.CRM_DB_PATH = path.join(temp,'fixture.sqlite');
try {
  const db = getCrmDb();
  function visit(id, meta, page = '/') {
    recordAnalyticsBatch({visitorId:id,sessionId:id,sessionMeta:meta,
      events:[{event_type:'pageview',path:page}]});
  }
  visit('legacy', {referrer:fb});
  db.prepare("UPDATE analytics_sessions SET channel='Paid Ads' WHERE session_id='legacy'").run();
  visit('social', social);
  visit('paid', {referrer:fb,utmMedium:'cpc'});
  visit('short', {});
  visit('qa', {}, '/pricing');
  db.prepare("INSERT INTO analytics_session_exclusions VALUES('qa','Reviewed test')").run();
  const lead = createContactLeadOnce({name:'Test',email:'test@example.test',projectType:'other',
    sessionId:'legacy',visitorId:'legacy',hasClickId:true},randomUUID(),'fixture').lead;
  assert.equal(lead.channel,'Social');
  const full = getAnalyticsOverview({preset:'7d'});
  const summary = getAnalyticsOverview({preset:'7d',snapshot:true});
  assert.equal(summary.excludedSessions, 1);
  assert.equal(summary.visitors, 4);
  assert.equal(full.kpis.visitors.current, 4);
  for (const [channel,n] of [['Social',2],['Paid Ads',1],['Direct',1]]) {
    assert.equal(full.channels.find(c=>c.channel===channel).visitors,n);
    assert.equal(summary.channels.find(c=>c.name===channel).sessions,n);
  }
  assert.ok(!full.topPages.some(p=>p.path==='/pricing'));
  assert.equal(db.prepare('SELECT COUNT(*) n FROM analytics_events').get().n,5);
  assert.equal(db.prepare("SELECT channel FROM analytics_sessions WHERE session_id='legacy'").get().channel,'Paid Ads');
  console.log('Analytics attribution, lead linking, automation filters and historical reporting passed.');
} finally {
  closeCrmDb();
  fs.rmSync(temp,{recursive:true,force:true});
}
