'use client';

import { useEffect } from 'react';

const OBSERVED_SECTION_IDS = [
  'services',
  'work',
  'process',
  'audiences',
  'faq',
  'contact',
];

function getSectionElement(id) {
  if (typeof document === 'undefined') return null;
  if (id === 'services') {
    return (
      document.querySelector('section#services') ||
      document.getElementById('services')
    );
  }
  if (id === 'work' || id === 'case-studies') {
    return (
      document.querySelector('section#work') ||
      document.getElementById('work') ||
      document.getElementById('case-studies')
    );
  }
  if (id === 'contact' || id === 'start') {
    return (
      document.querySelector('section#contact') ||
      document.getElementById('contact') ||
      document.getElementById('start')
    );
  }
  return (
    document.querySelector(`section#${id}`) || document.getElementById(id)
  );
}

function doesLinkMatchSection(link, activeSectionId) {
  if (!activeSectionId) return false;
  const rawHref = (link.getAttribute('href') || '').trim().toLowerCase();
  if (!rawHref) return false;
  const hashIdx = rawHref.indexOf('#');
  if (hashIdx === -1) return false;
  const targetHash = rawHref.slice(hashIdx + 1).split('?')[0];
  if (!targetHash) return false;

  if (activeSectionId === 'services') {
    return targetHash === 'services';
  }
  if (activeSectionId === 'work') {
    return targetHash === 'work' || targetHash === 'case-studies';
  }
  if (activeSectionId === 'contact') {
    return targetHash === 'contact' || targetHash === 'start';
  }
  return targetHash === activeSectionId;
}

