import type { BlogBlock, SeoFields, ServiceFaq, Source } from '../types';
import { LEADER_IDS } from '../portfolio';
import { assertSeoFields } from '../validate';

export type SolutionGroup = 'industry' | 'workflow';

export interface Solution extends SeoFields {
  slug: string;
  title: string;
  seoTitle?: string;
  metaDescription?: string;
  group: SolutionGroup;
  intro: string;
  visual?: { src: string; alt: string; caption: string; width: number; height: number };
  service: string;
  study: string;
  workflow: { title: string; text: string }[];
  questions: string[];
  risks: string[][];
  example: string;
  guides: string[];
  sources: Source[];
  body?: BlogBlock[];
  faqs?: ServiceFaq[];
  updatedAt: string;
  published: boolean;
}

import { salonLoyaltySoftwareSolution } from './salon-loyalty-software';
import { customBookingPlatformSolution } from './custom-booking-platform';
import { crmLeadQualificationAutomationSolution } from './crm-lead-qualification-automation';
import { roofingConstructionCrmSolution } from './roofing-construction-crm';
import { propertyManagementErpSolution } from './property-management-erp';
import { recruitmentAgencyPortalSolution } from './recruitment-agency-portal';
import { spreadsheetToCustomCrmSolution } from './spreadsheet-to-custom-crm';
import { bilingualContractSigningSolution } from './bilingual-contract-signing';
import { customerSelfServicePortalSolution } from './customer-self-service-portal';
import { securityWorkforceDispatchSolution } from './security-workforce-dispatch';
import { travelDocumentWorkflowSolution } from './travel-document-workflow';
import { ecommerceOrderManagementSolution } from './ecommerce-order-management';
import { webMobileSharedBackendSolution } from './web-mobile-shared-backend';

export const SOLUTIONS: Solution[] = [
  salonLoyaltySoftwareSolution,
  customBookingPlatformSolution,
  crmLeadQualificationAutomationSolution,
  roofingConstructionCrmSolution,
  propertyManagementErpSolution,
  recruitmentAgencyPortalSolution,
  spreadsheetToCustomCrmSolution,
  bilingualContractSigningSolution,
  customerSelfServicePortalSolution,
  securityWorkforceDispatchSolution,
  travelDocumentWorkflowSolution,
  ecommerceOrderManagementSolution,
  webMobileSharedBackendSolution,
];

export const getPublishedSolutions = () => {
  const published = SOLUTIONS.filter((s) => s.published);
  for (const s of published) assertSeoFields('solution', s, LEADER_IDS);
  return published;
};
export const getSolution = (slug: string) => getPublishedSolutions().find((s) => s.slug === slug);
