import { notFound } from 'next/navigation';
import Link from 'next/link';
import Container from '../../../../../../components/shared/Container';
import SubpageLayout from '../../../../../../components/shared/SubpageLayout';
import AuthorByline from '../../../../../../components/shared/AuthorByline';
import {
  FOUNDED_YEAR,
  getLeadershipTeam,
  getLeaderById,
} from '../../../../../../content/portfolio';
import { getPublishedPosts } from '../../../../../../content/posts';
import { getPublishedServices } from '../../../../../../content/services';
import { getPublishedSolutions } from '../../../../../../content/solutions';
import { getPublishedCaseStudies } from '../../../../../../content/case-studies';
import { SITE } from '../../../../../../content/site';
import {
  buildMetadata,
  buildBreadcrumbSchema,
  buildProfilePageSchema,
} from '../../../../../../lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return getLeadershipTeam().map((leader) => ({
    slug: leader.id,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const leader = getLeaderById(slug);

  if (!leader) {
    return buildMetadata({
      title: 'Team member not found',
      path: `/about/team/${slug}`,
      published: false,
    });
  }

  return buildMetadata({
    title: leader.seoTitle || `${leader.name} — ${leader.role}`,
    ogTitle: leader.ogTitle,
    description: leader.metaDescription || leader.bio,
    path: `/about/team/${leader.id}`,
    published: true,
  });
}