export function mountScrollSpyAndMotion() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {};
  }

    const headerEl = document.querySelector('[data-header]');
    const hasHero = Boolean(document.querySelector('[data-hero]'));
    const mobileSheetEl = hasHero
      ? null
      : document.querySelector('[data-mobile-sheet]');

    if (!hasHero) {
      document.documentElement.classList.remove('js-intro-pending');
    }

    /* =========================================================================
       1. NAV LINK ENHANCEMENT, HEADER SCROLL-EDGE & SCROLL-SPY UNDERLINE
       ========================================================================= */
    const enhanceNavLinks = () => {
      const navContainers = document.querySelectorAll(
        '[data-header], [data-mobile-sheet]'
      );
      navContainers.forEach(container => {
        const aboutLinks = container.querySelectorAll('a[href="#about"]');
        aboutLinks.forEach(link => {
          link.setAttribute('href', '/about');
        });
      });
    };
    enhanceNavLinks();

    const sectionElements = new Map();
    for (const id of OBSERVED_SECTION_IDS) {
      const el = getSectionElement(id);
      if (el && !(el.classList.contains('services-anchor') && el.offsetHeight <= 4)) {
        sectionElements.set(id, el);
      }
    }
    const hasObservedSections = sectionElements.size > 0;

    const visibleMap = new Map();
    let currentActiveSection = null;
    let scrollRafId = 0;
    let lastScrollY = window.scrollY;

    const applyActiveNavState = nextSectionId => {
      if (currentActiveSection === nextSectionId) return;
      currentActiveSection = nextSectionId;

      if (nextSectionId) {
        document.body.setAttribute('data-active-section', nextSectionId);
      } else {
        document.body.removeAttribute('data-active-section');
      }

      const navLinks = document.querySelectorAll(
        '[data-header] .nav-link, [data-mobile-sheet] .mobile-sheet-link'
      );
      navLinks.forEach(link => {
        const isMatch = doesLinkMatchSection(link, nextSectionId);
        link.classList.toggle('is-active', isMatch);
        if (isMatch) {
          link.setAttribute('aria-current', 'location');
        } else if (link.getAttribute('aria-current') === 'location') {
          link.removeAttribute('aria-current');
        }
      });
    };

    const updateHeaderScrollState = () => {
      const y = window.scrollY;
      const dy = y - lastScrollY;
      lastScrollY = y;

      if (!headerEl) return;

      headerEl.classList.toggle('is-scrolled', y > 12);

      if (!hasHero) {
        const sheet = mobileSheetEl || document.querySelector('[data-mobile-sheet]');
        if (sheet?.classList.contains('is-open')) {
          headerEl.classList.remove('is-hidden');
        } else if (y > 90 && dy > 8) {
          headerEl.classList.add('is-hidden');
        } else if (dy < -6 || y <= 90) {
          headerEl.classList.remove('is-hidden');
        }
      }
    };

    const evaluateActiveSection = () => {
      if (!hasObservedSections) return;

      const vh = window.innerHeight || 1;
      const probeY = vh * 0.32;

      // Clear active state when near top of hero above #services
      const firstSection = sectionElements.get('services');
      if (firstSection) {
        const firstRect = firstSection.getBoundingClientRect();
        if (firstRect.top > vh * 0.55) {
          applyActiveNavState(null);
          return;
        }
      } else if (window.scrollY < 160) {
        applyActiveNavState(null);
        return;
      }

      let matchedByProbe = null;
      for (const [id, el] of sectionElements) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY * 0.4) {
          matchedByProbe = id;
        }
      }

      if (matchedByProbe) {
        applyActiveNavState(matchedByProbe);
        return;
      }

      // Fallback to highest intersection ratio from IntersectionObserver
      let bestId = null;
      let bestRatio = 0;
      for (const id of sectionElements.keys()) {
        const ratio = visibleMap.get(id) || 0;
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      }
      applyActiveNavState(bestId);
    };

    let sectionIO = null;
    if (hasObservedSections && typeof IntersectionObserver !== 'undefined') {
      sectionIO = new IntersectionObserver(
        entries => {
          for (const entry of entries) {
            const id = entry.target.getAttribute('data-spy-id') || entry.target.id;
            if (!id) continue;
            visibleMap.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
          }
          evaluateActiveSection();
        },
        {
          rootMargin: '-18% 0px -52% 0px',
          threshold: [0, 0.08, 0.2, 0.4, 0.65],
        }
      );

      for (const [id, el] of sectionElements) {
        el.setAttribute('data-spy-id', id);
        sectionIO.observe(el);
      }
    }

    const onScrollFrame = () => {
      scrollRafId = 0;
      updateHeaderScrollState();
      if (window.scrollY < 160) {
        applyActiveNavState(null);
      }
    };

    const onWindowScroll = () => {
      if (scrollRafId) return;
      scrollRafId = window.requestAnimationFrame(onScrollFrame);
    };
    window.addEventListener('scroll', onWindowScroll, { passive: true });
    updateHeaderScrollState();
    evaluateActiveSection();

    /* =========================================================================
       2. SUBPAGE MOBILE SHEET FOCUS TRAP & SMOOTH ANCHOR NAVIGATION
       ========================================================================= */
    const getSubpageSheetFocusables = (sheet, toggle) => {
      const links = sheet
        ? [
            ...sheet.querySelectorAll(
              '[data-sheet-link], a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
            ),
          ]
        : [];
      return toggle ? [toggle, ...links] : links;
    };

    const setSubpageMobileMenu = (open, { restoreFocus = true } = {}) => {
      const sheet = document.querySelector('[data-mobile-sheet]');
      const toggle = document.querySelector('[data-menu-toggle]');
      if (!sheet) return;

      if (open) {
        document.querySelector('[data-header]')?.classList.remove('is-hidden');
        sheet.classList.add('is-open');
        toggle?.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
        const firstLink = sheet.querySelector('[data-sheet-link], a[href]');
        firstLink?.focus();
      } else if (sheet.classList.contains('is-open')) {
        sheet.classList.remove('is-open');
        toggle?.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        if (restoreFocus) {
          toggle?.focus();
        }
      }
    };

    const closeMobileSheetIfOpen = () => {
      const sheet = document.querySelector('[data-mobile-sheet]');
      const toggle = document.querySelector('[data-menu-toggle]');
      if (sheet && sheet.classList.contains('is-open')) {
        sheet.classList.remove('is-open');
        toggle?.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    };

    const focusTargetSection = targetEl => {
      if (!targetEl) return;
      const focusCandidate =
        targetEl.querySelector('h1, h2, [data-section-heading]') || targetEl;
      if (!focusCandidate.hasAttribute('tabindex')) {
        focusCandidate.setAttribute('tabindex', '-1');
        focusCandidate.setAttribute('data-spy-focusable', 'true');
      }
      try {
        focusCandidate.focus({ preventScroll: true });
      } catch {
        focusCandidate.focus();
      }
    };

    const scrollToTargetSection = (targetEl, fullHash, cleanId) => {
      // Resolve skipped section sizes before measuring a long anchor jump.
      // Otherwise estimates can expand during smooth scrolling and move its target.
      document.documentElement.classList.add('has-anchor-navigation');
      const mqReduced =
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)');
      const shouldJumpInstantly = Boolean(mqReduced?.matches);

      const headerEl = document.querySelector('[data-header]');
      const navHeight =
        cleanId === 'main'
          ? 0
          : headerEl
          ? headerEl.getBoundingClientRect().height
          : 72;

      const rect = targetEl.getBoundingClientRect();
      const targetTop = Math.max(0, window.scrollY + rect.top - navHeight);

      window.scrollTo({
        top: targetTop,
        behavior: shouldJumpInstantly ? 'auto' : 'smooth',
      });

      if (fullHash && window.location.hash !== fullHash) {
        window.history.pushState(null, '', fullHash);
        window.dispatchEvent(new HashChangeEvent('hashchange'));
      }

      focusTargetSection(targetEl);
    };

    // Handle initial hash on mount (including #contact?service=... from service pages)
    if (window.location.hash && window.location.hash.length > 1) {
      const initialCleanId = window.location.hash.slice(1).split('?')[0];
      if (initialCleanId) {
        const initialEl = getSectionElement(initialCleanId);
        if (initialEl) {
          window.requestAnimationFrame(() => {
            scrollToTargetSection(initialEl, null, initialCleanId);
          });
        }
      }
    }

    const onDocumentClick = e => {
      if (e.button !== 0) return;

      const target = e.target;
      if (!target || typeof target.closest !== 'function') return;

      const isPlainClick = !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;

      // Close subpage mobile sheet on sheet link clicks even if Next <Link> handled navigation
      if (
        isPlainClick &&
        target.closest('[data-sheet-link]') &&
        !document.querySelector('[data-hero]')
      ) {
        setSubpageMobileMenu(false, { restoreFocus: false });
      }

      if (e.defaultPrevented) return;

      // Subpage mobile menu toggle support when HeroSection is not mounted
      const menuToggle = target.closest('[data-menu-toggle]');
      if (menuToggle && !document.querySelector('[data-hero]')) {
        const sheet = document.querySelector('[data-mobile-sheet]');
        if (sheet) {
          const nextOpen = !sheet.classList.contains('is-open');
          setSubpageMobileMenu(nextOpen, { restoreFocus: !nextOpen });
        }
        return;
      }

      if (!isPlainClick) return;

      // Handle Smooth Anchor Navigation
      const anchor = target.closest('a[href]');
      if (!anchor) return;

      const rawHref = (anchor.getAttribute('href') || '').trim();
      if (!rawHref) return;

      // Safety fallback if any #about link was clicked before enhancement
      if (rawHref === '#about') {
        e.preventDefault();
        window.location.href = '/about';
        return;
      }

      const isHashOnly = rawHref.startsWith('#') && rawHref.length > 1;
      const isRootHash =
        rawHref.startsWith('/#') &&
        rawHref.length > 2 &&
        (window.location.pathname === '/' || window.location.pathname === '');

      if (!isHashOnly && !isRootHash) return;

      const fullHash = isRootHash ? rawHref.slice(1) : rawHref; // e.g. "#contact?service=..."
      const cleanId = fullHash.slice(1).split('?')[0];
      if (!cleanId) return;

      const targetEl = getSectionElement(cleanId);
      if (!targetEl) return;

      e.preventDefault();
      closeMobileSheetIfOpen();
      scrollToTargetSection(targetEl, fullHash, cleanId);
    };

    const onDocumentKeyDown = e => {
      if (document.querySelector('[data-hero]')) return;
      const sheet = document.querySelector('[data-mobile-sheet]');
      if (!sheet || !sheet.classList.contains('is-open')) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        setSubpageMobileMenu(false, { restoreFocus: true });
        return;
      }

      if (e.key === 'Tab') {
        const toggle = document.querySelector('[data-menu-toggle]');
        const focusables = getSubpageSheetFocusables(sheet, toggle);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first || !focusables.includes(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !focusables.includes(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('click', onDocumentClick);
    document.addEventListener('keydown', onDocumentKeyDown);

    return () => {
      document.documentElement.classList.remove('has-anchor-navigation');
      if (scrollRafId) window.cancelAnimationFrame(scrollRafId);
      sectionIO?.disconnect();
      window.removeEventListener('scroll', onWindowScroll);
      document.removeEventListener('click', onDocumentClick);
      document.removeEventListener('keydown', onDocumentKeyDown);
      if (!document.querySelector('[data-hero]')) {
        closeMobileSheetIfOpen();
      }
    };
}

export default function ScrollSpyAndMotion() {
  useEffect(() => mountScrollSpyAndMotion(), []);
  return null;
}
