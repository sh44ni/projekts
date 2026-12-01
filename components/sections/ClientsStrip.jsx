import Link from 'next/link';
import Container from '../shared/Container';
import { CLIENTS, CLIENT_DISPLAY_SPECS } from '../../content/clients';

function ClientLogoItem({ client }) {
  const isKnown = Boolean(client.file && CLIENT_DISPLAY_SPECS[client.file]);
  const styleVars = isKnown
    ? undefined
    : {
        '--logo-w': `${client.width || 120}px`,
        '--logo-h': `${client.height || 28}px`,
        '--logo-rest-filter': client.restFilter || 'brightness(0) invert(1)',
        '--logo-hover-filter': client.hoverFilter || client.restFilter || 'brightness(0) invert(1)',
      };

  const imgEl = (
    <img
      src={client.src}
      alt={client.alt || `${client.name} logo`}
      width={client.width || 120}
      height={client.height || 28}
      loading="lazy"
      decoding="async"
      fetchPriority="low"
      className="pv-client-logo"
    />
  );

  if (client.caseStudySlug) {
    return (
      <Link
        href={`/case-studies/${client.caseStudySlug}`}
        prefetch={false}
        className="pv-client-item pv-client-item--link"
        data-client={isKnown ? client.file : undefined}
        style={styleVars}
        aria-label={`${client.name} case study`}
      >
        {imgEl}
      </Link>
    );
  }

  return (
    <span
      className="pv-client-item"
      data-client={isKnown ? client.file : undefined}
      style={styleVars}
    >
      {imgEl}
    </span>
  );
}

export default function ClientsStrip({ clients }) {
  const resolvedClients =
    Array.isArray(clients) && clients.length > 0 ? clients : CLIENTS;

  return (
    <section
      id="clients"
      aria-label="Clients we have built for"
      className="pv-clients-section pv-clients-strip"
    >
      <Container>
        <div className="pv-clients-inner">
          <p className="pv-clients-label">
            Trusted by teams in the US, Oman &amp; Pakistan
          </p>
          <div className="pv-clients-grid">
            {resolvedClients.map(client => (
              <ClientLogoItem key={client.id || client.file} client={client} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
