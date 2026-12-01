import Link from 'next/link';
import Section from '../shared/Section';
import ServicesInteractive from './ServicesInteractive';
import { SERVICES_SUMMARY as SERVICES } from '../../content/services-summary';

export default function ServicesSection({ services = SERVICES }) {
  const safeServices = (Array.isArray(services) && services.length > 0 ? services : SERVICES).map(
    ({ slug, title, shortLine, tags, preview }) => ({
      slug,
      title,
      shortLine,
      tags,
      preview,
    })
  );

  return (
    <Section
      id="services"
      rhythm="spacious"
      heading="Eight core software, design, AI & search capabilities"
      intro="You get one senior team across product design, full-stack code, guarded AI, and paid or organic demand. Select any row to preview how we build."
      headerAside={
        <Link href="/services" prefetch={false} className="pv-section-link">
          <span>Compare all 10 services</span>
          <span aria-hidden="true">→</span>
        </Link>
      }
    >
      <ServicesInteractive services={safeServices} showTags={false} />
    </Section>
  );
}
