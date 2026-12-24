import Link from 'next/link';
import Container from '../../../components/shared/Container';
import SubpageHeader from '../../../components/shared/SubpageHeader';
import SubpageFooter from '../../../components/shared/SubpageFooter';

export const metadata = {
  title: 'Page Not Found | Projekts Vision',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <SubpageHeader />
      <main id="main" className="pv-section pv-section--spacious">
        <Container>
          <h1>Page not found</h1>
          <p className="pv-lead">
            The page you requested does not exist or may have moved. Use one of the links below to
            continue.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '24px' }}>
            <Link href="/" className="btn-primary">
              Back to home
            </Link>
            <Link href="/services" className="btn-secondary">
              Browse services
            </Link>
            <Link href="/contact" className="btn-secondary">
              Contact us
            </Link>
          </div>
        </Container>
      </main>
      <SubpageFooter />
    </>
  );
}
