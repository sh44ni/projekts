// Release template only. Loading this file does not start or change PM2.
const fs = require('node:fs');
const path = require('node:path');
const release = process.env.PROJEKTS_RELEASE_DIR;
if (!release || !path.isAbsolute(release)) throw Error('Set PROJEKTS_RELEASE_DIR to the reviewed absolute Linux release directory.');
if (!fs.existsSync(path.join(release, '.next/BUILD_ID'))) throw Error('Build and verify the inactive release before using this configuration.');
module.exports = {
  apps: [{
    name: 'projektsvision-website',
    cwd: release,
    script: path.join(release, 'node_modules/next/dist/bin/next'),
    interpreter: process.execPath,
    args: ['start', '--hostname', '127.0.0.1', '--port', '3007'],
    exec_mode: 'fork',
    instances: 1,
    autorestart: true,
    kill_timeout: 10000,
    env: {
      NODE_ENV: 'production',
      PORT: '3007',
      CRM_DB_PATH: '/var/www/projektsvision/data/crm.sqlite',
      CRM_DOCUMENTS_PATH: '/var/www/projektsvision/data/crm-documents',
      PACKAGES_PRICING_APPROVED: 'true',
    },
  }],
};
