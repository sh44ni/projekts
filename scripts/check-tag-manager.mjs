import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { GTM_CONTAINER_ID, GTM_SCRIPT_URL, GTM_INITIALIZER, shouldLoadTagManager } from '../lib/tag-manager.js';

assert.equal(GTM_CONTAINER_ID, 'GTM-KHD5F52N');
assert.equal(GTM_SCRIPT_URL, 'https://www.googletagmanager.com/gtm.js?id=GTM-KHD5F52N');
for (const route of ['/', '/contact', '/services/ai-automation']) assert.equal(shouldLoadTagManager('projektsvision.com', route), true);
for (const route of ['/crm', '/crm/leads', '/crm/print/private-id']) assert.equal(shouldLoadTagManager('projektsvision.com', route), false);
for (const host of ['localhost', '127.0.0.1', 'projektsvision.com.example.test']) assert.equal(shouldLoadTagManager(host, '/contact'), false);
assert.equal(shouldLoadTagManager('projektsvision.com', '/', false), false);
const previous={ event:'existing_event' },dataLayer=[previous],sandbox={window:{dataLayer}};
vm.runInNewContext(GTM_INITIALIZER,sandbox);
assert.equal(sandbox.window.dataLayer,dataLayer);assert.equal(dataLayer[0],previous);assert.equal(dataLayer[1][0],'js');assert.ok(Number.isFinite(dataLayer[1][1].getTime()));
sandbox.window.gtag('event','example',{source:'fixture'});assert.equal(dataLayer[2][0],'event');assert.equal(dataLayer[2][1],'example');
const component=fs.readFileSync('components/analytics/GoogleTagManager.jsx','utf8');assert.match(component,/strategy="afterInteractive"/);assert.match(component,/id="projekts-gtm-container"/);
const login=fs.readFileSync('components/crm/workspace/CrmShell.jsx','utf8');assert.match(login,/<a className="cw-muted" href="https:\/\/projektsvision.com\/">\s*Return to website\s*<\/a>/);
console.log('Tag Manager passed container ID, initialization, existing queue, public-host/private-route isolation and document-boundary checks.');
