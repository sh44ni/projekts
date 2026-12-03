'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ClientMark } from '../work/WorkStaticPrimitives';
import { CLIENTS } from '../../content/clients';
import { BUYER_GOALS } from '../../content/packages';

const COMPACT_SERVICE_LABELS = {
  'web-application-development': 'Web application development',
  'custom-software-development': 'Custom software development',
  'search-engine-optimization': 'Local and small business SEO',
};

export default function CaseStudiesCatalog({
  projects = [],
  clients = CLIENTS,
}) {
  const [selectedSector, setSelectedSector] = useState('all');
  const [selectedGoal, setSelectedGoal] = useState('all');

  const sectors = Array.from(new Set(projects.map((p) => p.sector).filter(Boolean)));
  const activeGoals = BUYER_GOALS.filter((g) =>
    projects.some((p) => Array.isArray(p.goals) && p.goals.includes(g.id))
  );

  const visibleCount = projects.filter((p) => {
    const sectorOk = selectedSector === 'all' || p.sector === selectedSector;
    const goalOk =
      selectedGoal === 'all' || (Array.isArray(p.goals) && p.goals.includes(selectedGoal));
    return sectorOk && goalOk;
  }).length;

  const resetFilters = () => {
    setSelectedSector('all');
    setSelectedGoal('all');
  };

  return (
    <div className="pv-stack-2xl">
      <div className="pv-stack-lg">
        <div className="pv-row-wrap" role="group" aria-label="Filter projects by industry">
          <span className="pv-work-bp-kicker">Industry:</span>
          <button
            type="button"
            aria-pressed={selectedSector === 'all'}
            className={`pv-filter-pill${selectedSector === 'all' ? ' is-active' : ''}`}
            onClick={() => setSelectedSector('all')}
          >
            All industries
          </button>
          {sectors.map((sector) => (
            <button
              key={sector}
              type="button"
              aria-pressed={selectedSector === sector}
              className={`pv-filter-pill${selectedSector === sector ? ' is-active' : ''}`}
              onClick={() => setSelectedSector(sector)}
            >
              {sector}
            </button>
          ))}
        </div>

        {activeGoals.length > 0 ? (
          <div className="pv-row-wrap" role="group" aria-label="Filter projects by business goal">
            <span className="pv-work-bp-kicker">Business goal:</span>
            <button
              type="button"
              aria-pressed={selectedGoal === 'all'}
              className={`pv-filter-pill${selectedGoal === 'all' ? ' is-active' : ''}`}
              onClick={() => setSelectedGoal('all')}
            >
              All business goals
            </button>
            {activeGoals.map((goal) => (
              <button
                key={goal.id}
                type="button"
                aria-pressed={selectedGoal === goal.id}
                className={`pv-filter-pill${selectedGoal === goal.id ? ' is-active' : ''}`}
                onClick={() => setSelectedGoal(goal.id)}
              >
                {goal.title}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {visibleCount === 0 ? (
        <div className="pv-surface-box pv-banner-row pv-banner-row--gap12" role="status">
          <p className="pv-card-p">
            No compact client projects match both filters together.
          </p>
          <button
            type="button"
            className="btn-secondary"
            onClick={resetFilters}
          >
            Reset filters
          </button>
        </div>
      ) : null}

      <div className="pv-slim-project-grid" role="list">
        {projects.map((project) => {
          const isMatch =
            (selectedSector === 'all' || project.sector === selectedSector) &&
            (selectedGoal === 'all' ||
              (Array.isArray(project.goals) && project.goals.includes(selectedGoal)));

          const clientEntry = {
            client: project.client,
            clientLogoFile: project.clientLogoFile,
            location: project.locationLabel,
          };

          const primaryServiceLabel = COMPACT_SERVICE_LABELS[project.serviceParam];

          return (
            <article
              key={project.id}
              id={`portfolio-${project.id}`}
              className="pv-slim-project-card"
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
              {project.summary ? <p className="pv-prose-p">{project.summary}</p> : null}
              {project.stack?.length > 0 ? (
                <p className="pv-growth-status">
                  {`Delivered capabilities: ${project.stack.join(' · ')}.`}
                </p>
              ) : null}
              <p className="pv-growth-status">
                Capability summary only; verified metrics and standalone write-up await owner confirmation.
              </p>

              <div className="pv-slim-project-foot">
                {project.domain ? (
                  <a
                    href={`https://${project.domain}`}
                    target="_blank"
                    rel="noopener"
                    className="pv-slim-project-domain"
                    aria-label={`Visit live site ${project.domain} for ${project.client}`}
                  >
                    <span>{project.domain}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span className="pv-slim-project-loc-only">
                    {`${project.locationLabel} · Live system`}
                  </span>
                )}

                {project.published && project.slug ? (
                  <Link className="pv-work-bp-link" href={`/case-studies/${project.slug}`}>
                    <span>{`Read the ${project.client} case study`}</span>
                  </Link>
                ) : primaryServiceLabel ? (
                  <Link className="pv-work-bp-link" href={`/services/${project.serviceParam}`}>
                    <span>{`Explore ${primaryServiceLabel.toLowerCase()}`}</span>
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
