import { notFound } from "next/navigation";
import { MODULES } from "../../../../../lib/crm/definitions";
import WorkspacePage from "../../../../../components/crm/workspace/WorkspacePage";
export default async function CrmSectionPage({ params }) {
  const { section } = await params;
  if (!MODULES.some((x) => x.id === section)) notFound();
  return <WorkspacePage section={section} />;
}
