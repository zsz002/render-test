const fs = require('node:fs');
const token = process.env.POSTHOG_PROJECT_TOKEN || '';
const host = process.env.POSTHOG_HOST || '';
fs.writeFileSync('public/analytics-config.js', 'window.__analyticsConfig = '+JSON.stringify({token,host})+';\n');
console.log(token && host ? 'Analytics configuration generated' : 'Analytics disabled: configuration absent');
