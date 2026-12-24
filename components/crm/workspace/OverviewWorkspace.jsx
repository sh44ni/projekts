"use client";
import { useId, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { PIPELINE_GROUPS, STAGES } from "../../../lib/crm/definitions";
import Icon from "./Icon";
import { LeadRecordDialog, NewLead, serviceName } from "./LeadsBoard";
import { ErrorBox, Loading, Money, useData, useWorkspace } from "./shared";

const previewLimit = 2;
const openGroups = PIPELINE_GROUPS.filter((group) => group.id !== "lost");
const lostGroup = PIPELINE_GROUPS.find((group) => group.id === "lost");
const number = new Intl.NumberFormat("en");
const sources = {
  contact_form: "Website form",
  probo_chat_card: "Probo",
  probo_chat_inline: "Probo",
  manual: "Manual",
};

function TrafficTrend({ range, trend, timezone }) {
  const gradient = useId();
  const dates = new Intl.DateTimeFormat("en", {
    timeZone: timezone,
    month: "short",
    day: "numeric",
  });
  const first = dates.format(new Date(range.from)),
    last = dates.format(new Date(range.to)),
    peak = Math.max(1, ...trend);
  const line = trend.map((value, i) => {
    const x = 2 + 516 * i / Math.max(1, trend.length - 1);
    const y = 52 - 44 * value / peak;
    return `${i ? "L" : "M"}${x} ${y}`;
  }).join(" ");
  return (
    <figure className="cw-studio-trend">
      <svg viewBox="0 0 520 56" preserveAspectRatio="none" role="img" aria-label={`Daily unique visitors, ${first} to ${last}. Peak ${number.format(peak)}.`}>
        <defs>
          <linearGradient id={gradient} x2="0" y2="1">
            <stop stopColor="#b9a6ff" stopOpacity=".32" />
            <stop offset="1" stopColor="#b9a6ff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path className="cw-studio-gridline" d="M2 12H518M2 32H518M2 52H518" />
        <path d={`${line} L518 54 L2 54 Z`} fill={`url(#${gradient})`} />
        <path className="cw-studio-trend-line" d={line} />
      </svg>
      <figcaption><span>{first}</span><span>{last}</span></figcaption>
    </figure>
  );
}

function WebsiteSnapshot() {
  const { meta, refresh } = useWorkspace();
  const [preset, setPreset] = useState("7d");
  const state = useData("analytics-snapshot", { preset });
  const data = state.data?.range.preset === preset ? state.data : null;
  const sessions = data?.channels.reduce((total, channel) => total + channel.sessions, 0);
  const metrics = data ? [
    { label: "Unique visitors", value: data.visitors, detail: data.excludedSessions ? `${number.format(data.excludedSessions)} test sessions excluded` : null },
    { label: "Captured leads", value: data.formLeads + data.proboLeads, detail: `${number.format(data.formLeads)} form · ${number.format(data.proboLeads)} Probo` },
    { label: "Probo chats", value: data.proboChats },
  ] : [];

  return (
    <div className="cw-studio-analytics" aria-busy={state.loading}>
      <section className="cw-studio-glass cw-studio-traffic" aria-labelledby="studio-website-analytics">
        <header className="cw-studio-panel-head">
          <h2 id="studio-website-analytics">Website analytics</h2>
          <select aria-label="Website analytics period" value={preset} onChange={(e) => setPreset(e.target.value)}>
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
          </select>
        </header>
        <ErrorBox error={state.error} />
        {state.error && <button type="button" onClick={refresh}>Retry analytics</button>}
        {!data && !state.error && <Loading />}
        {data && (
          <>
            <dl className="cw-studio-kpis">
              {metrics.map(({ label, value, detail }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{number.format(value)} {detail && <small>{detail}</small>}</dd>
                </div>
              ))}
            </dl>
            {data.visitors > 0 ? (
              <TrafficTrend range={data.range} trend={data.trend} timezone={meta?.timezone || "Asia/Karachi"} />
            ) : (
              <p className="cw-studio-empty">No website visits recorded in this period.</p>
            )}
          </>
        )}
      </section>

      <section className="cw-studio-glass cw-studio-sources" aria-labelledby="studio-traffic-sources">
        <header className="cw-studio-panel-head">
          <h2 id="studio-traffic-sources">Traffic sources</h2>
          <span>Share of sessions</span>
        </header>
        {sessions > 0 ? (
          <ul className="cw-studio-channels">
            {data.channels.map(({ name, sessions: channelSessions }) => {
              const share = channelSessions * 100 / sessions;
              return (
                <li key={name}>
                  <span>{name === "Direct" ? "Direct / unknown" : name}</span><strong>{share < 1 ? "<1" : Math.round(share)}%</strong>
                  <span className="cw-studio-track" aria-hidden="true"><span style={{ width: `${share}%` }} /></span>
                </li>
              );
            })}
          </ul>
        ) : data && <p className="cw-studio-empty">No traffic sources in this period.</p>}
        <Link prefetch={false} href={`/crm/reports?view=website&preset=${preset}`} className="cw-studio-link">
          Full analytics <Icon name="arrow" />
        </Link>
      </section>
    </div>
  );
}

function LeadCard({ lead, showStage, onOpen }) {
  const identity = lead.client_name || lead.company || lead.name || lead.email || `Lead ${lead.id}`;
  const stage = STAGES.find((item) => item.id === lead.status)?.label;
  return (
    <button type="button" className="cw-studio-lead" onClick={() => onOpen(lead.id)}>
      <strong>{identity}</strong>
      <small>{serviceName(lead.service_slug)}</small>
      {lead.status === "lost" ? (
        <small className="cw-studio-lost-reason">{lead.lost_reason || "No reason recorded"}</small>
      ) : (
        <span className="cw-studio-lead-meta">
          {lead.currency && lead.amount_minor != null ? (
            <Money value={lead.amount_minor} currency={lead.currency} />
          ) : <span>{lead.estimated_value != null && !lead.currency ? "Currency unconfirmed" : "Estimate pending"}</span>}
          <span>{showStage ? stage : (lead.owner || sources[lead.source] || "Unassigned")}</span>
        </span>
      )}
    </button>
  );
}

function PipelineLane({ group, columns, onOpen }) {
  const matching = columns.filter((column) => group.stages.includes(column.id));
  const count = matching.reduce((total, column) => total + column.count, 0);
  const cards = [
    ...matching.flatMap((column) => column.items.slice(0, 1)),
    ...matching.flatMap((column) => column.items.slice(1)),
  ].slice(0, previewLimit);
  const href = `/crm/leads?stageGroup=${group.id}`;
  return (
    <section className="cw-studio-glass cw-studio-lane" data-group={group.id} aria-label={group.label}>
      <header>
        <h3><Link href={href} prefetch={false}>{group.label}</Link></h3>
        <span className="cw-studio-count">{number.format(count)}</span>
      </header>
      <div className="cw-studio-records">
        {cards.map((lead) => <LeadCard key={lead.id} lead={lead} showStage={matching.length > 1} onOpen={onOpen} />)}
        {!cards.length && <p className="cw-studio-empty">{group.id === "lost" ? "No lost leads." : "No leads in this stage."}</p>}
      </div>
      {count > cards.length && (
        <Link prefetch={false} href={href} className="cw-studio-link" aria-label={`All ${number.format(count)} ${group.label} records`}>
          View all {number.format(count)} <Icon name="arrow" />
        </Link>
      )}
    </section>
  );
}

export default function OverviewWorkspace() {
  const router = useRouter(), params = useSearchParams();
  const { actor, refresh } = useWorkspace();
  const { data, error, loading } = useData("board", { limit: previewLimit });
  const [newLead, setNewLead] = useState(false);
  const leadId = params.get("lead");
  const showLost = params.get("pipeline") === "lost";
  const columns = data?.columns || [];
  const closed = (stage) => columns.find((column) => column.id === stage)?.count || 0;
  const openCount = columns.reduce((total, column) => (
    ["lost", "won"].includes(column.id) ? total : total + column.count
  ), 0);
  const wonCount = closed("won");
  const navigate = (key, value, replace = false) => {
    const query = new URLSearchParams(params);
    if (value) query.set(key, value);
    else query.delete(key);
    const url = query.size ? `/crm/overview?${query}` : "/crm/overview";
    if (replace) router.replace(url, { scroll: false });
    else router.push(url, { scroll: false });
  };

  return (
    <div className="cw-studio">
      <header className="cw-studio-hero">
        <h1>Studio overview</h1>
        {data && (
          <p>
            <strong>{number.format(openCount)}</strong> {openCount === 1 ? "open lead" : "open leads"}
            <span aria-hidden="true">·</span>
            <strong>{number.format(wonCount)}</strong> {wonCount === 1 ? "active job" : "active jobs"}
          </p>
        )}
      </header>
      {actor.role === "admin" && <WebsiteSnapshot />}
      <section className="cw-studio-pipeline" aria-labelledby="studio-lead-pipeline" aria-busy={loading}>
        <header className="cw-studio-pipeline-head">
          <h2 id="studio-lead-pipeline">Lead pipeline</h2>
          <div className="cw-actions">
            <button type="button" aria-pressed={showLost} disabled={!data} onClick={() => navigate("pipeline", showLost ? null : "lost")}>
              Lost {data && <span>{number.format(closed("lost"))}</span>}
            </button>
            <button type="button" className="cw-primary" disabled={actor.legacy} onClick={() => setNewLead(true)}>
              <Icon name="plus" /> Add lead
            </button>
          </div>
        </header>
        <ErrorBox error={error} />
        {error && <button type="button" onClick={refresh}>Retry pipeline</button>}
        {loading && !data && <Loading />}
        {data && (
          <div className={showLost ? "cw-studio-lost" : "cw-studio-lanes"}>
            {(showLost ? [lostGroup] : openGroups).map((group) => (
              <PipelineLane key={group.id} group={group} columns={columns} onOpen={(id) => navigate("lead", id)} />
            ))}
          </div>
        )}
      </section>
      {newLead && <NewLead onClose={() => setNewLead(false)} onCreated={(id) => navigate("lead", id)} />}
      {leadId && <LeadRecordDialog key={leadId} leadId={leadId} columns={columns} onClose={() => navigate("lead", null, true)} />}
    </div>
  );
}
