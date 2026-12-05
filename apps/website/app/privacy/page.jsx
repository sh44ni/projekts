import PolicyPage from '../../../../components/shared/PolicyPage';
import { PRIVACY_SECTIONS } from '../../../../content/legal';
import { buildMetadata } from '../../../../lib/seo';
export const metadata = buildMetadata({ title: "Privacy notice", description: "How the public website handles project inquiries, first-party measurement and AI assistant messages.", path: '/privacy', published: false });
export default function Page() { return <PolicyPage title="Privacy notice" path="/privacy" intro="How the public website handles project inquiries, first-party measurement and AI assistant messages." sections={PRIVACY_SECTIONS} />; }
