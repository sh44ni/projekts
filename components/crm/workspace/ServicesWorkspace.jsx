"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";
import { Badge, DateText, Loading, PageHead } from "./shared";
import styles from "./ServicesWorkspace.module.css";

const checkNames = {
  website: "Sign-in page",
  api: "Telal application",
  pdf: "PDF generation",
  database: "Neon database",
  storage: "File storage",
};
const statuses = {
  working: { label: "Working", tone: "green" },
  down: { label: "Down", tone: "red" },
  setup: { label: "Needs setup", tone: "blue" },
};

function CheckBadge({ status }) {
  const appearance = statuses[status];
  return <Badge tone={appearance.tone}>{appearance.label}</Badge>;
}

function overall(report) {
  if (report.state === "stale") return "Waiting for a fresh check";
  const down = report.checks.filter((check) => check.status === "down").length;
  if (down) return down === 1 ? "One check is down" : down + " checks are down";
  if (report.checks.some((check) => check.status === "setup")) return "Some checks need setup";
  return "All checks are working";
}

export default function ServicesWorkspace() {
  const [report, setReport] = useState(null);
  const [error, setError] = useState("");
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    let activeRequest;
    const load = async () => {
      if (activeRequest) return;
      const controller = new AbortController();
      activeRequest = controller;
      try {
        const response = await fetch("/api/crm/telal-pulse", {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("Could not refresh the Telal status.");
        const next = await response.json();
        if (!controller.signal.aborted) {
          setReport(next);
          setError("");
        }
      } catch {
        if (!controller.signal.aborted) setError("Could not refresh the Telal status.");
      } finally {
        activeRequest = undefined;
      }
    };
    void load();
    const timer = setInterval(load, 60_000);
    return () => {
      clearInterval(timer);
      activeRequest?.abort();
    };
  }, [revision]);

  const hasChecks = Boolean(report?.checks?.length);
  const showLatest = report?.state === "current" && !error;
  const hasIssues = report?.checks?.some((check) => check.status === "down");
  return (
    <>
      <PageHead title="Services">
        <button type="button" className="cw-button" onClick={() => setRevision((value) => value + 1)}>
          Refresh status
        </button>
      </PageHead>
      <section className={"cw-studio-glass " + styles.panel} aria-labelledby="telal-pulse-title">
        <header className={styles.heading}>
          <div>
            <h2 id="telal-pulse-title"><Icon name="services" /> Telal Pulse</h2>
            {report?.appHost && <p className="cw-muted">{report.appHost}</p>}
          </div>
          {hasChecks && (
            <div className={styles.overview} role="status">
              <Badge tone={showLatest ? (hasIssues ? "red" : report.checks.some((c) => c.status === "setup") ? "blue" : "green") : "blue"}>
                {error ? "Refresh unavailable" : overall(report)}
              </Badge>
              <span className="cw-muted">Last checked <DateText value={report.checkedAt} time /></span>
            </div>
          )}
        </header>
        {!report && !error && <Loading />}
        {error && <p role="status" className={styles.notice}>{error}{hasChecks ? " Showing the last report." : ""}</p>}
        {report?.state === "waiting" && <p className={styles.notice}>Waiting for the monitor’s first check.</p>}
        {report?.state === "unavailable" && <p className={styles.notice}>The monitor’s report could not be read.</p>}
        {report?.state === "stale" && (
          <p className={styles.notice}>The monitor has missed recent checks. These are the last known results.</p>
        )}
        {hasChecks && <ul className={styles.checks}>
          {report.checks.map((check) => (
            <li key={check.id} className={styles.check}>
              <div>
                <h3>{checkNames[check.id]}</h3>
                <p>{check.message}</p>
                {check.status === "down" && check.downSince && (
                  <p className="cw-muted">Down since <DateText value={check.downSince} time /></p>
                )}
              </div>
              <div className={styles.status}><CheckBadge status={check.status} /></div>
            </li>
          ))}
        </ul>}
      </section>
      {hasChecks && (
        <section className={"cw-studio-glass " + styles.panel} aria-labelledby="telal-pulse-activity">
          <h2 id="telal-pulse-activity">Recent incidents and recoveries</h2>
          {report.events.length ? (
            <ol className={styles.checks}>
              {report.events.map((event) => (
                <li className={styles.check} key={event.id + "-" + event.at + "-" + event.status}>
                  <div>
                    <h3>{checkNames[event.id]} {event.status === "down" ? "went down" : "is back"}</h3>
                    <p>{event.message}</p>
                  </div>
                  <p className={"cw-muted " + styles.eventTime}><DateText value={event.at} time /></p>
                </li>
              ))}
            </ol>
          ) : <p className="cw-muted">No incidents recorded.</p>}
        </section>
      )}
    </>
  );
}
