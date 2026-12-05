// Local QA only: never use the production CRM or send provider messages.
const path=require('node:path');
process.env.CRM_DB_PATH=path.resolve('.local-seo/qa.sqlite');
process.env.CONTACT_WEBHOOK_URL='';
process.env.RESEND_API_KEY='';
process.env.OPENAI_API_KEY='';
// Rendering-only preview: never inherit production bridge credentials.
process.env.SITE_API_SECRET='';
process.argv=['node','next','start','apps/website','--hostname','127.0.0.1','--port','3100'];
require('next/dist/bin/next');
