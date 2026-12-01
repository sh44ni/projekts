import type { SeoFields } from './types';
import { LEADER_IDS } from './portfolio';
import { assertSeoFields } from './validate';

export const PAGE_META: Record<string, SeoFields & { updatedAt?: string }> = {
  '/': {},
  '/about': {},
  '/contact': {},
  '/pricing': {},
  '/services': {},
  '/blog': {},
  '/solutions': {},
  '/tools': {},
  '/case-studies': {},
};

export function getPageMeta(path: string): (SeoFields & { updatedAt?: string }) | undefined {
  const meta = PAGE_META[path];
  if (meta) assertSeoFields('page', { path, ...meta }, LEADER_IDS);
  return meta;
}
