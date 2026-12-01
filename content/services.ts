import type { ServiceItem } from './types';
import { customSoftwareDevelopmentService } from './service-pages/custom-software-development';
import { webApplicationDevelopmentService } from './service-pages/web-application-development';
import { mobileAppDevelopmentService } from './service-pages/mobile-app-development';
import { mvpDevelopmentService } from './service-pages/mvp-development';
import { aiAutomationService } from './service-pages/ai-automation';
import { productDesignService } from './service-pages/product-design';
import { searchEngineOptimizationService } from './service-pages/search-engine-optimization';
import { paidAdvertisingService } from './service-pages/paid-advertising';
import { walletDevelopmentService } from './service-pages/apple-google-wallet-development';
import { nextjsSeoService } from './service-pages/nextjs-seo-audit';
import { enrichService } from './service-enrichment';

// CONFIRM: Review all service deliverables, process summaries, and FAQ operational answers against Projekts Vision's standard client agreements and delivery practices.
export const SERVICES: ServiceItem[] = [
  customSoftwareDevelopmentService,
  webApplicationDevelopmentService,
  mobileAppDevelopmentService,
  mvpDevelopmentService,
  aiAutomationService,
  productDesignService,
  searchEngineOptimizationService,
  paidAdvertisingService,
  walletDevelopmentService,
  nextjsSeoService,
].map(enrichService);

export function getPublishedServices(): ServiceItem[] {
  return SERVICES.filter((service) => service.published);
}

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug && service.published);
}
