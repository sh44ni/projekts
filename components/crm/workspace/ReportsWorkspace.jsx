"use client";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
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
import { STAGES } from "../../../lib/crm/definitions";
const Analytics = dynamic(() => import("../AnalyticsView"), {
  loading: () => <Loading />,
});
function Marketing() {
  const { refreshKey, meta } = useWorkspace(),
    router = useRouter(),
    [preset, setPreset] = useState("30d"),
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
    [tab, setTab] = useState("Sales & billing"),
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
        value={tab}
        onChange={setTab}
      />
      {tab === "Website analytics" ? (
        <Marketing />
      ) : (
        <>
          <ErrorBox error={state.error} />
          {state.loading && !state.data ? (
            <Loading />
          ) : (
            state.data && (
              <>
                <p className="cw-notice">
                  {state.data.qualification} Accounting remains DIP.
                </p>
                {state.data.stages.length > 0 && (
                  <section className="cw-section">
                    <h2>Current pipeline counts</h2>
                    <div className="cw-metric-grid">
                      {STAGES.map((stage) => (
                        <article key={stage.id}>
                          <span>{stage.label}</span>
                          <strong>
                            {state.data.stages.find(
                              (x) => x.status === stage.id,
                            )?.count || 0}
                          </strong>
                        </article>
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
