const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

export const VARIANT_DIMENSIONS = {
  process: { width: 500, height: 400 }, // 5:4
  service: { width: 520, height: 390 }, // 4:3
  contact: { width: 420, height: 420 }, // 1:1
};

export const SCENE_KEYS = {
  process: ['discover', 'strategize', 'create', 'launch', 'improve'],
  service: [
    'custom-software-development',
    'web-application-development',
    'mobile-app-development',
    'mvp-development',
    'ai-automation',
    'product-design',
    'search-engine-optimization',
    'paid-advertising',
  ],
  contact: ['listen', 'software', 'mobile', 'seo', 'ads', 'celebrate'],
};

export function normalizeVariant(variant, legacySlot) {
  if (variant === 'process' || variant === 'service' || variant === 'contact') {
    return variant;
  }
  const s = String(legacySlot || '').toLowerCase();
  if (s === 'process-walker') return 'process';
  if (
    s === 'cta-wave' ||
    s === 'footer-peek' ||
    s === 'faq-thinking' ||
    s === 'audience-copilot'
  ) {
    return 'contact';
  }
  return 'service';
}

export function normalizeSceneKey(
  variant,
  rawKey,
  stepIndex = 0,
  legacyState = '',
  legacyMode = ''
) {
  const k = String(rawKey || '').trim().toLowerCase();
  if (variant === 'service' && k === 'apple-google-wallet-development') return 'mobile-app-development';

  if (variant === 'process') {
    if (SCENE_KEYS.process.includes(k)) return k;
    if (/^[0-4]$/.test(k)) return SCENE_KEYS.process[Number(k)];
    if (k.includes('disc') || k.includes('audit') || k.includes('res')) return 'discover';
    if (k.includes('strat') || k.includes('plan') || k.includes('road')) return 'strategize';
    if (k.includes('crea') || k.includes('build') || k.includes('dev') || k.includes('code')) return 'create';
    if (k.includes('laun') || k.includes('dep') || k.includes('ship') || k.includes('rel')) return 'launch';
    if (k.includes('impr') || k.includes('opt') || k.includes('grow') || k.includes('scale')) return 'improve';
    const idx = clamp(Number(stepIndex) || 0, 0, 4);
    return SCENE_KEYS.process[idx] || 'discover';
  }

  if (variant === 'contact') {
    const combined = `${k} ${String(legacyState || '').toLowerCase()} ${String(legacyMode || '').toLowerCase()}`;
    if (
      k === 'celebrate' ||
      combined.includes('celebrate') ||
      combined.includes('success') ||
      combined.includes('sent')
    ) {
      return 'celebrate';
    }
    if (SCENE_KEYS.contact.includes(k)) return k;
    if (k.includes('mobile') || k.includes('ios') || k.includes('android')) return 'mobile';
    if (k.includes('seo') || k.includes('search') || k.includes('rank')) return 'seo';
    if (
      k.includes('ads') ||
      k.includes('paid') ||
      k.includes('meta') ||
      k.includes('google') ||
      k.includes('ppc') ||
      k.includes('campaign')
    ) {
      return 'ads';
    }
    if (
      k.includes('soft') ||
      k.includes('web') ||
      k.includes('mvp') ||
      k.includes('ai') ||
      k.includes('auto') ||
      k.includes('design') ||
      k.includes('ui') ||
      k.includes('saas') ||
      k.includes('app')
    ) {
      return 'software';
    }
    return 'listen';
  }

  // service
  if (SCENE_KEYS.service.includes(k)) return k;
  const legacy = `${k} ${String(legacyMode || '').toLowerCase()}`;
  if (legacy.includes('seo') || legacy.includes('search')) return 'search-engine-optimization';
  if (
    legacy.includes('paid') ||
    legacy.includes('ads') ||
    legacy.includes('meta') ||
    legacy.includes('google') ||
    legacy.includes('ppc')
  ) {
    return 'paid-advertising';
  }
  if (legacy.includes('web')) return 'web-application-development';
  if (legacy.includes('mobile') || legacy.includes('ios') || legacy.includes('android')) {
    return 'mobile-app-development';
  }
  if (legacy.includes('mvp') || legacy.includes('proto')) return 'mvp-development';
  if (legacy.includes('ai') || legacy.includes('auto') || legacy.includes('agent')) {
    return 'ai-automation';
  }
  if (legacy.includes('design') || legacy.includes('ui') || legacy.includes('ux')) {
    return 'product-design';
  }
  return 'custom-software-development';
}
