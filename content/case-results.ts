import type { CaseStudyMetric, CaseStudyShowcaseScreen } from './types';

function screen(folder: string, id: string, label: string, width: number, height: number, alt: string, caption: string): CaseStudyShowcaseScreen {
  return { id, label, width, height, src: `/case-studies/${folder}/${id}-dec26.webp`, alt, caption };
}

export const GLITZ_RESULTS = {
  title: 'Organic traffic brought Glitz 314 booking requests.',
  headline: 'People who find Glitz online can pick a salon service and request a time on the spot. The front desk gets the details in one queue. Clients who register also get a loyalty card they can save to Apple Wallet or Google Wallet.',
  cardHeadline: 'Glitz & Glamour Studio',
  cardSummary: 'We connected local search, online booking and digital loyalty. The studio replaced a $120 monthly subscription and now runs rewards from the same system as its appointments.',
  metrics: [
    { value: 314, shortLabel: 'Organic booking requests', label: 'Booking requests generated through organic traffic' },
    { value: 69, shortLabel: 'Registered clients', label: 'Registered clients with a digital loyalty card' },
    { value: 1440, prefix: '$', shortLabel: 'Annual fee avoided', label: 'Annualized loyalty subscription cost avoided' },
  ] satisfies CaseStudyMetric[],
  screens: [
    screen('glitz', 'bookings', 'Bookings', 1952, 1082, 'Glitz schedule with 314 booking requests and a sample manicure inquiry', 'A manicure request arrives with a service, preferred time and contact details. The desk can follow up directly.'),
    screen('glitz', 'clients', 'Clients', 1888, 1224, 'Studio list with 69 registered accounts alongside a sample loyalty card', 'The client record and the member card show the same stamp balance. These two views are shown side by side.'),
    screen('glitz', 'before', 'Before visit', 624, 1186, 'Sample Glitz member card with six of ten stamps before the appointment', 'Before her visit, Mira has six stamps. Her card shows four visits left until her reward.'),
    screen('glitz', 'card', 'After visit', 624, 1186, 'The same member card with seven stamps after the appointment', 'After the desk marks her visit complete, Mira sees seven stamps and three visits left until a complimentary nail set.'),
  ],
  action: 'Plan my salon booking system',
  service: 'web-application-development',
  offer: 'booking-system',
};

export const RISE_RESULTS = {
  title: '16 roofing leads from organic Google Search in 90 days.',
  headline: 'Homeowners can request an estimate or contact Rise Up directly from a roofing service page. The office and field crews use one CRM to manage 21 active deals, from first inquiries to jobs on site.',
  cardHeadline: 'Rise Up Roofing & Construction',
  cardSummary: 'Google organic search brought in all 16 website leads in 90 days. We connected estimate requests, Client 360 and crew checklists so the office and field team can follow each job.',
  metrics: [
    { value: 16, shortLabel: 'Google organic leads in 90 days', label: 'Google organic leads in 90 days' },
    { value: 31, shortLabel: 'Clicks to call in 90 days', label: 'Clicks to call in the same 90 days' },
    { value: 21, shortLabel: 'Active deals', label: 'Active deals across all sources' },
    { value: 150, prefix: '$', suffix: 'K+', shortLabel: 'Current pipeline value', label: 'Current pipeline value across all sources' },
  ] satisfies CaseStudyMetric[],
  screens: [
    screen('riseup', 'pipeline', 'Pipeline', 2368, 1133, 'Rise Up sales board with 21 active deals across seven columns', 'The office can see which leads need a call, which estimates are scheduled and which jobs have reached the field.'),
    screen('riseup', 'marketing', 'Organic leads', 976, 358, 'Rise Up’s 90-day dashboard with 16 website leads and 31 phone link clicks', 'All 16 website leads came from organic Google Search. The 31 clicks to call are tracked separately because the same person can also submit a form.'),
    screen('riseup', 'client', 'Client 360', 1424, 1565, 'Client 360 history for a sample project from initial contact through crew assignment', 'When a homeowner calls back, the office can see who inspected the roof, which estimate went out and who is leading the job.'),
    screen('riseup', 'job', 'Job card', 672, 440, 'Sample roofing job with two completed milestones and a pending material delivery', 'The signed job moves into production. The job card shows the next task and how much of the checklist is complete.'),
    screen('riseup', 'field', 'Crew checklist', 726, 1285, 'Mobile job checklist showing delivery instructions, tile installation and final walkthrough', 'The crew can check where to meet the supplier, record progress on site and see what remains before the final walkthrough.'),
  ],
  action: 'Plan my roofing CRM',
  service: 'custom-software-development',
  offer: 'custom-crm',
};

export const PIPELINE_STAGES = [
  { label: 'New leads', count: 4 },
  { label: 'Leads contacted', count: 4 },
  { label: 'Estimates scheduled', count: 8 },
  { label: 'Contracts sent', count: 4 },
  { label: 'Active job', count: 1 },
];

export const RESULTS_BY_SLUG = {
  'glitz-and-glamour-studio': GLITZ_RESULTS,
  'rise-up-construction': RISE_RESULTS,
};