const LEADER_PAGE_COPY = {
  'zeeshan-khan': {
    answerSummary:
      'Zeeshan Khan is the Founder and Head of Operations at Projekts Vision, a software company he co-founded in 2021. He leads Python, Next.js, and PostgreSQL system design across the Americas, Oman, and Pakistan. Every client build ships on a fixed quote with 100% source code transfer.',
    bioHeading: 'Background and system architecture focus of Zeeshan Khan',
    credentialsHeading: 'Responsibilities and stack led by Zeeshan Khan',
    projectsHeading: 'Client software platforms led by Zeeshan Khan',
    projectsIntro:
      'Zeeshan maps database keys, API routes, and signing rules before UI work begins. Below are three live builds he led from first scope to full repo handover.',
    diagramAlt:
      'Zeeshan Khan full-stack Python, Next.js, PostgreSQL, and Wallet pass delivery map',
    diagramCaption:
      'How Zeeshan Khan connects Next.js interfaces, Python FastAPI services, and SQL data models across four review gates.',
    projects: [
      {
        kicker: 'San Marcos, CA · Next.js 16 & Wallet Passes.',
        title: 'Glitz & Glamour Studio.',
        summary:
          'Built the Next.js 16.1.1 and PostgreSQL core behind booking completion stamps, Apple PassKit APNs pushes, Google Wallet cards, and a 29-step EN/ES contract wizard.',
        linkHref: '/case-studies/glitz-and-glamour-studio',
        linkLabel: 'Read the Glitz & Glamour Studio case study.',
      },
      {
        kicker: 'California, USA · FastAPI & PostgreSQL 16.',
        title: 'Rise Up Roofing & Construction.',
        summary:
          'Shaped the Python FastAPI 0.115.6, PostgreSQL 16, and Redis 7 backend running a 5-macro, 15-stage CRM, SLA timers, and Playwright Letter PDF proposals.',
        linkHref: '/case-studies/rise-up-construction',
        linkLabel: 'Read the Rise Up Roofing case study.',
      },
      {
        kicker: 'Muscat, Oman · FastAPI & SQLite WAL.',
        title: 'Telal Al-Bidaya Property ERP.',
        summary:
          'Led the v2 internal property ERP in Oman with English and Arabic RTL views, 3-decimal OMR rent ledgers, 5% VAT tax invoices, and Puppeteer PDF contracts.',
        linkHref: '/case-studies/telal-al-bidaya',
        linkLabel: 'Read the Telal Al-Bidaya case study.',
      },
    ],
    visuals: [
      {
        src: '/case-studies/riseup/crm-pipeline-kanban.webp',
        alt: 'Rise Up Roofing 15-stage CRM pipeline Kanban interface led by Zeeshan Khan',
        caption:
          'Rise Up Roofing 5-macro, 15-stage CRM pipeline backed by FastAPI, PostgreSQL 16, and Redis 7.',
      },
      {
        src: '/case-studies/telal/accounts-vat-ledger.webp',
        alt: 'Telal Al-Bidaya Property ERP accounts and 5% VAT ledger view in 3-decimal OMR',
        caption:
          'Telal Al-Bidaya Property ERP accounts view supporting 3-decimal OMR rent ledgers and 5% VAT tax invoices.',
      },
    ],
  },
  'christian-lavalle': {
    answerSummary:
      'Christian Lavalle is CEO USA at Projekts Vision, leading client strategy and fixed-quote scoping across the Americas. He turns rough product notes into clear written milestone scopes in one business day. At launch, he confirms your team holds 100% of every repo, domain, and key.',
    bioHeading: 'Americas client strategy and scoping led by Christian Lavalle',
    credentialsHeading: 'Responsibilities and scoping standards of Christian Lavalle',
    projectsHeading: 'Americas client builds scoped with Christian Lavalle',
    projectsIntro:
      'Christian locks user roles, non-goals, and acceptance checks in writing before code starts. Here is how that process works on live Americas engagements.',
    diagramAlt:
      'Christian Lavalle Americas fixed-quote scoping, weekly staging, and IP custody workflow',
    diagramCaption:
      'Four commercial and staging gates Christian Lavalle uses to keep Americas software builds on fixed quotes with zero hourly billing.',
    projects: [
      {
        kicker: 'San Marcos, CA · Owned Booking & Wallet.',
        title: 'Glitz & Glamour Studio.',
        summary:
          'Guided Americas discovery, milestone staging demos, and sign-off as the studio replaced monthly loyalty SaaS bills with owned booking, Wallet cards, and EN/ES contracts.',
        linkHref: '/case-studies/glitz-and-glamour-studio',
        linkLabel: 'Read the Glitz & Glamour Studio case study.',
      },
      {
        kicker: 'California, USA · 15-Stage Roofing CRM.',
        title: 'Rise Up Roofing & Construction.',
        summary:
          'Aligned field sales and office milestones for a 5-macro, 15-stage roofing CRM, AI Proposal Studio PDFs, and an 81-URL local search site in California.',
        linkHref: '/case-studies/rise-up-construction',
        linkLabel: 'Read the Rise Up Roofing case study.',
      },
      {
        kicker: 'Fixed Quotes & Flat Monthly Plans.',
        title: 'Transparent Commercial Terms.',
        summary:
          'New web, mobile, and CRM builds ship on written fixed quotes. Ongoing SEO, Google and Meta Ads, and care run on flat monthly plans.',
        linkHref: '/pricing',
        linkLabel: 'Compare fixed project quotes and monthly plans.',
      },
    ],
    visuals: [
      {
        src: '/case-studies/glitz/gsc-growth-verified.webp',
        alt: 'Glitz & Glamour Studio verified Search Console growth metrics scoped with Christian Lavalle',
        caption:
          'Glitz & Glamour Studio recorded 314 organic booking requests and 69 registered clients (Dec 16, 2026 snapshot; 266 clicks and 11,851 GSC impressions over 90 days as of Dec 1, 2026).',
      },
      {
        src: '/case-studies/riseup/san-diego-projects-map.webp',
        alt: 'Rise Up Roofing San Diego regional project map and local search hub',
        caption:
          'Rise Up Roofing San Diego project map supporting 81 canonical local search URLs across 32 California city hubs.',
      },
    ],
  },
  'umar-farooq': {
    answerSummary:
      'Umar Farooq is Co-Founder and CEO Pakistan at Projekts Vision, a software company he co-founded in 2021. He runs our Pakistan build hub and writes Node.js, REST API, and PostgreSQL backends for custom CRMs and portals. His code keeps role checks, webhooks, and SQL ledgers safe.',
    bioHeading: 'Backend systems and CRM engines led by Umar Farooq',
    credentialsHeading: 'Core duties and backend stack of Umar Farooq',
    projectsHeading: 'Live CRMs and server builds backed by Umar Farooq',
    projectsIntro:
      'Umar puts role checks, foreign keys, and retry guards on the server so desk teams never fight duplicate rows. Below are live builds using these backend rules.',
    diagramAlt:
      'Umar Farooq Node.js, PostgreSQL, server RBAC, and safe CRM backend pipeline',
    diagramCaption:
      'Four server gates Umar Farooq checks across multi-role CRMs, shared web and mobile APIs, and SQL ledgers.',
    projects: [
      {
        kicker: 'San Marcos, CA · Shared Web & Expo API.',
        title: 'Glitz & Glamour Studio.',
        summary:
          'Checked one-run visit stamp flags and shared API routes serving the Next.js site, staff desk views, and Expo React Native app.',
        linkHref: '/case-studies/glitz-and-glamour-studio',
        linkLabel: 'Read the Glitz & Glamour Studio case study.',
      },
      {
        kicker: 'California, USA · 53 Role Rules.',
        title: 'Rise Up Roofing & Construction.',
        summary:
          'Backed multi-role CRM routes checking 53 role rules across 17 keys, split API-key vs user auth, and 24-hour to 168-hour stage timers.',
        linkHref: '/case-studies/rise-up-construction',
        linkLabel: 'Read the Rise Up Roofing case study.',
      },
      {
        kicker: 'Oman & Pakistan · Portals & Dispatch CRMs.',
        title: 'Al Ghawali, Opulique & Himalaya Security.',
        summary:
          'Backs placement stages for Al Ghawali Manpower, order and buyer sync for Opulique Oman, and guard intake for Himalaya Security.',
        linkHref: '/case-studies',
        linkLabel: 'Browse client builds on case studies.',
      },
    ],
    visuals: [
      {
        src: '/case-studies/riseup/rbac-permissions-matrix.webp',
        alt: 'Rise Up Roofing server RBAC permissions matrix enforcing 53 role rules across 17 keys',
        caption:
          'Rise Up Roofing server-side RBAC permissions matrix enforcing 53 role rules across 17 keys.',
      },
      {
        src: '/case-studies/glitz/admin-bookings-stamps.webp',
        alt: 'Glitz & Glamour Studio admin bookings and one-run visit stamp controls backed by Umar Farooq',
        caption:
          'Glitz & Glamour Studio admin booking desk and one-run completion stamp controls sharing the core API.',
      },
    ],
  },
  'bilal-ahmed': {
    answerSummary:
      'Bilal Ahmed leads Technical SEO, Google and Meta Ads, and AI Automations in the Search, Paid & AI Lab at Projekts Vision. Working with our team since 2021, he fixes Next.js crawl gaps, wires server ad tracking, and ships safe AI tools with one-click staff takeover.',
    bioHeading: 'Technical SEO, paid ads & AI focus of Bilal Ahmed',
    credentialsHeading: 'Responsibilities and search & AI stack of Bilal Ahmed',
    projectsHeading: 'Search, ad tracking & AI systems led by Bilal Ahmed',
    projectsIntro:
      'Bilal pairs clean SSR HTML and dated Search Console audits with client-owned ad tracking and human-reviewed AI chat. Below are live client results.',
    diagramAlt:
      'Bilal Ahmed technical SEO crawl hygiene, Meta CAPI deduplication, and guarded AI loop',
    diagramCaption:
      'How Bilal Ahmed connects SSR search indexing, server-side ad deduplication, and staff-reviewed AI intake.',
    projects: [
      {
        kicker: 'San Marcos, CA · 64/69 Indexed URLs & Kitty 2.0 AI.',
        title: 'Glitz & Glamour Studio.',
        summary:
          'Built the organic acquisition pipeline reaching 314 booking requests and 69 registered clients (Dec 16, 2026 snapshot; 64/69 indexed URLs, 266 clicks, and 11,851 GSC impressions as of Dec 1, 2026), alongside the 10-tool Kitty 2.0 vision chat.',
        linkHref: '/case-studies/glitz-and-glamour-studio',
        linkLabel: 'Read the Glitz & Glamour Studio case study.',
      },
      {
        kicker: 'California, USA · 81-URL Local SEO Sitemap.',
        title: 'Rise Up Roofing & Construction.',
        summary:
          'Structured 81 canonical Next.js URLs across 16 roofing services and 32 city hubs, driving 16 organic Google leads in 90 days and 21 active deals worth over $150,000 across all sources (Dec 16, 2026; 68 clicks and 24,081 GSC impressions as of Oct 11, 2026).',
        linkHref: '/case-studies/rise-up-construction',
        linkLabel: 'Read the Rise Up Roofing case study.',
      },
      {
        kicker: 'Oman & Pakistan · Search & Schema Rollouts.',
        title: 'Himalaya Security, Opulique & Think On Trip.',
        summary:
          'Guided multi-city commercial SEO for Himalaya Security, Product schema catalog indexing for Opulique Oman, and destination search hubs for Think On Trip.',
        linkHref: '/case-studies',
        linkLabel: 'Review our 3 published case studies (plus 4 builds awaiting release approval).',
      },
    ],
    visuals: [
      {
        src: '/case-studies/glitz/mobile-member-companion.webp',
        alt: 'Glitz & Glamour Studio mobile member companion and Kitty 2.0 AI experience',
        caption:
          'Glitz & Glamour Studio member companion alongside Kitty 2.0 vision chat and verified SSR search architecture.',
      },
      {
        src: '/case-studies/riseup/interactive-roof-estimator.webp',
        alt: 'Rise Up Roofing interactive roof estimator and local search conversion tool',
        caption:
          'Rise Up Roofing interactive roof estimator built for California local SEO landing pages and conversion tracking.',
      },
    ],
  },
};

