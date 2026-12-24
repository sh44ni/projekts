import Link from 'next/link';
import Container from '../../../../components/shared/Container';
import SubpageLayout from '../../../../components/shared/SubpageLayout';
import { TERMS_SECTIONS } from '../../../../content/legal';
import { SITE } from '../../../../content/site';
import { buildMetadata } from '../../../../lib/seo';

const TERMS_DESCRIPTION =
  'Terms explaining how to read Projekts Vision services, project examples, cost calculators, written quotes, SMS rules, and client software ownership.';

export const metadata = buildMetadata({
  title: 'Website terms',
  description: TERMS_DESCRIPTION,
  path: '/terms',
  published: true,
});

export default function Page() {
  return (
    <SubpageLayout
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Website terms', href: '/terms' },
      ]}
    >
      <Container>
        <header className="pv-growth-hero">
          <span className="pv-eyebrow">Website information · Updated 20 December 2026</span>
          <h1 className="pv-subpage-h1">Website terms</h1>
          <p className="pv-subpage-lead">
            How to interpret website information, project examples, calculators and the process for
            agreeing paid work.
          </p>
        </header>
        <div className="pv-blog-article-layout">
          <article className="pv-blog-prose">
            {TERMS_SECTIONS.map((section) => (
              <section key={section.id} id={section.id} className="pv-subpage-band">
                <h2 className="pv-prose-h2">{section.title}</h2>
                {section.paragraphs.map((text) => (
                  <p className="pv-prose-p" key={text}>
                    {text}
                  </p>
                ))}
                {section.id === 'sms' && (
                  <p className="pv-prose-p">
                    Read our{' '}
                    <Link className="pv-inline-link" href="/privacy#sms">
                      Privacy Policy
                    </Link>{' '}
                    for details about SMS consent and personal information.
                  </p>
                )}
              </section>
            ))}
            <section className="pv-subpage-band">
              <h2 className="pv-prose-h2">Browser extension terms and privacy</h2>
              <p className="pv-prose-p">
                P-Snap runs locally in Chrome without accounts or remote tracking. Review the{' '}
                <Link className="pv-inline-link" href="/products/p-snap/privacy">
                  P-Snap Privacy Policy
                </Link>{' '}
                before installing or deploying the extension for your team.
              </p>
            </section>
            <section className="pv-subpage-band">
              <h2 className="pv-prose-h2">Contact</h2>
              <p className="pv-prose-p">
                Contact Projekts Vision at{' '}
                <a className="pv-inline-link" href={`mailto:${SITE.email}`}>
                  {SITE.email}
                </a>
                , call{' '}
                <a
                  className="pv-inline-link"
                  href={`tel:${SITE.phoneE164}`}
                  data-placement="policy_phone"
                >
                  {SITE.phone}
                </a>
                , or use our{' '}
                <Link className="pv-inline-link" href="/contact">
                  contact page
                </Link>
                . Read the{' '}
                <Link className="pv-inline-link" href="/privacy">
                  privacy notice
                </Link>
                .
              </p>
            </section>
          </article>
          <nav className="pv-blog-toc" aria-label="Policy contents">
            <ol>
              {TERMS_SECTIONS.map((s) => (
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
