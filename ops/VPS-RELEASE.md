# VPS inspection and single-release procedure

> Status update: the latest release is now deployed. See [the completed deployment record](DEPLOYMENT-2026-12-01.md) for current paths, checks and rollback. The inspection facts and proposed procedure below describe the pre-deployment baseline.

Inspected read-only on 1 December 2026 via Paramiko. No server files, permissions, services, data or deployments were changed. Credentials are not part of this repository or artifact. Local sanitized evidence: `.local-seo/vps-inspection.json`.

## Observed deployment

| Item | Observed value |
| --- | --- |
| Application directory | `/var/www/projektsvision` (normal directory) |
| PM2 application | `projektsvision-website`; online; fork mode; zero recorded restarts |
| Current production build | `c9ZyiLyeBmeGdfZnjuqNe` |
| Runtime | Node 22.18.0, Next 16.4.5, React 19.3.1 |
| Origin | Nginx forwards the two main domain names to `localhost:3007` |
| Database | `/var/www/projektsvision/data/crm.sqlite`, with WAL and SHM present |
| Uploads | `/var/www/projektsvision/public/uploads/`; Nginx aliases this exact path |
| Process persistence | Application appears in PM2 dump; `pm2-root` startup service enabled |
| Capacity at inspection | Approximately 175 GB free disk; process approximately 78 MB RSS |

Nginx configuration validation passed. The local upstream homepage, robots and sitemap returned 200. Production sitemap contains **21 URLs**. The sampled new Wallet service, salon solution, Wallet architecture guide and Wallet calculator return 404; the existing Glitz case study returns 200. The local 86-URL candidate has not been released.

External read-only checks also returned 200 for the HTTPS homepage and sitemap using normal certificate validation. HTTP redirects to HTTPS with path/query intact. The sampled www case-study URL returns 200 with an apex canonical, rather than redirecting to the preferred host. The candidate implements and locally verifies the missing 308 host redirect with path/query preservation. A direct connection to port 3007 timed out from this computer; this single vantage point does not prove a firewall policy. Provider delivery and CDN behavior were not tested. Local sanitized evidence: `.local-seo/public-deployment-check.json`.

## Issues to resolve during the authorized release window

- `.env.local` and the database are mode `0666`; `.env` is `0644`. These permit unnecessarily broad local access. Restrict environment files and database access to the chosen runtime owner, including WAL/SHM and the containing directory. Check the final runtime user before changing ownership or permissions. Do not make the database inaccessible to the live process.
- Next currently listens on `*:3007`. A direct external connection timed out from this computer. Bind the replacement process to `127.0.0.1`, as in the supplied PM2 template; verify Nginx before activation. Do not change unrelated firewall rules or services.
- No release directory, source checkout or ecosystem configuration exists in the current application directory. Preserve it intact as the first rollback target.
- The live database uses SQLite WAL. A plain copy of `crm.sqlite` while writes continue is not a complete backup procedure. Use SQLite's online backup API, verify the backup, and retain it securely.
- Root PM2 currently owns this application. Moving to a dedicated service user is a separate operational change that needs coordinated ownership, startup and Nginx checks. The template preserves the existing PM2 identity and single-process SQLite model.

## Prepare the inactive candidate

These are reviewed instructions, **not actions already executed**. Do not activate until the local performance/interaction gates in `SEO-BUILD-STATUS.md` pass and deployment is authorized.

1. Run `python scripts/package-vps-release.py`. The allowlisted source artifact includes root `clients/`, required by the server-side logo route. It excludes environment files, data, uploads, neighbouring projects, dependencies and Windows build output. Verify its SHA-256 against `package-report.json` before and after transfer.
2. Extract into a new `/var/www/projektsvision-releases/<release-id>` directory. Do not overwrite `/var/www/projektsvision` and do not use a destructive synchronization against its public or data directories. Confirm every extracted path remains under the new release directory.
3. On Linux with Node 22.18.0, run `npm ci`, `npm run build`, `npm test` and `npm run test:seo` in the inactive release. The npm prebuild step generates both versioned robot workers. Keep build logs and the Linux build ID. The Windows build ID is not the identity of this new Linux artifact.
4. Use an isolated QA database and disable outbound providers for the candidate checks. Supply production public build settings deliberately; leave `SITE_NOINDEX` unset for the final build. Do not build using the live CRM or copy QA records to production. Preserve existing secret configuration via restricted shared files or links; never print it in logs. Audit `NEXT_PUBLIC_*` values before the build because these are public bundle inputs.
5. Start the inactive candidate on a loopback-only spare port with the isolated database and providers disabled. Run the complete route-manifest crawl and contact checks against that port, with every test runner pointed at the same isolated database. Recheck worker assets, logos, forms, mobile rendering and logs. The existing local preview launcher fixes port 3100 and its own QA database; do not assume it automatically targets the spare server process.
6. Link candidate uploads to the existing uploads path. Set `CRM_DB_PATH=/var/www/projektsvision/data/crm.sqlite` only for the approved production activation. Keep both original environment files and their precedence accounted for. A `DATABASE_URL` variable alone does not establish the CRM path used by this application.
7. Take an online database backup immediately before switching using `ops/backup-crm.py` with explicit `--source` and `--destination` paths. Use a restricted directory outside the web root and release package. The helper refuses existing destinations and runs `PRAGMA quick_check` without printing records. Its open-WAL behavior, continued writes and overwrite refusal are checked by `python scripts/check-sqlite-backup.py` with disposable fixtures. Capture the existing PM2 launch configuration securely for exact rollback; it may contain secrets. Do not store it in this repository or a public directory.

