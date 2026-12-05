# CRM production release — 4 December 2026

Status: **deployed and verified**. User authorization covered production backup, preflight and isolated website deployment. The later V2 visual redesign is a local plan/concept and is not included in this release.

## Active release

- Website: `https://projektsvision.com`.
- Release: `/var/www/projektsvision-releases/20261204-8a5fb0efeeb0`.
- Linux build: `_hzb5H7rMl14UTwPSYku8`.
- PM2: only `projektsvision-website`, ID `5`, PID `2210436`, online, zero restarts at verification; upstream remains loopback port `3007`.
- Source SHA-256: `8a5fb0efeeb04af56a22e17fa17e88767d1b72c1ab0e0332c1063c278b6ec9e7`.
- Source archive SHA-256: `9fcc2c19e29b002c7434b87ec7d149189bc821ead4c3d0a0ef6688d7d893b256`; 471 allowlisted source files. Environment, databases, uploads, local previews and neighbouring projects excluded.

The initial CRM/contact release was `20261204-bc14030cc688`, build `dWzyNboIwUv47J_RTUb7f`. The final release adds public GTM and restores the CRM logo to the original white/gray fills. It also uses a full document navigation when leaving the CRM sign-in screen for the public website. The full V2 design concept is not packaged.

## Backup and persistent data

Final backup directory: `/var/backups/projektsvision/20261204-8a5fb0efeeb0/`.

Retained a verified online SQLite backup before preflight and another immediately before activation, persistent-file archive, previous launch/environment/startup snapshots and release state. All 39 public upload files were backed up. Private document storage existed and was empty at preflight. Backup files remain private on the VPS; no secrets are copied into this report.

Both final SQLite snapshots are 573,440 bytes, have mode `0600`, and independently returned `PRAGMA quick_check = ok` after deployment. The persistent archive contains 39 regular files, and the rollback script exists. Final remote verification completed at `2026-12-04T16:45:32Z`; live headless Playwright verification completed at `2026-12-04T16:54:18Z`.

Production paths remain:

- Database: `/var/www/projektsvision/data/crm.sqlite`.
- Private documents: `/var/www/projektsvision/data/crm-documents`.
- Existing public uploads: `/var/www/projektsvision/public/uploads`, linked from each release.

The additive migration rehearsal used a backup clone, compared every original table/column/row fingerprint and reopened the migrated copy with old code. Original records were preserved. Live integrity checks passed with all four CRM migration versions present. A named owner had been created by the time of final inspection; deployment did not create an owner or overwrite account settings.

## Preflight and automated gates

Built and tested the inactive release on Linux with the production Node version, low CPU/IO priority and bounded build memory. Passed the stamped release checker, including 12 script groups, 15 CRM domain groups, 57 isolated HTTP assertions and the public quality crawl of 62 pages with zero findings. Provider-backed actions were disabled in test servers.

An initial candidate failed the Linux loopback-origin test before activation. The fix accepts localhost/127.0.0.1/IPv6 loopback aliases only at the same protocol and port; cross-site and other-origin checks remain enforced. The corrected complete suite passed before production activation.

Private storage paths were checked against Nginx roots/aliases and private URL probes returned denial/not-found responses. New public script/style assets were checked over HTTPS. 116 legacy static assets were retained in the final release for existing sessions.

No production test enquiries, invoices, payments or notifications were created. Production contact mutation testing used invalid input only. Credentials and integration environment hashes were preserved.

## Deployment isolation and rollback

Restarted only the website PM2 application. Updated only its entry in the persisted PM2 startup dump. Did not run a global `pm2 save`, restart unrelated services or modify Nginx.

All three unrelated PM2 applications retained their exact PIDs, statuses and restart counts. Their runtime digest remained `707249c9081c6f0fdcc8abcf308693c16b6e8b3896853b50373d08b5733f9aad`.

Nginx configuration digest remained `d94b7872b69b09fd85b9fa2563b7b23174dcb048946f9fb411dc75071fabd00d3`.

To roll back the final logo/GTM correction to the preceding CRM release, run on the VPS:

```sh
node /var/backups/projektsvision/20261204-8a5fb0efeeb0/rollback.cjs
```

The first CRM release's pre-CRM rollback is retained separately:

```sh
node /var/backups/projektsvision/20261204-bc14030cc688/rollback.cjs
```

Rollback preserves the current database and persistent files. Do not restore an old database backup over new production writes as part of routine code rollback.

## Live verification

Production verification passed for `/`, `/contact`, `/crm`, `/sitemap.xml` and `/robots.txt`, along with new and retained static assets. Verified actual configured authentication behavior without re-enabling shared access after named-owner onboarding. Database quick check, private-storage persistence, website startup entry, credential hashes, unrelated processes and Nginx comparisons passed.

Headless Playwright CLI additionally verified on the live site:

- CRM logo computed fills are `rgb(244, 244, 248)` and `rgb(169, 169, 188)`.
- CRM sign-in loads no Google Tag Manager script and makes no GTM requests.
- Contact credit text contains only **Meet our global team.**, linking to `/about`.
- Public pages load `GTM-KHD5F52N` successfully with HTTP 200; `dataLayer` and `gtag` initialization are present.
- Public navigation does not duplicate the GTM loader. No page JavaScript errors occurred.

GTM is installed; the contents/publication of tags inside the Google account are outside this deployment. Accounts remains DIP. External sending/signing continues to be manually recorded; no new email or signing provider is implied.

Local live-check evidence: `.local-seo/crm-redesign-v2/production-playwright-check.json`, `production-logo-restored.png` and `production-contact-global-team.png`. Remote private phase logs and state are retained in the backup directory.
