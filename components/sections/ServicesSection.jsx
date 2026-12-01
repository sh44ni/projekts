import './ServicesSection.css';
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
      heading="One team across software development, product design, AI & growth."
      intro="Design, software, AI systems and demand generation — hover or select any capability to inspect the live deliverable."
    >
      <ServicesInteractive services={safeServices} />
    </Section>
  );
}
