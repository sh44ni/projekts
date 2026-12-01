'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ClientMark } from '../work/WorkStaticPrimitives';

export default function CaseStudiesCatalog({ projects = [], services = [], clients = [] }) {
  const [selectedSector, setSelectedSector] = useState('all');
  const [selectedService, setSelectedService] = useState('all');

  const sectors = Array.from(new Set(projects.map((p) => p.sector).filter(Boolean)));
  const activeServices = services.filter((svc) =>
    projects.some((p) => p.serviceParam === svc.slug)
  );

  const visibleCount = projects.filter((p) => {
    const sectorOk = selectedSector === 'all' || p.sector === selectedSector;
    const serviceOk = selectedService === 'all' || p.serviceParam === selectedService;
    return sectorOk && serviceOk;
  }).length;

  return (
    <div style={{ display: 'grid', gap: '20px' }}>
      <div style={{ display: 'grid', gap: '12px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }} aria-label="Filter by industry">
          <span className="pv-work-bp-kicker" style={{ marginRight: '6px' }}>Industry:</span>
          <button
            type="button"
            className={`pv-filter-pill${selectedSector === 'all' ? ' is-active' : ''}`}
            onClick={() => setSelectedSector('all')}
          >
            All industries
          </button>
          {sectors.map((sector) => (
            <button
              key={sector}
              type="button"
              className={`pv-filter-pill${selectedSector === sector ? ' is-active' : ''}`}
              onClick={() => setSelectedSector(sector)}
            >
              {sector}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }} aria-label="Filter by capability">
          <span className="pv-work-bp-kicker" style={{ marginRight: '6px' }}>Primary build:</span>
          <button
            type="button"
            className={`pv-filter-pill${selectedService === 'all' ? ' is-active' : ''}`}
            onClick={() => setSelectedService('all')}
          >
            All capabilities
          </button>
          {activeServices.map((svc) => (
            <button
              key={svc.slug}
              type="button"
              className={`pv-filter-pill${selectedService === svc.slug ? ' is-active' : ''}`}
              onClick={() => setSelectedService(svc.slug)}
            >
              {svc.title}
            </button>
          ))}
        </div>
      </div>

      {visibleCount === 0 ? (
        <div className="pv-surface-box" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <p style={{ margin: 0, color: 'var(--muted)' }}>
            No production platforms match both filters together.
          </p>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setSelectedSector('all');
              setSelectedService('all');
            }}
          >
            Reset filters
          </button>
        </div>
      ) : null}

      <div className="pv-slim-project-grid" role="list">
        {projects.map((project) => {
          const isMatch =
            (selectedSector === 'all' || project.sector === selectedSector) &&
            (selectedService === 'all' || project.serviceParam === selectedService);

          const clientEntry = {
            client: project.client,
            clientLogoFile: project.clientLogoFile,
            location: project.locationLabel,
          };

          return (
            <article
              key={project.id}
              id={`portfolio-${project.id}`} className="pv-slim-project-card"
              role="listitem"
              hidden={!isMatch}
            >
              <div className="pv-slim-project-head">
                {project.clientLogoFile ? (
                  <ClientMark entry={clientEntry} clients={clients} showLocation />
                ) : (
                  <span className="pv-work-client">
                    <span className="pv-frosted-monogram" aria-hidden="true">
                      {project.monogram}
                    </span>
                    <span className="pv-work-client-name">{project.client}</span>
                    {project.locationLabel ? (
                      <>
                        <span className="pv-work-client-sep" aria-hidden="true">·</span>
                        <span className="pv-work-client-loc">{project.locationLabel}</span>
                      </>
                    ) : null}
                  </span>
                )}
                {project.sector ? (
                  <span className="pv-slim-project-sector">{project.sector}</span>
                ) : null}
              </div>

              <h3 className="pv-slim-project-title">{project.headline}</h3>
              {project.summary && <p style={{fontSize:"1rem",lineHeight:1.75}}>{project.summary}</p>}
              {project.stack?.length > 0 && <p className="pv-growth-status">Delivered stack: {project.stack.join(" · ")}</p>}

              {Array.isArray(project.externalTags) && project.externalTags.length > 0 ? (
                <ul className="pv-slim-project-tags" aria-label={`${project.client} deliverables`}>
                  {project.externalTags.slice(0, 3).map((tag) => (
                    <li key={tag} className="pv-work-tag">
                      {tag}
                    </li>
                  ))}
                </ul>
              ) : null}

              <div className="pv-slim-project-foot">
                {project.domain ? (
                  <a
                    href={`https://${project.domain}`}
                    target="_blank"
                    rel="noopener"
                    className="pv-slim-project-domain"
                  >
                    <span>{project.domain}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span className="pv-slim-project-loc-only">{project.locationLabel} · Live system</span>
                )}

                {project.published && project.slug ? (
                  <Link className="pv-work-bp-link" href={`/case-studies/${project.slug}`}>
                    <span>Read snapshot →</span>
                  </Link>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
