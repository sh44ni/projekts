export interface Solution {
  slug: string;
  title: string;
  intro: string;
  service: string;
  study: string;
  workflow: { title: string; text: string }[];
  questions: string[];
  risks: string[][];
  example: string;
  guides: string[];
  sources: { label: string; url: string }[];
  updatedAt: string;
  published: boolean;
}

import { salonLoyaltySoftwareSolution } from './salon-loyalty-software';
import { aiAppointmentBookingSolution } from './ai-appointment-booking';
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
  aiAppointmentBookingSolution,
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

export const getPublishedSolutions = () => SOLUTIONS.filter((s) => s.published);
export const getSolution = (slug: string) => getPublishedSolutions().find((s) => s.slug === slug);
