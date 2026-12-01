# SEO release status — 1 December 2026

**Deployed and verified at https://projektsvision.com.** Production verification: 01 December 2026, 08:34 PKT. This supersedes the earlier local-only release hold. The user explicitly authorized deploying the latest candidate; the outstanding lab-performance and exhaustive visual checks remain follow-up work.

## Published inventory

| Family | Indexable pages |
| --- | ---: |
| Core pages and hubs | 9 |
| Services | 10 |
| Solutions | 14 |
| Guides | 50 |
| Detailed case study | 1 |
| Interactive tools | 2 |
| Total | 86 |

Both legal pages remain public and noindex, giving **88 public pages**. Production sitemap now contains exactly 86 URLs, compared with 21 in the previous live deployment. Six additional clients remain compilation entries with overview/stack; their standalone paths remain excluded and return 404.

## Deployment and preservation

- Linux production build: `1kaIj5LW_r-uQ0U0mODrR`; previous build `c9ZyiLyeBmeGdfZnjuqNe` is retained.
- Active PM2 process: `projektsvision-website`, PID 3405761, zero restarts at the final check. It binds to `127.0.0.1:3007` and its startup entry points to `/var/www/projektsvision-releases/20261201-8c92d3613c0c`.
- Nginx configuration is unchanged. The other three PM2 processes retain their prior IDs, PIDs, statuses and restart counts. Their startup entries were preserved while updating only this website's entry.
- CRM stays at `/var/www/projektsvision/data/crm.sqlite`; existing enquiries, uploads and effective CRM/provider credentials are preserved. Environment files and database are now mode 0600; the data directory is 0700.
- Two online SQLite backups passed integrity verification. They remain under `/var/backups/projektsvision/20261201-8c92d3613c0c` with restricted access. No production data or credentials were downloaded into the project.
- The original app remains at `/var/www/projektsvision`. Twenty-one old static assets were retained in the new release for already-open browser tabs.

## Completed checks

Linux dependency installation, production build, regression tests and SEO unit tests pass. The candidate and active production build pass the full route crawl. Independent public HTTPS verification passes all 88 pages, exactly 86 sitemap URLs, ten negative routes, 46 images, both worker assets and representative legacy assets. Public canonicals, titles, descriptions, single H1s, robots and schema JSON are verified; preferred-host redirects preserve the path and query.

Contact retry, conflict, validation and service-mapping checks pass against isolated SQLite with email, webhook and AI providers disabled. An old → new → old application rehearsal passes against a schema-only clone with disposable fixture enquiries. Existing production columns remain compatible. No production test enquiry or outgoing notification was sent. Unauthenticated CRM access remains rejected.

Production browser checks confirm the desktop/mobile live robot and its click response, no mobile horizontal overflow, contact anchor/form, and the Wallet service's live scene without sampled console errors. These are representative checks, not exhaustive device or deterministic pixel coverage. Temporary QA servers and browser tabs were closed.

## Remaining quality work

The previous local five-run Lighthouse medians remain **home mobile 84 / desktop 99**, and **service mobile 93 / desktop 83**. Mobile homepage median TBT was 312ms; desktop service median TBT was 369ms. These lab measurements were made before deployment, on the Windows candidate, and are not new production or field Core Web Vitals measurements. All 34 samples scored 100 for accessibility, best practices and SEO.

The full twelve-pose deterministic visual comparison has not been repeated for the worker architecture. Actual email/webhook delivery was not exercised with a production test enquiry. Provider credentials were preserved and isolated API behavior was verified.

Search Console submission and post-launch coverage/qualified-lead monitoring remain operational follow-ups. No impression forecast or ranking guarantee is implied by the page count.

## Evidence and recovery

See `SEO-DEPLOYMENT-2026-12-01.json` for the deployment record, `SEO-RELEASE-VERIFICATION.json` for historical local measurements plus production evidence, and `ops/DEPLOYMENT-2026-12-01.md` for current paths and rollback. The exact source archive SHA-256 is `9ef56000551a44af289dd3e7035fbc6ad487dd79173a090e24902db3b478fb42`. The archive was verified before extraction and built on Linux; Windows build output was not deployed.

The neighbouring SEO intelligence folder was excluded from packaging and was not changed.
