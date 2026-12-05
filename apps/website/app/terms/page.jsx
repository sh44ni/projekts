import PolicyPage from '../../../../components/shared/PolicyPage';
import { TERMS_SECTIONS } from '../../../../content/legal';
import { buildMetadata } from '../../../../lib/seo';
export const metadata = buildMetadata({ title: "Website terms", description: "How to interpret website information, project examples, calculators and the process for agreeing paid work.", path: '/terms', published: false });
export default function Page() { return <PolicyPage title="Website terms" path="/terms" intro="How to interpret website information, project examples, calculators and the process for agreeing paid work." sections={TERMS_SECTIONS} />; }
