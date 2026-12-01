const LOW_END_RENDERER_RE =
  /SwiftShader|llvmpipe|Software|Basic Render Driver|Mali-400|Mali-450|Mali-T|Mali-G31|Mali-G51|Mali-G52|Mali-G57|Mali-G61|Mali-G68|Mali-G71|Mali-G72|Adreno \(TM\) [345]|Adreno \(TM\) 61[0-9]|PowerVR|IMG GE|IMG BXM|Unisoc|Spreadtrum/i;

function hasCoarsePointer() {
  return Boolean(window.matchMedia?.('(pointer: coarse)')?.matches);
}

function computeIsMobile() {
  return hasCoarsePointer() || window.innerWidth <= 768;
}

export function detectDeviceTier() {
  if (typeof window === 'undefined') {
    return { tier: 'mid', isMobile: false, reason: 'ssr' };
  }

  const coarse = hasCoarsePointer();
  const isMobile = coarse || window.innerWidth <= 768;
  const override = new URLSearchParams(window.location?.search || '').get('tier');
  if (override === 'low' || override === 'mid' || override === 'high') {
    return {
      tier: override,
      isMobile: override !== 'high' ? true : isMobile,
      reason: 'query-override',
    };
  }

  if (typeof WebGL2RenderingContext === 'undefined' && typeof WebGLRenderingContext === 'undefined') {
    return { tier: 'low', isMobile, reason: 'no-webgl' };
  }

  const nav = typeof navigator !== 'undefined' ? navigator : undefined;
  const conn = nav?.connection;
  if (conn?.saveData === true) {
    return { tier: 'low', isMobile, reason: 'save-data' };
  }
  if (conn?.effectiveType === 'slow-2g' || conn?.effectiveType === '2g') {
    return { tier: 'low', isMobile, reason: 'slow-network' };
  }
  // Chrome buckets 4 GB Android phones (e.g. Infinix/Tecno/Redmi) to deviceMemory === 4.
  if (isMobile && typeof nav?.deviceMemory === 'number' && (nav.deviceMemory <= 3 || (coarse && nav.deviceMemory <= 4))) {
    return { tier: 'low', isMobile, reason: 'low-memory' };
  }
  // shortcut: HTTP LAN / Android WebViews hide SecureContext deviceMemory, upgrade if high-RAM LAN 3D is needed without ?tier=mid
  if (coarse && /Android/i.test(nav?.userAgent || '') && typeof nav?.deviceMemory !== 'number') {
    return { tier: 'low', isMobile: true, reason: 'android-unverified-memory' };
  }
  if (isMobile && typeof nav?.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 4) {
    return { tier: 'low', isMobile, reason: 'low-cpu' };
  }
  if (
    isMobile &&
    Math.min(window.screen?.width || 999, window.innerWidth || 999) <= 360 &&
    typeof nav?.deviceMemory === 'number' &&
    nav.deviceMemory <= 4
  ) {
    return { tier: 'low', isMobile, reason: 'compact-low-memory' };
  }

  if (isMobile) {
    return { tier: 'mid', isMobile: true, reason: 'mobile-webgl' };
  }

  return { tier: 'high', isMobile: false, reason: 'desktop-high' };
}

export function isLowEndRenderer(gl, mobile = typeof window !== 'undefined' && computeIsMobile()) {
  if (!gl || !mobile) return false;
  try {
    const dbg = gl.getExtension?.('WEBGL_debug_renderer_info');
    if (!dbg) return false;
    const renderer = gl.getParameter?.(dbg.UNMASKED_RENDERER_WEBGL);
    return typeof renderer === 'string' && LOW_END_RENDERER_RE.test(renderer);
  } catch {
    return false;
  }
}
