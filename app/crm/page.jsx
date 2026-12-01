import { cookies } from 'next/headers';
import './crm.css';
import { CRM_COOKIE_NAME, verifySessionToken } from '../../lib/crm-auth';
import CrmApp from '../../components/crm/CrmApp';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'CRM & Analytics | Projekts Vision',
  description: 'Internal executive CRM, pipeline, and analytics workspace for Projekts Vision.',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function CrmPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(CRM_COOKIE_NAME)?.value || '';
  const authed = verifySessionToken(token);

  return <CrmApp initialAuthed={authed} />;
}
