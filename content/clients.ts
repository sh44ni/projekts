import type { ClientLogo } from './types';
import { getVisibleCaseStudies } from './case-studies';

/**
 * Optional display-name overrides keyed by exact SVG filename in `/clients`.
 * By default, each logo's accessible name is humanized automatically from its filename.
 * Uncomment or add entries here to override any derived client name.
 */
// CONFIRM: Confirm exact display names for concatenated or generic client logo filenames (e.g. logo.svg, glitzandglamour.svg, telalalbidaya.svg).
export const CLIENT_NAME_OVERRIDES: Record<string, string> = {
  'footfits.svg': 'Footfits.pk',
  'glitzandglamour.svg': 'Glitz & Glamour Studio',
  'himalaya-security.svg': 'Himalaya Security Services',
  'logo.svg': 'Rise Up Roofing & Construction',
  'opulique.svg': 'Opulique Oman',
  'sayma-manpower.svg': 'Sayma Manpower Supply',
  'telalalbidaya.svg': 'Telal Al-Bidaya',
  'zenixa.svg': 'Zenixa',
};

export interface ClientDisplaySpec {
  width: number;
  height: number;
  treatment: 'white-ify' | 'white-native' | 'color-adaptive';
  restFilter: string;
  hoverFilter: string;
}

/**
 * Per-logo optical sizing and dark-surface (#050507) filter treatments.
 * Balances varying aspect ratios to ~28px optical cap height on desktop:
 * - Monochrome dark-ink marks (`glitzandglamour.svg`, `opulique.svg`, `zenixa.svg`, `himalaya-security.svg`)
 *   use `white-ify` inversion so dark fills/rasters become crisp light marks on #050507.
 * - Multi-color marks with dark text (`footfits.svg`, `logo.svg`, `sayma-manpower.svg`, `telalalbidaya.svg`)
 *   use `color-adaptive` (`invert(1) hue-rotate(180deg)`) so dark lettering turns light while brand hues stay recognizable.
 */
export const CLIENT_DISPLAY_SPECS: Record<string, ClientDisplaySpec> = {
  'footfits.svg': {
    width: 132,
    height: 30,
    treatment: 'color-adaptive',
    restFilter: 'invert(1) hue-rotate(180deg) grayscale(0.85) brightness(1.32) contrast(1.08)',
    hoverFilter: 'invert(1) hue-rotate(180deg) saturate(1.15) brightness(1.32)',
  },
  'glitzandglamour.svg': {
    width: 66,
    height: 38,
    treatment: 'white-ify',
    restFilter: 'brightness(0) invert(1)',
    hoverFilter: 'brightness(0) invert(1)',
  },
  'himalaya-security.svg': {
    width: 42,
    height: 42,
    treatment: 'white-ify',
    restFilter: 'invert(1) brightness(1.15) contrast(1.08)',
    hoverFilter: 'invert(1) brightness(1.22) contrast(1.12)',
  },
  'logo.svg': {
    width: 104,
    height: 32,
    treatment: 'color-adaptive',
    restFilter: 'invert(1) hue-rotate(180deg) grayscale(0.85) brightness(1.28) contrast(1.06)',
    hoverFilter: 'invert(1) hue-rotate(180deg) saturate(1.15) brightness(1.28)',
  },
  'opulique.svg': {
    width: 146,
    height: 24,
    treatment: 'white-ify',
    restFilter: 'brightness(0) invert(1)',
    hoverFilter: 'brightness(0) invert(1)',
  },
  'sayma-manpower.svg': {
    width: 150,
    height: 30,
    treatment: 'color-adaptive',
    restFilter: 'invert(1) hue-rotate(180deg) grayscale(0.85) brightness(1.3) contrast(1.08)',
    hoverFilter: 'invert(1) hue-rotate(180deg) saturate(1.2) brightness(1.3)',
  },
  'telalalbidaya.svg': {
    width: 132,
    height: 34,
    treatment: 'color-adaptive',
    restFilter: 'invert(1) hue-rotate(180deg) grayscale(0.85) brightness(1.38) contrast(1.1)',
    hoverFilter: 'invert(1) hue-rotate(180deg) saturate(1.2) brightness(1.38)',
  },
  'zenixa.svg': {
    width: 83,
    height: 28,
    treatment: 'white-ify',
    restFilter: 'brightness(0) invert(1)',
    hoverFilter: 'brightness(0) invert(1)',
  },
};

const DEFAULT_DISPLAY_SPEC: ClientDisplaySpec = {
  width: 120,
  height: 28,
  treatment: 'white-ify',
  restFilter: 'brightness(0) invert(1)',
  hoverFilter: 'brightness(0) invert(1)',
};

export function humanizeClientFilename(file: string): string {
  const base = file.replace(/\.svg$/i, '').trim();
  if (!base) return 'Client';
  return base
    .split(/[-_]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

export function getClients(): ClientLogo[] {
  let files: string[] = Object.keys(CLIENT_DISPLAY_SPECS).sort((a, b) => a.localeCompare(b));

  if (typeof window === 'undefined' && typeof process !== 'undefined' && typeof process.cwd === 'function') {
    try {
      const nodeRequire = eval('require');
      const fs = nodeRequire('node:fs');
      const path = nodeRequire('node:path');
      const clientsDir = path.join(process.cwd(), 'clients');
      if (fs.existsSync(clientsDir)) {
        files = fs
          .readdirSync(clientsDir)
          .filter((file: string) => file.toLowerCase().endsWith('.svg'))
          .sort((a: string, b: string) => a.localeCompare(b));
      }
    } catch {
      // Fallback to known spec keys when fs is unavailable
    }
  }

  const visibleCaseStudies = getVisibleCaseStudies();

  return files.map((file) => {
    const id = file.replace(/\.svg$/i, '');
    const humanized = humanizeClientFilename(file);
    const name = CLIENT_NAME_OVERRIDES[file] ?? humanized;
    const spec = CLIENT_DISPLAY_SPECS[file] ?? DEFAULT_DISPLAY_SPEC;
    const src = `/clients/${file}`;

    const matchingCaseStudy = visibleCaseStudies.find(
      (study) => study.clientLogoFile === file && !study.sample && study.published
    );

    const logo: ClientLogo = {
      id,
      file,
      src,
      name,
      alt: `${name} logo`,
      width: spec.width,
      height: spec.height,
      treatment: spec.treatment,
      restFilter: spec.restFilter,
      hoverFilter: spec.hoverFilter,
    };

    if (matchingCaseStudy) {
      logo.caseStudySlug = matchingCaseStudy.slug;
    }

    return logo;
  });
}

export const CLIENTS: ClientLogo[] = getClients();
