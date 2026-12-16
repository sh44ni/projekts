"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import Icon from "./Icon";
import { canAccess } from "../../../lib/crm/definitions";
import { useWorkspace, PageHead, Empty, Loading, Badge } from "./shared";
const Leads = dynamic(() => import("./LeadsBoard"), {
  loading: () => <Loading />,
});
const Overview = dynamic(() => import("./OverviewWorkspace"), {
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
const Services = dynamic(() => import("./ServicesWorkspace"), {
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
        <PageHead title="Accounts" description="Accounting and billing">
          <Badge>Development in progress</Badge>
        </PageHead>
        <section className="cw-dip-panel cw-studio-glass">
          <div className="cw-dip-icon" aria-hidden="true">
            <Icon name="accounts" />
          </div>
          <h2>Accounting is being developed</h2>
          <p>View invoices, outstanding balances and recorded payments.</p>
          <Link className="cw-button cw-primary" href="/crm/invoices">
            Open invoices <Icon name="arrow" />
          </Link>
        </section>
      </>
    );
  if (section === "leads") return <Leads />;
  if (section === "overview") return <Overview />;
  if (section === "clients") return <Clients />;
  if (["proposals", "contracts", "invoices"].includes(section))
    return <Documents kind={section.slice(0, -1)} key={section} />;
  if (section === "settings") return <Settings />;
  if (section === "reports") return <Reports />;
  if (section === "services") return <Services />;
  return <Inbox />;
}
