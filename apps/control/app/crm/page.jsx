import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { CRM_COOKIE_NAME, getCrmActor } from "../../../../lib/crm-auth";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Workspace | Projekts Vision",
  description: "Private clients, pipeline and commercial documents workspace.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function CrmPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(CRM_COOKIE_NAME)?.value || "";
  const actor = getCrmActor(token);
  redirect(actor?.role === "finance" ? "/crm/invoices" : "/crm/overview");
}