function getContributionRole(item, leaderId) {
  const isAuthor = item.author === leaderId || item.editorId === leaderId;
  const isReviewer = item.reviewedBy === leaderId || item.reviewerId === leaderId;
  if (isAuthor && isReviewer) return 'Wrote & Reviewed';
  if (isAuthor) return 'Wrote';
  if (isReviewer) return 'Reviewed';
  return null;
}

export default async function TeamMemberPage({ params }) {
  const { slug } = await params;
  const leader = getLeaderById(slug);

  if (!leader) {
    notFound();
  }

  const allLeaders = getLeadershipTeam();
  const peers = allLeaders.filter((item) => item.id !== leader.id);
  const copy = LEADER_PAGE_COPY[leader.id];

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: leader.name, href: `/about/team/${leader.id}` },
  ];

  const authoredOrReviewedPosts = getPublishedPosts()
    .map((post) => ({
      slug: post.slug,
      title: post.title,
      href: `/blog/${post.slug}`,
      role: getContributionRole(post, leader.id),
    }))
    .filter((entry) => Boolean(entry.role));

  const authoredOrReviewedServices = getPublishedServices()
    .map((svc) => ({
      slug: svc.slug,
      title: svc.title,
      href: `/services/${svc.slug}`,
      role: getContributionRole(svc, leader.id),
    }))
    .filter((entry) => Boolean(entry.role));

  const authoredOrReviewedSolutions = getPublishedSolutions()
    .map((sol) => ({
      slug: sol.slug,
      title: sol.title,
      href: `/solutions/${sol.slug}`,
      role: getContributionRole(sol, leader.id),
    }))
    .filter((entry) => Boolean(entry.role));

  const authoredOrReviewedStudies = getPublishedCaseStudies()
    .map((cs) => ({
      slug: cs.slug,
      title: cs.title,
      href: `/case-studies/${cs.slug}`,
      role: getContributionRole(cs, leader.id),
    }))
    .filter((entry) => Boolean(entry.role));

  const bioParagraphs = leader.longBio.split(/\n\n+/).filter(Boolean);
  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbs);
  const profilePageSchema = buildProfilePageSchema(leader);

  return (
    <>
      <SubpageLayout breadcrumbs={breadcrumbs} evidenceCount={leader.evidence?.length}>
        <Container>
          <header className="pv-growth-hero">
            <span className="pv-eyebrow">
              {`${leader.code} · ${leader.hub} · ${SITE.name} (Est. ${FOUNDED_YEAR})`}
            </span>
            <h1 className="pv-subpage-h1">{`${leader.name} — ${leader.role}`}</h1>
            <p className="pv-subpage-lead">{copy.answerSummary}</p>
            <AuthorByline
              authorId={leader.author}
              reviewerId={leader.reviewedBy}
              updatedAt={leader.updatedAt}
              currentLeaderId={leader.id}
            />
            <div className="pv-subpage-actions">
              <Link className="btn-primary" href="/contact">
                Start a project with our leads
              </Link>
              <Link className="btn-secondary" href="/about">
                Meet the full leadership team
              </Link>
              <Link className="btn-secondary" href="/case-studies">
                Browse client case studies
              </Link>
            </div>
          </header>

          <section className="pv-subpage-band" aria-labelledby="leader-bio-heading">
            <h2 id="leader-bio-heading" className="pv-subpage-h2">
              {copy.bioHeading}
            </h2>
            <div className="pv-blog-prose">
              {bioParagraphs.map((paragraph, idx) => (
                <p key={idx} className="pv-prose-p">
                  {paragraph}
                </p>
              ))}

              <figure className="pv-prose-figure">
                <img
                  src={`/diagrams/team-${leader.id}-focus.svg`}
                  alt={copy.diagramAlt}
                  width={1200}
                  height={675}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>{copy.diagramCaption}</figcaption>
              </figure>
            </div>
          </section>

          <section className="pv-subpage-band" aria-labelledby="leader-credentials-heading">
            <h2 id="leader-credentials-heading" className="pv-subpage-h2">
              {copy.credentialsHeading}
            </h2>
            <div className="pv-two-col-cards">
              <article className="pv-surface-box pv-stack-md">
                <span className="pv-work-bp-kicker">Verified role &amp; shipped responsibilities</span>
                <h3 className="pv-card-h pv-card-h--lg">{`${leader.specialty}.`}</h3>
                {leader.photo ? (
                  <img
                    src={leader.photo}
                    alt={`${leader.name}, ${leader.role} at ${SITE.name}`}
                    width={320}
                    height={320}
                    loading="lazy"
                    decoding="async"
                  />
                ) : null}
                <ul className="pv-check-list pv-list-md">
                  {leader.credentials.map((cred) => (
                    <li key={cred}>{cred}</li>
                  ))}
                </ul>
              </article>

              <article className="pv-surface-box pv-stack-md">
                <span className="pv-work-bp-kicker">Operating hub &amp; core focus</span>
                <h3 className="pv-card-h pv-card-h--lg">{`${leader.hub} (${SITE.name} since ${FOUNDED_YEAR}).`}</h3>
                <p className="pv-card-p">
                  {typeof leader.yearsExperience === 'number'
                    ? `${leader.name} brings ${leader.yearsExperience} years of industry experience and has helped guide ${SITE.name} deliveries across our regional hubs.`
                    : `${leader.name} works directly with client founders and ops leads at ${SITE.name} (founded in ${FOUNDED_YEAR}), reviewing scopes, staging builds, and published technical docs.`}
                </p>
                <ul className="pv-check-list pv-list-sm" aria-label={`${leader.name} technical focus`}>
                  {leader.stack.map((skill) => (
                    <li key={skill}>{`Core practice area: ${skill}.`}</li>
                  ))}
                </ul>
                {Array.isArray(leader.sameAs) && leader.sameAs.length > 0 ? (
                  <ul className="pv-growth-resource-list">
                    {leader.sameAs.map((profileUrl) => (
                      <li key={profileUrl}>
                        <a
                          href={profileUrl}
                          target="_blank"
                          rel="noopener"
                          className="pv-inline-link"
                        >
                          {`${leader.name} verified external profile.`}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            </div>
          </section>

          <section className="pv-subpage-band" aria-labelledby="leader-projects-heading">
            <h2 id="leader-projects-heading" className="pv-subpage-h2">
              {copy.projectsHeading}
            </h2>
            <p className="pv-card-p pv-mb-20">{copy.projectsIntro}</p>
            <div className="pv-three-col-cards">
              {copy.projects.map((proj) => (
                <article key={proj.title} className="pv-surface-box pv-stack-md pv-stack-between">
                  <div className="pv-stack-sm">
                    <span className="pv-work-bp-kicker">{proj.kicker}</span>
                    <h3 className="pv-card-h pv-card-h--lg">{proj.title}</h3>
                    <p className="pv-card-p pv-card-p--sm">{proj.summary}</p>
                  </div>
                  <Link href={proj.linkHref} className="pv-inline-link">
                    {proj.linkLabel}
                  </Link>
                </article>
              ))}
            </div>
            {Array.isArray(copy.visuals) && copy.visuals.length > 0 ? (
              <div
                className="pv-two-col-cards pv-mt-20"
                aria-label={`Shipped systems visual grid for ${leader.name}`}
              >
                {copy.visuals.map((shot) => (
                  <figure key={shot.src} className="pv-prose-figure">
                    <div className="pv-work-shot-wrap">
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        width={1200}
                        height={750}
                        loading="lazy"
                        decoding="async"
                        className="pv-work-shot-img"
                      />
                    </div>
                    <figcaption className="pv-cs-figcaption">{shot.caption}</figcaption>
                  </figure>
                ))}
              </div>
            ) : null}
          </section>

          <section className="pv-subpage-band" aria-labelledby="leader-publications-heading">
            <h2 id="leader-publications-heading" className="pv-subpage-h2">
              {`Guides, services & solutions by ${leader.name}`}
            </h2>
            <p className="pv-card-p pv-mb-20">
              {`Every technical page on ${SITE.name} names its human writer and reviewer. Below is the live list of guides, service scopes, workflow blueprints, and case studies written or checked by ${leader.name}.`}
            </p>

            <div className="pv-two-col-cards">
              {authoredOrReviewedPosts.length > 0 ? (
                <article className="pv-surface-box pv-stack-md">
                  <span className="pv-work-bp-kicker">
                    {`Engineering & buying guides (${authoredOrReviewedPosts.length})`}
                  </span>
                  <h3 className="pv-card-h">{`Articles written or reviewed by ${leader.name}.`}</h3>
                  <ul className="pv-growth-resource-list">
                    {authoredOrReviewedPosts.map((item) => (
                      <li key={item.slug}>
                        <Link href={item.href} className="pv-inline-link">
                          {item.title}
                        </Link>
                        {` (${item.role}).`}
                      </li>
                    ))}
                  </ul>
                </article>
              ) : null}

              <div className="pv-stack-lg">
                {authoredOrReviewedServices.length > 0 ? (
                  <article className="pv-surface-box pv-stack-md">
                    <span className="pv-work-bp-kicker">
                      {`Service lines (${authoredOrReviewedServices.length})`}
                    </span>
                    <h3 className="pv-card-h">{`Service scopes overseen by ${leader.name}.`}</h3>
                    <ul className="pv-growth-resource-list">
                      {authoredOrReviewedServices.map((item) => (
                        <li key={item.slug}>
                          <Link href={item.href} className="pv-inline-link">
                            {item.title}
                          </Link>
                          {` (${item.role}).`}
                        </li>
                      ))}
                    </ul>
                  </article>
                ) : null}

                {authoredOrReviewedSolutions.length > 0 ? (
                  <article className="pv-surface-box pv-stack-md">
                    <span className="pv-work-bp-kicker">
                      {`Workflow solutions (${authoredOrReviewedSolutions.length})`}
                    </span>
                    <h3 className="pv-card-h">{`Industry blueprints checked by ${leader.name}.`}</h3>
                    <ul className="pv-growth-resource-list">
                      {authoredOrReviewedSolutions.map((item) => (
                        <li key={item.slug}>
                          <Link href={item.href} className="pv-inline-link">
                            {item.title}
                          </Link>
                          {` (${item.role}).`}
                        </li>
                      ))}
                    </ul>
                  </article>
                ) : null}

                {authoredOrReviewedStudies.length > 0 ? (
                  <article className="pv-surface-box pv-stack-md">
                    <span className="pv-work-bp-kicker">
                      {`Verified case studies (${authoredOrReviewedStudies.length})`}
                    </span>
                    <h3 className="pv-card-h">{`Client proof audited by ${leader.name}.`}</h3>
                    <ul className="pv-growth-resource-list">
                      {authoredOrReviewedStudies.map((item) => (
                        <li key={item.slug}>
                          <Link href={item.href} className="pv-inline-link">
                            {item.title}
                          </Link>
                          {` (${item.role}).`}
                        </li>
                      ))}
                    </ul>
                  </article>
                ) : null}
              </div>
            </div>
          </section>

          {Array.isArray(leader.sources) && leader.sources.length > 0 ? (
            <section className="pv-subpage-band" aria-labelledby="leader-sources-heading">
              <h2 id="leader-sources-heading" className="pv-subpage-h2">
                Sources
              </h2>
              <ul className="pv-growth-resource-list">
                {leader.sources.map((src) => (
                  <li key={src.url}>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener"
                      className="pv-inline-link"
                    >
                      {src.label}
                    </a>
                    {src.claim ? ` — ${src.claim}` : '.'}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <aside
            className="pv-subpage-band pv-subpage-band--last"
            aria-labelledby="leader-peers-heading"
          >
            <div className="pv-surface-box pv-stack-lg">
              <span className="pv-work-bp-kicker">Direct senior leadership</span>
              <p id="leader-peers-heading" className="pv-subpage-h2 pv-m-0">
                Meet the other founders and leads at Projekts Vision.
              </p>
              <div className="pv-three-col-cards">
                {peers.map((peer) => (
                  <article key={peer.id} className="pv-surface-box pv-stack-xs">
                    <span className="pv-work-bp-kicker">{peer.hub}</span>
                    <h3 className="pv-card-h">
                      <Link href={`/about/team/${peer.id}`} className="pv-inline-link">
                        {`${peer.name} — ${peer.role}.`}
                      </Link>
                    </h3>
                    <p className="pv-card-p pv-card-p--sm">{peer.bio}</p>
                  </article>
                ))}
              </div>
              <div className="pv-subpage-actions">
                <Link className="btn-primary" href="/contact">
                  Request a written fixed quote
                </Link>
                <Link className="btn-secondary" href="/about">
                  Read our editorial &amp; review policy
                </Link>
              </div>
            </div>
          </aside>
        </Container>
      </SubpageLayout>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
      />
    </>
  );
}