## Preserve old browser assets

An open tab can request old hashed chunks after a release. Preserve the union of the old and new `.next/static` assets and hashed `/probo/*-worker.<hash>.js` files in a shared immutable asset directory. Configure and validate Nginx locations for `/_next/static/` and `/probo/` against that union before switching, or use a tested equivalent that serves both generations. Keep the uploads alias. Do not delete older assets during activation. Confirm JavaScript MIME types, cache headers and a representative old/new chunk and worker URL. `nginx -t` must pass before any authorized reload.

## Activate once and verify

Use `ops/ecosystem.config.js` only after setting `PROJEKTS_RELEASE_DIR` to the reviewed Linux candidate. It preserves PM2 name `projektsvision-website`, port 3007 and the original CRM path, and binds Next to loopback. It does not contain secrets. A single fork requires a short restart window; this is not a zero-downtime deployment design. The filename and fields follow the [PM2 ecosystem configuration documentation](https://pm2.keymetrics.io/docs/usage/application-declaration/).

After the approved switch, check PM2 status, Nginx/upstream health, the full 64-public-page crawl (`npm run check:seo-release` and `npm run check:seo-quality -- --profile=GF` against the loopback candidate port), exact 62 sitemap entries, 30 single-hop 308 consolidation redirects (`content/redirects.json`), eight negative 404 routes (four synthetic + four unpublished case studies), www/HTTPS path-and-query redirects, production indexing headers, crawl diff (`node scripts/audit-live-seo.mjs --compare`) and actual lead persistence. Verify notification delivery with one explicitly authorized test enquiry. Avoid running the QA submission suite against production. Save the healthy PM2 state only after verification. Submit the sitemap to Search Console and record the launch timestamp.

## Rollback

Stop the failed candidate and restore the securely captured original PM2 launch configuration at `/var/www/projektsvision`, keeping the same port and existing shared CRM/uploads. Verify health, existing routes, lead intake and asset availability; save PM2 state after recovery. Do not restore an older database during a code rollback: that would discard enquiries accepted since release. The candidate adds a submission-receipt table; verify the old code tolerates the additive schema during the isolated rehearsal. Retain the backup for a separate data-recovery incident.

The remote rollback and provider-delivery checks have **not** been executed. Read-only inspection does not authorize activation, service restarts, Nginx reloads, ownership changes or backup writes on the live server.

`node scripts/check-release-restart.cjs` passed an isolated Windows drill: the same build runs first from the workspace, then from a separate copied application directory, against one disposable shared database. An accepted enquiry and its retry receipt survive the switch without a duplicate; the new service, sitemap and runtime client logo still return 200. This verifies storage independence from the application directory. It does not test compatibility with the old production version, Linux, PM2 or Nginx rollback.

The reverse-proxy boundary follows [Next.js self-hosting guidance](https://nextjs.org/docs/app/guides/self-hosting). The live-backup procedure uses the [SQLite Online Backup API](https://www.sqlite.org/backup.html).

## Pending ops task: Enable Brotli compression in Nginx

> Status: **pending authorized VPS maintenance window** (not yet applied to live Nginx).

Enable `ngx_brotli` alongside the existing gzip fallback so HTML, JavaScript, CSS, SVG, and JSON responses are served with `content-encoding: br`:

```nginx
# Requires ngx_brotli loaded in nginx.conf
brotli on;
brotli_comp_level 5;
brotli_min_length 256;
brotli_types
  text/plain
  text/css
  text/xml
  text/javascript
  application/javascript
  application/x-javascript
  application/json
  application/xml
  application/rss+xml
  application/manifest+json
  image/svg+xml;
```

After editing the Nginx site configuration on the VPS:

1. Validate syntax before reloading: `sudo nginx -t`
2. Reload gracefully: `sudo systemctl reload nginx`
3. Verify `content-encoding: br` on HTML, JS, and CSS responses:

```bash
curl -sI -H "Accept-Encoding: br, gzip" https://projektsvision.com/ | grep -i content-encoding
```

## Optional Nginx HSTS parity

Next.js now emits `Strict-Transport-Security: max-age=31536000` on apex responses (`next.config.mjs`) and on `www` `308` redirects (`proxy.js`). For defense-in-depth on static Nginx-served routes (such as `/uploads/` and HTTP/2 edge responses), you may also add inside the Nginx `server` block on port `443`:

```nginx
add_header Strict-Transport-Security "max-age=31536000" always;
```


