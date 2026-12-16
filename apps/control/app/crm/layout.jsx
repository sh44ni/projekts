import { cookies } from "next/headers";
import { CRM_COOKIE_NAME, getCrmActor } from "../../../../lib/crm-auth";
import CrmShell, { CrmLogin } from "../../../../components/crm/workspace/CrmShell";
import "./crm.css";
import "./workspace.css";
import "./studio.css";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Workspace | Projekts Vision",
  metadataBase: new URL("https://control.projektsvision.com"),
  robots: { index: false, follow: false },
};
export default async function CrmLayout({ children }) {
  const cookieStore = await cookies(),
    actor = getCrmActor(cookieStore.get(CRM_COOKIE_NAME)?.value || "");
  if (!actor) return <CrmLogin />;
  return <CrmShell actor={actor}>{children}</CrmShell>;
}
