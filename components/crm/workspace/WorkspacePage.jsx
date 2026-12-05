"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import Icon from "./Icon";
import { canAccess } from "../../../lib/crm/definitions";
import { useWorkspace, PageHead, Empty, Loading, Badge } from "./shared";
const Leads = dynamic(() => import("./LeadsBoard"), {
  loading: () => <Loading />,
});
const Clients = dynamic(() => import("./ClientsWorkspace"), {
  loading: () => <Loading />,
});
const Documents = dynamic(() => import("./DocumentsWorkspace"), {
  loading: () => <Loading />,
});
const Settings = dynamic(() => import("./SettingsWorkspace"), {
  loading: () => <Loading />,
});
const Reports = dynamic(() => import("./ReportsWorkspace"), {
  loading: () => <Loading />,
});
const Inbox = dynamic(() => import("./InboxWorkspace"), {
  loading: () => <Loading />,
});
export default function WorkspacePage({ section }) {
  const { actor } = useWorkspace();
  if (!canAccess(actor.role, section))
    return (
      <Empty title="This section is not available for your role">
        Use the sections in your workspace navigation.
      </Empty>
    );
  if (section === "accounts")
    return (
      <>
        <PageHead title="Accounts" description="Accounting workspace">
          <Badge>DIP</Badge>
        </PageHead>
        <section className="cw-dip-panel">
          <Badge>DIP — Development in progress</Badge>
          <div className="cw-dip-icon">
            <Icon name="accounts" />
          </div>
          <h2>Accounting is being developed</h2>
          <p>Use Invoices for billing and recorded payment tracking.</p>
          <h3>Planned capabilities</h3>
          <ul>
            <li>Chart of accounts and general ledger</li>
            <li>Expenses</li>
            <li>Bank reconciliation</li>
            <li>Financial reporting</li>
          </ul>
          <Link className="cw-button" href="/crm/invoices">
            Open invoices <Icon name="arrow" />
          </Link>
        </section>
      </>
    );
  if (section === "leads") return <Leads />;
  if (section === "clients") return <Clients />;
  if (["proposals", "contracts", "invoices"].includes(section))
    return <Documents kind={section.slice(0, -1)} key={section} />;
  if (section === "settings") return <Settings />;
  if (section === "reports") return <Reports />;
  return <Inbox />;
}
