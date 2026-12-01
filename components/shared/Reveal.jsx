'use client';

import { useEffect, useRef, useState } from 'react';

let sharedObserver = null;
let motionListenerBound = false;
const observedCallbacks = new Map();

function cleanupIfEmpty() {
  if (observedCallbacks.size > 0) return;
  if (sharedObserver) {
    sharedObserver.disconnect();
    sharedObserver = null;
  }
}

function flushAllReveals() {
  for (const [el, onReveal] of [...observedCallbacks.entries()]) {
    observedCallbacks.delete(el);
    sharedObserver?.unobserve(el);
    onReveal();
  }
  cleanupIfEmpty();
}

function ensureSingletonMotionListeners() {
  if (motionListenerBound || typeof window === 'undefined') return;
  motionListenerBound = true;
  const mqReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  mqReduced?.addEventListener?.('change', e => {
    if (e.matches) flushAllReveals();
  });
}

function getSharedObserver() {
  if (sharedObserver || typeof IntersectionObserver === 'undefined') {
    return sharedObserver;
  }
  ensureSingletonMotionListeners();
  sharedObserver = new IntersectionObserver(
    entries => {
      for (const entry of entries) {
        if (entry.isIntersecting || entry.boundingClientRect.top <= 0) {
          const onReveal = observedCallbacks.get(entry.target);
          if (onReveal) {
            observedCallbacks.delete(entry.target);
            sharedObserver?.unobserve(entry.target);
            onReveal();
          }
        }
      }
      cleanupIfEmpty();
    },
    { threshold: 0, rootMargin: '180px 0px 100px 0px' }
  );
  return sharedObserver;
}

function unobserveElement(el) {
  if (!el) return;
  observedCallbacks.delete(el);
  sharedObserver?.unobserve(el);
  cleanupIfEmpty();
}

export default function Reveal({
  children,
  className = '',
  stagger = 0,
  delay = 0,
  style,
  as: Tag = 'div',
  ...rest
}) {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mqReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (
      !document.documentElement.classList.contains('js-reveal-ready') ||
      mqReduced?.matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      setRevealed(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < (window.innerHeight || 900) + 180 && rect.bottom > -80) {
      setRevealed(true);
      return;
    }

    const observer = getSharedObserver();
    if (!observer) {
      setRevealed(true);
      return;
    }

    let active = true;
    observedCallbacks.set(el, () => {
      if (active) setRevealed(true);
    });
    observer.observe(el);

    return () => {
      active = false;
      unobserveElement(el);
    };
  }, []);

  const staggerMs = Math.min(Math.max(0, Number(stagger) || 0) * 50, 350);
  const extraDelayMs = Math.max(0, Number(delay) || 0);
  const delayMs = staggerMs + extraDelayMs;
  const mergedStyle = delayMs
    ? style
      ? { ...style, '--reveal-delay': `${delayMs}ms` }
      : { '--reveal-delay': `${delayMs}ms` }
    : style;

  return (
    <Tag
      ref={ref}
      className={`pv-reveal${revealed ? ' is-revealed' : ''}${className ? ` ${className}` : ''}`}
      style={mergedStyle}
      {...rest}
    >
      {children}
    </Tag>
  );
}
