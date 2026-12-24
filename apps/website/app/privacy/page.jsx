import Link from 'next/link';
import Container from '../../../../components/shared/Container';
import SubpageLayout from '../../../../components/shared/SubpageLayout';
import { PRIVACY_SECTIONS } from '../../../../content/legal';
import { SITE } from '../../../../content/site';
import { buildMetadata } from '../../../../lib/seo';

const PRIVACY_DESCRIPTION =
  'How Projekts Vision handles project inquiries, first-party measurement, SMS consent, and AI assistant messages across our public website and tools.';

export const metadata = buildMetadata({
  title: 'Privacy notice',
  description: PRIVACY_DESCRIPTION,
  path: '/privacy',
  published: true,
});

export default function Page() {
  return (
    <SubpageLayout
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Privacy notice', href: '/privacy' },
      ]}
    >
      <Container>
        <header className="pv-growth-hero">
          <span className="pv-eyebrow">Website information · Updated 20 December 2026</span>
          <h1 className="pv-subpage-h1">Privacy notice</h1>
          <p className="pv-subpage-lead">
            How the public website handles project inquiries, first-party measurement and AI
            assistant messages.
          </p>
        </header>
        <div className="pv-blog-article-layout">
          <article className="pv-blog-prose">
            {PRIVACY_SECTIONS.map((section) => (
              <section key={section.id} id={section.id} className="pv-subpage-band">
                <h2 className="pv-prose-h2">{section.title}</h2>
                {section.paragraphs.map((text) => (
                  <p className="pv-prose-p" key={text}>
                    {text}
                  </p>
                ))}
              </section>
            ))}
            <section className="pv-subpage-band">
              <h2 className="pv-prose-h2">Browser extension privacy</h2>
              <p className="pv-prose-p">
                Our local-first Chrome extension P-Snap keeps captures, annotations, and exports
                inside your browser storage with zero cloud uploads. Read the{' '}
                <Link className="pv-inline-link" href="/products/p-snap/privacy">
                  P-Snap Privacy Policy
                </Link>{' '}
                for exact extension permission details.
              </p>
            </section>
            <section className="pv-subpage-band">
              <h2 className="pv-prose-h2">Contact</h2>
              <p className="pv-prose-p">
                Contact Projekts Vision at{' '}
                <a className="pv-inline-link" href={`mailto:${SITE.email}`}>
                  {SITE.email}
                </a>
                , text{' '}
                <a
                  className="pv-inline-link"
                  href={`sms:${SITE.phoneE164}`}
                  data-placement="policy_phone"
                >
                  {SITE.phone}
                </a>
                , or use our{' '}
                <Link className="pv-inline-link" href="/contact">
                  contact page
                </Link>
                . Read the{' '}
                <Link className="pv-inline-link" href="/terms">
                  website terms
                </Link>
                .
              </p>
            </section>
          </article>
          <nav className="pv-blog-toc" aria-label="Policy contents">
            <ol>
              {PRIVACY_SECTIONS.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title}</a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </Container>
    </SubpageLayout>
  );
}
