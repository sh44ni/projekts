# Production deployment — 1 December 2026

The user authorized the latest release. Verified 01 December 2026, 08:34 PKT; live URL: https://projektsvision.com.

## Current application

- PM2 name: `projektsvision-website`; ID 4; PID 3405761; online; zero restarts at final verification.
- Release directory: `/var/www/projektsvision-releases/20261201-8c92d3613c0c`.
- Linux build ID: `1kaIj5LW_r-uQ0U0mODrR`.
- Listener: `127.0.0.1:3007`; Nginx configuration and certificates were not changed or reloaded.
- Startup persistence: only this website's existing PM2 dump entry was replaced atomically using the installed PM2 serializer fields. Other entries were preserved. No global `pm2 save`, daemon restart, package upgrade or unrelated application operation was performed.

## Persistent state and recovery

The database remains `/var/www/projektsvision/data/crm.sqlite`, with the original uploads directory `/var/www/projektsvision/public/uploads/`. The candidate links to those uploads. Its restricted environment-file copies retain existing values; effective CRM and provider credential hashes matched the previous process. The database and environment files are 0600, and the data directory is 0700. The runtime remains under the existing root PM2 owner.

Verified online snapshots and private launch configurations are in `/var/backups/projektsvision/20261201-8c92d3613c0c`. The original app and its node_modules/build remain at `/var/www/projektsvision`.

Keep `/var/www/projektsvision` during release cleanup: it still contains the **live database and uploads**. Move persistent state in a separately verified migration before considering removal of that directory.

For an actual recovery incident, the prepared, syntax-checked runner is:

```sh
node /var/backups/projektsvision/20261201-8c92d3613c0c/rollback.cjs
```

It targets only this website, restores its captured original launch configuration and startup entry, and checks local health. It refuses an unexpected application directory. It preserves other startup entries and does not restore the database. Do not overwrite the live database during an ordinary code rollback; that would discard newer enquiries. Old → new → old compatibility was rehearsed with disposable schema-only fixtures. The live release was not deliberately rolled back after its successful activation.

## Verification and limits

Linux build, regressions, SEO unit tests, contact retries, old/new compatibility, retained assets and active-route checks passed. Independent public HTTPS validation passed 88 public pages, 86 sitemap URLs, ten excluded/unknown routes and 46 images. Preferred-host redirection, CRM authentication, worker assets and existing static assets passed. The other three PM2 processes retained their baseline PIDs/status/restart counts; Nginx's complete configuration hash matched the baseline. All temporary QA servers were stopped.

Representative live desktop/mobile rendering, robot interaction, contact navigation and Wallet service scene checks passed without sampled console errors. No production test enquiry or outgoing notification was sent. Earlier local performance-budget misses and the uncompleted exhaustive twelve-pose comparison remain documented follow-ups. This deployment does not assert new Lighthouse or field Core Web Vitals results.

Sanitized deployment evidence is in `../SEO-DEPLOYMENT-2026-12-01.json`. The source archive is `projektsvision-source-8c92d3613c0c81c8.zip` with SHA-256 `9ef56000551a44af289dd3e7035fbc6ad487dd79173a090e24902db3b478fb42`. No neighbouring project or SEO intelligence folder was included or modified.
