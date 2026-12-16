"use client";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  useWorkspace,
  useData,
  PageHead,
  Tabs,
  Money,
  ErrorBox,
  Loading,
  Empty,
} from "./shared";
import { canAccess, PIPELINE_GROUPS } from "../../../lib/crm/definitions";
const Analytics = dynamic(() => import("../AnalyticsView"), {
  loading: () => <Loading />,
});
function Marketing({ initialPreset }) {
  const { refreshKey, meta } = useWorkspace(),
    router = useRouter(),
    [preset, setPreset] = useState(initialPreset),
    [compare, setCompare] = useState("prev_period"),
    [bucket, setBucket] = useState("auto"),
    [from, setFrom] = useState(""),
    [to, setTo] = useState(""),
    [retry, setRetry] = useState(0),
    [state, setState] = useState({ loading: true, data: null, error: "" });
  useEffect(() => {
    if (preset === "custom" && (!from || !to)) return;
    const controller = new AbortController(),
      query = new URLSearchParams({ preset, compare, bucket });
    if (preset === "custom") {
      query.set("from", from);
      query.set("to", to);
    }
    const parts = Object.fromEntries(
      new Intl.DateTimeFormat("en-CA", {
        timeZone: meta?.timezone || "Asia/Karachi",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23",
      })
        .formatToParts(new Date())
        .map((x) => [x.type, x.value]),
    );
    const offset = Math.round(
      (Date.parse(
        `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}:${parts.second}Z`,
      ) -
        Date.now()) /
        60000,
    );
    query.set("tzOffsetMin", String(offset));
    setState((old) => ({ ...old, loading: true, error: "" }));
    fetch(`/api/crm/overview?${query}`, {
      cache: "no-store",
      signal: controller.signal,
    })
      .then(async (r) => {
        const b = await r.json();
        if (!r.ok) throw Error(b.error);
        return b;
      })
      .then((data) => setState({ data, loading: false, error: "" }))
      .catch((e) => {
        if (e.name !== "AbortError")
          setState({ data: null, loading: false, error: e.message });
      });
    return () => controller.abort();
  }, [preset, compare, bucket, from, to, refreshKey, retry, meta?.timezone]);
  return (
    <>
      <div className="cw-toolbar">
        <select
          aria-label="Report date range"
          value={preset}
          onChange={(e) => setPreset(e.target.value)}
        >
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="90d">Last 90 days</option>
          <option value="custom">Custom range</option>
        </select>
        {preset === "custom" && (
          <>
            <input
              type="date"
              aria-label="Report start"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
            />
            <input
              type="date"
              aria-label="Report end"
              value={to}
              onChange={(e) => setTo(e.target.value)}
            />
          </>
        )}
        <select
          aria-label="Comparison"
          value={compare}
          onChange={(e) => setCompare(e.target.value)}
        >
          <option value="prev_period">Previous period</option>
          <option value="prev_year">Previous year</option>
        </select>
        <select
          aria-label="Chart bucket"
          value={bucket}
          onChange={(e) => setBucket(e.target.value)}
        >
          {["auto", "hour", "day", "week", "month"].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
        <span className="cw-muted">{meta?.timezone}</span>
      </div>
      <div className="cw-report-analytics">
        <Analytics
          overview={state.data}
          loading={state.loading}
          error={state.error}
          onRefresh={() => setRetry((x) => x + 1)}
          onOpenChatsFilter={() => router.push("/crm/inbox")}
          onOpenLeadsFilter={() => router.push("/crm/leads")}
          hideLegacyMoney
        />
      </div>
    </>
  );
}
export default function ReportsWorkspace() {
  const { actor } = useWorkspace(),
    params = useSearchParams(),
    router = useRouter(),
    website = actor.role === "admin" && params.get("view") === "website",
    initialPreset = params.get("preset") === "7d" ? "7d" : "30d",
    state = useData("summary");
  return (
    <>
      <PageHead
        title="Reports"
        description="Pipeline, billing and website attribution"
      />
      <Tabs
        values={[
          "Sales & billing",
          ...(actor.role === "admin" ? ["Website analytics"] : []),
        ]}
        value={website ? "Website analytics" : "Sales & billing"}
        onChange={(tab) => {
          const query = new URLSearchParams(params);
          if (tab === "Website analytics") query.set("view", "website");
          else query.delete("view");
          router.replace(query.size ? `/crm/reports?${query}` : "/crm/reports", { scroll: false });
        }}
      />
      {website ? (
        <Marketing key={initialPreset} initialPreset={initialPreset} />
      ) : (
        <>
          <ErrorBox error={state.error} />
          {state.loading && !state.data ? (
            <Loading />
          ) : (
            state.data && (
              <>
                {!!state.data.offerActivity?.length && <section className="cw-section">
                  <h2>Organic inquiries · last 90 days</h2>
                  <p>Tracked search sessions by offer. A buyer can request a quote directly from a guide or case study.</p>
                  {state.data.offerActivity.map(row=><div key={row.offer} className="cw-notice">
                    <strong>{row.label}</strong>
                    <div>{row.views} viewed · {row.actions} quote actions · {row.forms} form starts · {row.handoffs} advisor starts · {row.failures} errors in {row.affected} sessions</div>
                  </div>)}
                  <h3>Saved inquiries by offer and landing page</h3>
                  <p>Includes exact session and submission evidence. First qualifications survive later losses.</p>
                  {!state.data.organic.length && <p>No matching inquiries recorded in this period.</p>}
                  {state.data.organic.map(row => <div className="cw-notice" key={row.offer+row.landing} style={{overflowWrap:'anywhere'}}>
                    <strong>{row.offer} · {row.landing}</strong>
                    <div>{row.inquiries} saved · {row.google} Google · {row.advisor} via advisor · {row.replied} replied · {row.qualified} qualified · {row.proposals} proposed · {row.won} won · {row.lost} lost · {row.open} open</div>
                  </div>)}
                </section>}
                <p className="cw-notice">
                  {state.data.qualification} Accounting remains DIP.
                </p>
                {canAccess(actor.role, "leads") && (
                  <section className="cw-section">
                    <h2>Pipeline by stage</h2>
                    <div className="cw-metric-grid cw-report-pipeline">
                      {PIPELINE_GROUPS.map((group) => (
                        <Link key={group.id} prefetch={false} className="cw-studio-glass cw-report-lane" href={`/crm/leads?stageGroup=${group.id}`}>
                          <span>{group.label}</span>
                          <strong>{state.data.stages.reduce((total, stage) => group.stages.includes(stage.status) ? total + stage.count : total, 0)}</strong>
                        </Link>
                      ))}
                    </div>
                  </section>
                )}
                <section className="cw-section">
                  <h2>Issued billing by currency</h2>
                  <p className="cw-muted">{state.data.billing.qualification}</p>
                  {state.data.billing.currencies.length ? (
                    <div className="cw-table-wrap">
                      <table className="cw-table">
                        <thead>
                          <tr>
                            <th>Currency</th>
                            <th>Issued</th>
                            <th>Credits</th>
                            <th>Recorded allocations</th>
                            <th>Outstanding</th>
                            <th>Overdue invoices</th>
                          </tr>
                        </thead>
                        <tbody>
                          {state.data.billing.currencies.map((row) => (
                            <tr key={row.currency}>
                              <td>{row.currency}</td>
                              {[
                                "issuedMinor",
                                "creditsMinor",
                                "allocatedMinor",
                                "outstandingMinor",
                              ].map((key) => (
                                <td key={key}>
                                  <Money
                                    value={row[key]}
                                    currency={row.currency}
                                  />
                                </td>
                              ))}
                              <td>{row.overdueCount}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <Empty title="No issued invoices yet" />
                  )}
                </section>
              </>
            )
          )}
        </>
      )}
    </>
  );
}
