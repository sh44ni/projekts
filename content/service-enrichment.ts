import type { ServiceItem } from './types';
const boundaries: Record<string,{ fit: string; limit: string; check: string }> = {
};
export function enrichService(service: ServiceItem): ServiceItem {
  const b = boundaries[service.slug]; if (!b) return service;
  return { ...service, updatedAt: '2026-11-30', bodySections: [...(service.bodySections || []), { id: 'fit-and-acceptance', h2: 'Fit, limits and a useful acceptance check', paragraphs: [b.fit, b.limit, b.check] }] };
}
