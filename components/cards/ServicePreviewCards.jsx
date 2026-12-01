'use client';

/* Illustrative sample data — fictional architecture nodes, roadmap milestones and canvas screens, not a client result */

const PREVIEW_CARDS_CSS = `
  :where(.pv-mini-card) {
    position: relative;
    width: 100%;
    max-width: 460px;
    min-height: 300px;
    box-sizing: border-box;
    background: rgba(12, 12, 17, 0.88);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid var(--hairline, rgba(255, 255, 255, 0.08));
    border-radius: 14px;
    box-shadow: 0 20px 46px rgba(0, 0, 0, 0.62), inset 0 1px 0 rgba(255, 255, 255, 0.08);
    overflow: hidden;
    font-family: var(--font, 'Outfit', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif);
    color: var(--text, #F4F4F8);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    user-select: none;
    -webkit-user-select: none;
    -webkit-font-smoothing: antialiased;
  }

  :where(.pv-mini-card)::before {
    content: '';
    position: absolute;
    top: 0;
    left: 12%;
    right: 12%;
    height: 1px;
    background: linear-gradient(90deg, rgba(239, 230, 255, 0), rgba(239, 230, 255, 0.28), rgba(239, 230, 255, 0));
    pointer-events: none;
  }

  :where(.pv-mini-topbar) {
    height: 36px;
    min-height: 36px;
    padding: 0 12px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  :where(.pv-mini-title-wrap) {
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
  }

  :where(.pv-mini-brand-dot) {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: radial-gradient(circle at 35% 35%, #EFE6FF 0%, #B9A6FF 70%);
    box-shadow: 0 0 8px rgba(185, 166, 255, 0.5);
    flex-shrink: 0;
  }

  :where(.pv-mini-title) {
    font-size: 11.5px;
    font-weight: 600;
    color: #F4F4F8;
    letter-spacing: -0.01em;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  :where(.pv-mini-badges) {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
  }

  :where(.pv-mini-pill) {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    height: 20px;
    padding: 0 7px;
    border-radius: 999px;
    font-size: 10px;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  :where(.pv-mini-pill--emerald) {
    background: rgba(52, 211, 153, 0.14);
    border: 1px solid rgba(52, 211, 153, 0.28);
    color: #34D399;
  }

  :where(.pv-mini-pill--lavender) {
    background: rgba(185, 166, 255, 0.12);
    border: 1px solid rgba(239, 230, 255, 0.22);
    color: #EFE6FF;
  }

  :where(.pv-mini-pill--neutral) {
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.08);
    color: #A9A9BC;
  }

  :where(.pv-mini-dot) {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: currentColor;
  }

  /* =========================================================================
     1. ARCHITECTURE PREVIEW CARD
     ========================================================================= */
  :where(.pv-arch-body) {
    position: relative;
    padding: 9px 12px 9px;
    display: flex;
    flex-direction: column;
    gap: 7px;
    flex: 1;
    justify-content: space-between;
  }

  :where(.pv-arch-stage) {
    position: relative;
    border-radius: 10px;
    background:
      radial-gradient(ellipse 60% 70% at 50% 50%, rgba(185, 166, 255, 0.08), transparent 72%),
      rgba(255, 255, 255, 0.018);
    border: 1px solid rgba(255, 255, 255, 0.06);
    padding: 8px 10px;
    min-height: 132px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  :where(.pv-arch-wires) {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 1;
  }

  :where(.pv-arch-wire-base) {
    fill: none;
    stroke: rgba(255, 255, 255, 0.11);
    stroke-width: 1.35;
  }

  :where(.pv-arch-wire-pulse) {
    fill: none;
    stroke: #EFE6FF;
    stroke-width: 1.65;
    stroke-linecap: round;
    stroke-dasharray: 24 140;
    stroke-dashoffset: 164;
    animation: pvArchPulse 3.2s linear infinite;
  }

  :where(.pv-arch-wire-pulse--delayed) {
    stroke: #B9A6FF;
    animation-delay: -1.6s;
  }

  :where(.pv-mini-card.is-paused .pv-arch-wire-pulse),
  :where(.pv-mini-card[data-paused="true"] .pv-arch-wire-pulse) {
    animation-play-state: paused;
  }

  @keyframes pvArchPulse {
    0% {
      stroke-dashoffset: 164;
    }
    100% {
      stroke-dashoffset: 0;
    }
  }

  :where(.pv-arch-grid) {
    position: relative;
    z-index: 2;
    width: 100%;
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr;
    gap: 8px;
    align-items: center;
  }

  :where(.pv-arch-col) {
    display: flex;
    flex-direction: column;
    gap: 10px;
    align-items: stretch;
  }

  :where(.pv-arch-node) {
    background: rgba(12, 12, 17, 0.94);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 8px;
    padding: 7px 8px;
    display: flex;
    flex-direction: column;
    gap: 3px;
    box-shadow: 0 6px 14px rgba(0, 0, 0, 0.45);
  }

  :where(.pv-arch-node--core) {
    border-color: rgba(239, 230, 255, 0.34);
    background: linear-gradient(180deg, #1b1728 0%, #0d0c13 100%);
    box-shadow: 0 8px 18px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(239, 230, 255, 0.2);
  }

  :where(.pv-arch-node-head) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 4px;
  }

  :where(.pv-arch-node-tag) {
    font-size: 9px;
    font-weight: 500;
    color: #9A9AAE;
    letter-spacing: 0.01em;
    font-variant-numeric: tabular-nums;
  }

  :where(.pv-arch-node-dot) {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: #34D399;
    flex-shrink: 0;
  }

  :where(.pv-arch-node-dot--lavender) {
    background: #B9A6FF;
  }

  :where(.pv-arch-node-title) {
    font-size: 10.5px;
    font-weight: 600;
    color: #F4F4F8;
    line-height: 1.25;
    letter-spacing: -0.01em;
  }

  :where(.pv-arch-events) {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }

  :where(.pv-arch-event) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 5px 8px;
    border-radius: 7px;
    background: rgba(255, 255, 255, 0.025);
    border: 1px solid rgba(255, 255, 255, 0.06);
    font-size: 10px;
    color: #A9A9BC;
    font-variant-numeric: tabular-nums;
  }

  :where(.pv-arch-event-left) {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  :where(.pv-arch-event-status) {
    color: #34D399;
    font-weight: 500;
    flex-shrink: 0;
  }

  /* =========================================================================
     2. ROADMAP PREVIEW CARD
     ========================================================================= */
  :where(.pv-roadmap-body) {
    padding: 10px 12px 11px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    flex: 1;
    justify-content: space-between;
  }

  :where(.pv-roadmap-timeline) {
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 9px;
    padding: 8px 10px;
    display: flex;
    flex-direction: column;
    gap: 7px;
  }

  :where(.pv-roadmap-scale) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 9.5px;
    color: #9A9AAE;
    font-variant-numeric: tabular-nums;
    padding-bottom: 2px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  }

  :where(.pv-roadmap-bars) {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  :where(.pv-roadmap-row) {
    display: grid;
    grid-template-columns: 118px 1fr 42px;
    align-items: center;
    gap: 8px;
    font-size: 10px;
  }

  :where(.pv-roadmap-label) {
    color: #F4F4F8;
    font-weight: 500;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  :where(.pv-roadmap-track) {
    position: relative;
    height: 7px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.05);
    overflow: hidden;
  }

  :where(.pv-roadmap-fill) {
    position: absolute;
    top: 0;
    bottom: 0;
    border-radius: 999px;
    background: linear-gradient(90deg, #B9A6FF 0%, #EFE6FF 100%);
  }

  :where(.pv-roadmap-fill--done) {
    background: linear-gradient(90deg, rgba(52, 211, 153, 0.75) 0%, #34D399 100%);
  }

  :where(.pv-roadmap-fill--active) {
    animation: pvRoadmapBreath 2.8s ease-in-out infinite;
  }

  :where(.pv-mini-card.is-paused .pv-roadmap-fill--active),
  :where(.pv-mini-card[data-paused="true"] .pv-roadmap-fill--active) {
    animation-play-state: paused;
  }

  @keyframes pvRoadmapBreath {
    0%, 100% {
      opacity: 0.82;
    }
    50% {
      opacity: 1;
    }
  }

  :where(.pv-roadmap-wk) {
    text-align: right;
    color: #9A9AAE;
    font-size: 9.5px;
    font-variant-numeric: tabular-nums;
  }

  :where(.pv-roadmap-checklist) {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 6px;
  }

  :where(.pv-roadmap-check-item) {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 6px 8px;
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.025);
    border: 1px solid rgba(255, 255, 255, 0.06);
    font-size: 10px;
    color: #F4F4F8;
  }

  :where(.pv-roadmap-check-icon) {
    width: 14px;
    height: 14px;
    border-radius: 4px;
    background: rgba(52, 211, 153, 0.16);
    border: 1px solid rgba(52, 211, 153, 0.4);
    color: #34D399;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  :where(.pv-roadmap-check-icon svg) {
    width: 9px;
    height: 9px;
  }

  :where(.pv-roadmap-check-text) {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* =========================================================================
     3. DESIGN CANVAS PREVIEW CARD
     ========================================================================= */
  :where(.pv-canvas-swatches) {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 2px 5px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.07);
  }

  :where(.pv-canvas-swatch) {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    border: 1px solid rgba(255, 255, 255, 0.24);
  }

  :where(.pv-canvas-workspace) {
    display: grid;
    grid-template-columns: 112px 1fr;
    flex: 1;
    min-height: 262px;
  }

  :where(.pv-canvas-rail) {
    border-right: 1px solid rgba(255, 255, 255, 0.06);
    background: rgba(255, 255, 255, 0.015);
    padding: 9px 8px;
    display: flex;
    flex-direction: column;
    gap: 5px;
  }

  :where(.pv-canvas-rail-heading) {
    font-size: 9.5px;
    font-weight: 600;
    color: #9A9AAE;
    padding: 0 4px 3px;
    letter-spacing: 0.01em;
  }

  :where(.pv-canvas-layer) {
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 5px 6px;
    border-radius: 6px;
    font-size: 9.5px;
    color: #A9A9BC;
    background: transparent;
    border: 1px solid transparent;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  :where(.pv-canvas-layer--active) {
    background: rgba(185, 166, 255, 0.14);
    border-color: rgba(239, 230, 255, 0.24);
    color: #EFE6FF;
    font-weight: 500;
  }

  :where(.pv-canvas-layer-glyph) {
    width: 7px;
    height: 7px;
    border-radius: 2px;
    border: 1.2px solid currentColor;
    flex-shrink: 0;
  }

  :where(.pv-canvas-board) {
    position: relative;
    padding: 12px;
    background:
      radial-gradient(rgba(255, 255, 255, 0.07) 1px, transparent 1px),
      rgba(5, 5, 7, 0.55);
    background-size: 14px 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    overflow: hidden;
  }

  :where(.pv-canvas-connector) {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 1;
  }

  :where(.pv-canvas-frame) {
    position: relative;
    z-index: 2;
    flex: 1;
    min-width: 0;
    background: rgba(12, 12, 17, 0.95);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 9px;
    padding: 8px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.5);
  }

  :where(.pv-canvas-frame--selected) {
    border-color: rgba(185, 166, 255, 0.5);
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(185, 166, 255, 0.2);
  }

  :where(.pv-canvas-frame-label) {
    font-size: 9px;
    font-weight: 500;
    color: #A9A9BC;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  :where(.pv-canvas-mock-card) {
    padding: 6px;
    border-radius: 6px;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.07);
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  :where(.pv-canvas-mock-line) {
    height: 5px;
    border-radius: 3px;
    background: rgba(244, 244, 248, 0.75);
    width: 68%;
  }

  :where(.pv-canvas-mock-line--muted) {
    background: rgba(154, 154, 174, 0.4);
    width: 48%;
  }

  :where(.pv-canvas-mock-btn) {
    margin-top: 2px;
    height: 18px;
    border-radius: 5px;
    background: rgba(185, 166, 255, 0.2);
    border: 1px solid rgba(239, 230, 255, 0.36);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 8.5px;
    font-weight: 600;
    color: #EFE6FF;
  }

  :where(.pv-canvas-mock-btn--emerald) {
    background: rgba(52, 211, 153, 0.16);
    border-color: rgba(52, 211, 153, 0.4);
    color: #34D399;
  }

  :where(.pv-canvas-cursor) {
    position: absolute;
    z-index: 4;
    display: inline-flex;
    align-items: center;
    gap: 3px;
    pointer-events: none;
    will-change: transform;
  }

  :where(.pv-canvas-cursor svg) {
    width: 11px;
    height: 11px;
    flex-shrink: 0;
    filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.6));
  }

  :where(.pv-canvas-cursor-pill) {
    padding: 1.5px 6px;
    border-radius: 999px;
    font-size: 8.5px;
    font-weight: 600;
    line-height: 1.25;
    white-space: nowrap;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.45);
  }

  :where(.pv-canvas-cursor--design) {
    top: 26%;
    left: 24%;
    color: #B9A6FF;
    animation: pvCursorDriftDesign 7s ease-in-out infinite;
  }

  :where(.pv-canvas-cursor--design .pv-canvas-cursor-pill) {
    background: #B9A6FF;
    color: #050507;
  }

  :where(.pv-canvas-cursor--dev) {
    bottom: 18%;
    right: 12%;
    color: #34D399;
    animation: pvCursorDriftDev 8s ease-in-out infinite;
  }

  :where(.pv-canvas-cursor--dev .pv-canvas-cursor-pill) {
    background: #34D399;
    color: #050507;
  }

  :where(.pv-mini-card.is-paused .pv-canvas-cursor),
  :where(.pv-mini-card[data-paused="true"] .pv-canvas-cursor) {
    animation-play-state: paused;
  }

  @keyframes pvCursorDriftDesign {
    0%, 100% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(26px, 14px, 0);
    }
  }

  @keyframes pvCursorDriftDev {
    0%, 100% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-24px, -12px, 0);
    }
  }

  /* =========================================================================
     4. SEO DISCOVERY PREVIEW CARD
     ========================================================================= */
  :where(.pv-seo-body) {
    padding: 10px 12px 11px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex: 1;
    justify-content: space-between;
  }

  :where(.pv-seo-query-bar) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 6px 9px;
    border-radius: 8px;
    background: rgba(5, 5, 7, 0.72);
    border: 1px solid rgba(185, 166, 255, 0.26);
    box-shadow: inset 0 1px 0 rgba(239, 230, 255, 0.08);
  }

  :where(.pv-seo-query-left) {
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
  }

  :where(.pv-seo-search-icon) {
    width: 12px;
    height: 12px;
    color: #B9A6FF;
    flex-shrink: 0;
  }

  :where(.pv-seo-query-text) {
    font-size: 10.5px;
    font-weight: 500;
    color: #F4F4F8;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  :where(.pv-seo-intent-tag) {
    font-size: 9px;
    font-weight: 600;
    color: #EFE6FF;
    background: rgba(185, 166, 255, 0.16);
    border: 1px solid rgba(239, 230, 255, 0.24);
    border-radius: 999px;
    padding: 1.5px 6px;
    flex-shrink: 0;
  }

  :where(.pv-seo-health-row) {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
  }

  :where(.pv-seo-health-badge) {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 3px 7px;
    border-radius: 6px;
    background: rgba(52, 211, 153, 0.1);
    border: 1px solid rgba(52, 211, 153, 0.26);
    color: #34D399;
    font-size: 9.5px;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
  }

  :where(.pv-seo-serp-card) {
    border-radius: 9px;
    background:
      linear-gradient(180deg, rgba(185, 166, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%);
    border: 1px solid rgba(239, 230, 255, 0.2);
    padding: 9px 10px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  :where(.pv-seo-serp-crumb) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    font-size: 9px;
    color: #A9A9BC;
    font-variant-numeric: tabular-nums;
  }

  :where(.pv-seo-serp-rank) {
    color: #34D399;
    font-weight: 600;
  }

  :where(.pv-seo-serp-title) {
    font-size: 11px;
    font-weight: 600;
    color: #EFE6FF;
    line-height: 1.28;
  }

  :where(.pv-seo-serp-snippet) {
    font-size: 9.5px;
    line-height: 1.4;
    color: #9A9AAE;
  }

  :where(.pv-seo-serp-rich) {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-top: 2px;
  }

  :where(.pv-seo-serp-chip) {
    font-size: 8.5px;
    color: #EFE6FF;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.09);
    border-radius: 4px;
    padding: 1.5px 5px;
  }

  :where(.pv-seo-signal-bar) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    padding: 5px 8px;
    border-radius: 7px;
    background: rgba(255, 255, 255, 0.025);
    border: 1px solid rgba(255, 255, 255, 0.06);
    font-size: 9.5px;
    color: #A9A9BC;
  }

  :where(.pv-seo-signal-pulse) {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    color: #34D399;
    font-weight: 600;
    animation: pvRoadmapBreath 2.8s ease-in-out infinite;
  }

  /* =========================================================================
     5. CAMPAIGN LAB PREVIEW CARD (GOOGLE ADS + META ADS)
     ========================================================================= */
  :where(.pv-campaign-body) {
    padding: 10px 12px 11px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex: 1;
    justify-content: space-between;
  }

  :where(.pv-campaign-channels) {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
    flex: 1;
  }

  :where(.pv-campaign-channel) {
    border-radius: 9px;
    background: rgba(255, 255, 255, 0.025);
    border: 1px solid rgba(255, 255, 255, 0.08);
    padding: 8px 9px;
    display: flex;
    flex-direction: column;
    gap: 5px;
  }

  :where(.pv-campaign-channel--google) {
    border-color: rgba(185, 166, 255, 0.28);
    background: linear-gradient(180deg, rgba(185, 166, 255, 0.1) 0%, rgba(12, 12, 17, 0.92) 100%);
  }

  :where(.pv-campaign-channel--meta) {
    border-color: rgba(52, 211, 153, 0.26);
    background: linear-gradient(180deg, rgba(52, 211, 153, 0.08) 0%, rgba(12, 12, 17, 0.92) 100%);
  }

  :where(.pv-campaign-ch-head) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 4px;
    font-size: 9.5px;
    font-weight: 600;
    color: #F4F4F8;
  }

  :where(.pv-campaign-ch-sub) {
    font-size: 8.5px;
    font-weight: 500;
    color: #B9A6FF;
    background: rgba(185, 166, 255, 0.14);
    border-radius: 4px;
    padding: 1.5px 5px;
    align-self: flex-start;
  }

  :where(.pv-campaign-ch-sub--emerald) {
    color: #34D399;
    background: rgba(52, 211, 153, 0.14);
  }

  :where(.pv-campaign-ad-preview) {
    border-radius: 6px;
    background: rgba(5, 5, 7, 0.65);
    border: 1px solid rgba(255, 255, 255, 0.06);
    padding: 6px 7px;
    display: flex;
    flex-direction: column;
    gap: 3px;
    flex: 1;
  }

  :where(.pv-campaign-ad-title) {
    font-size: 9.5px;
    font-weight: 600;
    color: #EFE6FF;
    line-height: 1.25;
  }

  :where(.pv-campaign-ad-copy) {
    font-size: 8.5px;
    color: #9A9AAE;
    line-height: 1.35;
  }

  :where(.pv-campaign-funnel) {
    position: relative;
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.025);
    border: 1px solid rgba(255, 255, 255, 0.08);
    padding: 7px 9px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    font-size: 9.5px;
  }

  :where(.pv-campaign-route) {
    display: flex;
    align-items: center;
    gap: 6px;
    color: #EFE6FF;
    font-weight: 600;
    min-width: 0;
  }

  :where(.pv-campaign-capi-pill) {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(52, 211, 153, 0.14);
    border: 1px solid rgba(52, 211, 153, 0.34);
    color: #34D399;
    font-size: 9px;
    font-weight: 600;
    flex-shrink: 0;
  }

  :where(.pv-mini-card.is-paused .pv-seo-signal-pulse),
  :where(.pv-mini-card[data-paused="true"] .pv-seo-signal-pulse) {
    animation-play-state: paused;
  }

  :where(.pv-mini-photo-strip) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 9px;
    padding: 6px 8px;
    border-radius: 9px;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.08);
  }

  :where(.pv-mini-photo-left) {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }

  :where(.pv-mini-thumb) {
    width: 54px;
    height: 34px;
    border-radius: 6px;
    object-fit: cover;
    border: 1px solid rgba(255, 255, 255, 0.12);
    flex-shrink: 0;
    display: block;
  }

  :where(.pv-mini-photo-copy) {
    display: flex;
    flex-direction: column;
    gap: 1.5px;
    min-width: 0;
  }

  :where(.pv-mini-photo-title) {
    font-size: 10px;
    font-weight: 600;
    color: #F4F4F8;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  :where(.pv-mini-photo-sub) {
    font-size: 9px;
    color: #9A9AAE;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  :where(.pv-mini-avatar-stack) {
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
  }

  :where(.pv-mini-avatar) {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    object-fit: cover;
    border: 1.5px solid #0c0c11;
    display: block;
    flex-shrink: 0;
  }

  :where(.pv-mini-avatar + .pv-mini-avatar) {
    margin-left: -6px;
  }

  :where(.pv-canvas-shot) {
    width: 100%;
    height: 62px;
    border-radius: 6px;
    object-fit: cover;
    border: 1px solid rgba(255, 255, 255, 0.1);
    display: block;
  }

  :where(.pv-canvas-card-title) {
    font-size: 9.5px;
    font-weight: 600;
    color: #F4F4F8;
    line-height: 1.2;
  }

  :where(.pv-canvas-card-meta) {
    font-size: 8.5px;
    color: #9A9AAE;
    line-height: 1.2;
  }

  :where(.pv-seo-serp-split) {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 72px;
    gap: 9px;
    align-items: center;
  }

  :where(.pv-seo-serp-thumb) {
    width: 72px;
    height: 58px;
    border-radius: 7px;
    object-fit: cover;
    border: 1px solid rgba(255, 255, 255, 0.12);
    display: block;
  }

  :where(.pv-campaign-shot) {
    width: 100%;
    height: 58px;
    border-radius: 5px;
    object-fit: cover;
    border: 1px solid rgba(255, 255, 255, 0.1);
    display: block;
    margin-bottom: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    :where(.pv-arch-wire-pulse),
    :where(.pv-roadmap-fill--active),
    :where(.pv-canvas-cursor),
    :where(.pv-seo-signal-pulse) {
      animation: none !important;
    }
  }
`;

function PreviewCardStyles() {
  return (
    <style href="pv-mini-cards" precedence="default">
      {PREVIEW_CARDS_CSS}
    </style>
  );
}

export function ArchitecturePreviewCard({ paused = false }) {
  return (
    <div
      className={`pv-mini-card pv-card-architecture${paused ? ' is-paused' : ''}`}
      data-paused={paused ? 'true' : 'false'}
      aria-hidden="true"
    >
      <PreviewCardStyles />
      {/* Illustrative sample data — fictional architecture metrics and nodes, not a client result */}
      <header className="pv-mini-topbar">
        <div className="pv-mini-title-wrap">
          <span className="pv-mini-brand-dot" />
          <span className="pv-mini-title">Core platform architecture</span>
        </div>
        <div className="pv-mini-badges">
          <span className="pv-mini-pill pv-mini-pill--emerald">
            <span className="pv-mini-dot" />
            <span>99.98% uptime</span>
          </span>
          <span className="pv-mini-pill pv-mini-pill--neutral">Production</span>
        </div>
      </header>

      <div className="pv-arch-body">
        <div className="pv-mini-photo-strip">
          <div className="pv-mini-photo-left">
            <img
              src="/services/media/thumb-ops.webp"
              alt=""
              width={54}
              height={34}
              loading="lazy"
              decoding="async"
              className="pv-mini-thumb"
            />
            <div className="pv-mini-photo-copy">
              <span className="pv-mini-photo-title">Operations &amp; dispatch hub</span>
              <span className="pv-mini-photo-sub">Multi-tenant RBAC · 2-way ERP sync</span>
            </div>
          </div>
          <div className="pv-mini-avatar-stack">
            <img
              src="/services/media/avatar-marcus.webp"
              alt=""
              width={20}
              height={20}
              loading="lazy"
              decoding="async"
              className="pv-mini-avatar"
            />
            <img
              src="/services/media/avatar-nora.webp"
              alt=""
              width={20}
              height={20}
              loading="lazy"
              decoding="async"
              className="pv-mini-avatar"
            />
          </div>
        </div>

        <div className="pv-arch-stage">
          <svg
            className="pv-arch-wires"
            viewBox="0 0 420 160"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* Base connector tracks */}
            <path
              className="pv-arch-wire-base"
              d="M 96 46 C 118 46, 118 80, 140 80 M 96 114 C 118 114, 118 80, 140 80 M 208 80 L 236 80 M 304 80 C 324 80, 324 46, 344 46 M 304 80 C 324 80, 324 114, 344 114"
            />
            {/* Animated data pulses */}
            <path
              className="pv-arch-wire-pulse"
              d="M 96 46 C 118 46, 118 80, 140 80 L 236 80 C 324 80, 324 46, 344 46"
            />
            <path
              className="pv-arch-wire-pulse pv-arch-wire-pulse--delayed"
              d="M 96 114 C 118 114, 118 80, 140 80 L 236 80 C 324 80, 324 114, 344 114"
            />
          </svg>

          <div className="pv-arch-grid">
            <div className="pv-arch-col">
              <div className="pv-arch-node">
                <div className="pv-arch-node-head">
                  <span className="pv-arch-node-tag">Edge UI</span>
                  <span className="pv-arch-node-dot" />
                </div>
                <div className="pv-arch-node-title">Client portal</div>
              </div>
              <div className="pv-arch-node">
                <div className="pv-arch-node-head">
                  <span className="pv-arch-node-tag">Back office</span>
                  <span className="pv-arch-node-dot" />
                </div>
                <div className="pv-arch-node-title">Internal ops UI</div>
              </div>
            </div>

            <div className="pv-arch-col">
              <div className="pv-arch-node pv-arch-node--core">
                <div className="pv-arch-node-head">
                  <span className="pv-arch-node-tag">RBAC · TLS</span>
                  <span className="pv-arch-node-dot pv-arch-node-dot--lavender" />
                </div>
                <div className="pv-arch-node-title">API gateway &amp; auth</div>
              </div>
            </div>

            <div className="pv-arch-col">
              <div className="pv-arch-node pv-arch-node--core">
                <div className="pv-arch-node-head">
                  <span className="pv-arch-node-tag">Queue · Workers</span>
                  <span className="pv-arch-node-dot pv-arch-node-dot--lavender" />
                </div>
                <div className="pv-arch-node-title">Workflow engine</div>
              </div>
            </div>

            <div className="pv-arch-col">
              <div className="pv-arch-node">
                <div className="pv-arch-node-head">
                  <span className="pv-arch-node-tag">2-way sync</span>
                  <span className="pv-arch-node-dot" />
                </div>
                <div className="pv-arch-node-title">ERP / Billing sync</div>
              </div>
              <div className="pv-arch-node">
                <div className="pv-arch-node-head">
                  <span className="pv-arch-node-tag">Primary DB</span>
                  <span className="pv-arch-node-dot" />
                </div>
                <div className="pv-arch-node-title">Postgres cluster</div>
              </div>
            </div>
          </div>
        </div>

        <div className="pv-arch-events">
          <div className="pv-arch-event">
            <span className="pv-arch-event-left">
              <span className="pv-arch-node-dot" />
              <span>Webhook verified · Order #4821 synced · 42ms</span>
            </span>
            <span className="pv-arch-event-status">200 OK</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const ROADMAP_MILESTONES = [
  { label: 'Scope & core flows', weeks: 'Wk 1–2', left: '0%', width: '32%', status: 'done' },
  { label: 'Auth & data model', weeks: 'Wk 2–3', left: '22%', width: '34%', status: 'done' },
  { label: 'Core product loop', weeks: 'Wk 3–5', left: '44%', width: '38%', status: 'active' },
  { label: 'Pilot release', weeks: 'Wk 5–6', left: '72%', width: '28%', status: 'active' },
];

const ROADMAP_CHECKS = [
  'Core user journey tested',
  'Stripe billing webhook live',
  'Production telemetry active',
  'Pilot onboarding ready',
];

export function RoadmapPreviewCard({ paused = false }) {
  return (
    <div
      className={`pv-mini-card pv-card-roadmap${paused ? ' is-paused' : ''}`}
      data-paused={paused ? 'true' : 'false'}
      aria-hidden="true"
    >
      <PreviewCardStyles />
      {/* Illustrative sample data — fictional MVP milestones and checklist, not a client result */}
      <header className="pv-mini-topbar">
        <div className="pv-mini-title-wrap">
          <span className="pv-mini-brand-dot" />
          <span className="pv-mini-title">MVP launch tracker</span>
        </div>
        <div className="pv-mini-badges">
          <span className="pv-mini-pill pv-mini-pill--lavender">Scope locked · 6 weeks</span>
        </div>
      </header>

      <div className="pv-roadmap-body">
        <div className="pv-mini-photo-strip">
          <div className="pv-mini-photo-left">
            <img
              src="/services/media/thumb-mvp.webp"
              alt=""
              width={54}
              height={34}
              loading="lazy"
              decoding="async"
              className="pv-mini-thumb"
            />
            <div className="pv-mini-photo-copy">
              <span className="pv-mini-photo-title">Founder sprint &amp; pilot cohort</span>
              <span className="pv-mini-photo-sub">Core loop verified · Ready for first users</span>
            </div>
          </div>
          <div className="pv-mini-avatar-stack">
            <img
              src="/services/media/avatar-nora.webp"
              alt=""
              width={20}
              height={20}
              loading="lazy"
              decoding="async"
              className="pv-mini-avatar"
            />
            <img
              src="/services/media/avatar-marcus.webp"
              alt=""
              width={20}
              height={20}
              loading="lazy"
              decoding="async"
              className="pv-mini-avatar"
            />
            <img
              src="/services/media/avatar-elena.webp"
              alt=""
              width={20}
              height={20}
              loading="lazy"
              decoding="async"
              className="pv-mini-avatar"
            />
          </div>
        </div>

        <div className="pv-roadmap-timeline">
          <div className="pv-roadmap-scale">
            <span>Week 1</span>
            <span>Week 2</span>
            <span>Week 3</span>
            <span>Week 4</span>
            <span>Week 5</span>
            <span>Launch</span>
          </div>

          <div className="pv-roadmap-bars">
            {ROADMAP_MILESTONES.map(item => (
              <div key={item.label} className="pv-roadmap-row">
                <span className="pv-roadmap-label">{item.label}</span>
                <div className="pv-roadmap-track">
                  <span
                    className={`pv-roadmap-fill ${
                      item.status === 'done'
                        ? 'pv-roadmap-fill--done'
                        : 'pv-roadmap-fill--active'
                    }`}
                    style={{ left: item.left, width: item.width }}
                  />
                </div>
                <span className="pv-roadmap-wk">{item.weeks}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pv-roadmap-checklist">
          {ROADMAP_CHECKS.map(check => (
            <div key={check} className="pv-roadmap-check-item">
              <span className="pv-roadmap-check-icon">
                <svg viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path
                    d="M2.2 6.2L4.8 8.8L9.8 3.2"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="pv-roadmap-check-text">{check}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const CANVAS_LAYERS = [
  { label: 'Button / Primary', active: true },
  { label: 'Input / Validated', active: false },
  { label: 'Modal / Sheet', active: false },
  { label: 'Card / Metric', active: false },
];

export function DesignCanvasPreviewCard({ paused = false }) {
  return (
    <div
      className={`pv-mini-card pv-card-canvas${paused ? ' is-paused' : ''}`}
      data-paused={paused ? 'true' : 'false'}
      aria-hidden="true"
    >
      <PreviewCardStyles />
      {/* Illustrative sample data — fictional design canvas and multiplayer cursors, not a client result */}
      <header className="pv-mini-topbar">
        <div className="pv-mini-title-wrap">
          <span className="pv-mini-brand-dot" />
          <span className="pv-mini-title">Checkout flow · v2.4</span>
        </div>
        <div className="pv-mini-badges">
          <span className="pv-canvas-swatches">
            <span
              className="pv-canvas-swatch"
              style={{ backgroundColor: '#050507' }}
              title="#050507"
            />
            <span
              className="pv-canvas-swatch"
              style={{ backgroundColor: '#EFE6FF' }}
              title="#EFE6FF"
            />
            <span
              className="pv-canvas-swatch"
              style={{ backgroundColor: '#B9A6FF' }}
              title="#B9A6FF"
            />
          </span>
          <span className="pv-mini-pill pv-mini-pill--neutral">100%</span>
        </div>
      </header>

      <div className="pv-canvas-workspace">
        <aside className="pv-canvas-rail">
          <div className="pv-canvas-rail-heading">Components</div>
          {CANVAS_LAYERS.map(layer => (
            <div
              key={layer.label}
              className={`pv-canvas-layer${layer.active ? ' pv-canvas-layer--active' : ''}`}
            >
              <span className="pv-canvas-layer-glyph" />
              <span>{layer.label}</span>
            </div>
          ))}
        </aside>

        <div className="pv-canvas-board">
          <svg
            className="pv-canvas-connector"
            viewBox="0 0 320 220"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M 148 110 C 160 110, 160 110, 172 110"
              stroke="#B9A6FF"
              strokeWidth="1.5"
              strokeDasharray="3 3"
              fill="none"
            />
            <circle cx="148" cy="110" r="3" fill="#EFE6FF" />
            <circle cx="172" cy="110" r="3" fill="#34D399" />
          </svg>

          <div className="pv-canvas-frame pv-canvas-frame--selected">
            <div className="pv-canvas-frame-label">01 · Plan selection</div>
            <img
              src="/services/media/thumb-studio.webp"
              alt=""
              width={120}
              height={62}
              loading="lazy"
              decoding="async"
              className="pv-canvas-shot"
            />
            <div className="pv-canvas-mock-card">
              <span className="pv-canvas-card-title">Studio Membership</span>
              <span className="pv-canvas-card-meta">Priority booking · Synced</span>
            </div>
            <div className="pv-canvas-mock-btn">Continue</div>
          </div>

          <div className="pv-canvas-frame">
            <div className="pv-canvas-frame-label">02 · Instant confirmation</div>
            <img
              src="/services/media/product-ad.webp"
              alt=""
              width={120}
              height={62}
              loading="lazy"
              decoding="async"
              className="pv-canvas-shot"
            />
            <div className="pv-canvas-mock-card">
              <span className="pv-canvas-card-title">Session Locked · 10:30</span>
              <span className="pv-canvas-card-meta">Wallet pass delivered</span>
            </div>
            <div className="pv-canvas-mock-btn pv-canvas-mock-btn--emerald">Confirmed</div>
          </div>

          {/* Multiplayer cursor 1: Maya · Design */}
          <div className="pv-canvas-cursor pv-canvas-cursor--design">
            <svg viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path
                d="M1.5 1.5L10.2 5.1L6.1 6.5L4.7 10.6L1.5 1.5Z"
                fill="#B9A6FF"
                stroke="#050507"
                strokeWidth="1"
              />
            </svg>
            <span className="pv-canvas-cursor-pill">Maya · Design</span>
          </div>

          {/* Multiplayer cursor 2: Dev handoff */}
          <div className="pv-canvas-cursor pv-canvas-cursor--dev">
            <svg viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path
                d="M1.5 1.5L10.2 5.1L6.1 6.5L4.7 10.6L1.5 1.5Z"
                fill="#34D399"
                stroke="#050507"
                strokeWidth="1"
              />
            </svg>
            <span className="pv-canvas-cursor-pill">Dev handoff</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const SEO_HEALTH_BADGES = [
  'JSON-LD Verified',
  'Core Web Vitals: Pass',
  'Canonical: Indexed',
];

export function SeoPreviewCard({ paused = false }) {
  return (
    <div
      className={`pv-mini-card pv-card-seo${paused ? ' is-paused' : ''}`}
      data-paused={paused ? 'true' : 'false'}
      aria-hidden="true"
    >
      <PreviewCardStyles />
      {/* Illustrative sample data — fictional search inspector & SERP preview, not a client result */}
      <header className="pv-mini-topbar">
        <div className="pv-mini-title-wrap">
          <span className="pv-mini-brand-dot" />
          <span className="pv-mini-title">Search Discovery &amp; Technical SEO</span>
        </div>
        <div className="pv-mini-badges">
          <span className="pv-mini-pill pv-mini-pill--emerald">
            <span className="pv-mini-dot" />
            <span>Indexable</span>
          </span>
        </div>
      </header>

      <div className="pv-seo-body">
        <div className="pv-seo-query-bar">
          <div className="pv-seo-query-left">
            <svg
              className="pv-seo-search-icon"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="7"
                cy="7"
                r="4.75"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="M10.6 10.6L14 14"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            <span className="pv-seo-query-text">
              &quot;custom workflow software &amp; automation&quot;
            </span>
          </div>
          <span className="pv-seo-intent-tag">Commercial intent</span>
        </div>

        <div className="pv-seo-health-row">
          {SEO_HEALTH_BADGES.map(badge => (
            <span key={badge} className="pv-seo-health-badge">
              <span className="pv-mini-dot" />
              <span>{badge}</span>
            </span>
          ))}
        </div>

        <div className="pv-seo-serp-card">
          <div className="pv-seo-serp-crumb">
            <span>projekts.vision › services › custom-software-development</span>
            <span className="pv-seo-serp-rank">Top organic result</span>
          </div>
          <div className="pv-seo-serp-split">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: 0 }}>
              <div className="pv-seo-serp-title">
                Custom Software &amp; AI Workflow Automation | Projekts Vision
              </div>
              <div className="pv-seo-serp-snippet">
                Architecture, internal portals, two-way API integrations and human-in-the-loop AI workflows built around how your team runs.
              </div>
            </div>
            <img
              src="/services/media/thumb-storefront.webp"
              alt=""
              width={72}
              height={58}
              loading="lazy"
              decoding="async"
              className="pv-seo-serp-thumb"
            />
          </div>
          <div className="pv-seo-serp-rich">
            <span className="pv-seo-serp-chip">Service Schema</span>
            <span className="pv-seo-serp-chip">FAQPage Rich Result</span>
            <span className="pv-seo-serp-chip">LCP 0.9s</span>
          </div>
        </div>

        <div className="pv-seo-signal-bar">
          <span>Crawl › Semantic HTML › Internal Links › Search Console</span>
          <span className="pv-seo-signal-pulse">
            <span className="pv-mini-dot" />
            <span>Organic visibility active</span>
          </span>
        </div>
      </div>
    </div>
  );
}

export function CampaignLabPreviewCard({ paused = false }) {
  return (
    <div
      className={`pv-mini-card pv-card-campaign${paused ? ' is-paused' : ''}`}
      data-paused={paused ? 'true' : 'false'}
      aria-hidden="true"
    >
      <PreviewCardStyles />
      {/* Illustrative sample data — fictional Google & Meta campaign structure, not a client result */}
      <header className="pv-mini-topbar">
        <div className="pv-mini-title-wrap">
          <span className="pv-mini-brand-dot" />
          <span className="pv-mini-title">Google Ads &amp; Meta Ads Campaign Lab</span>
        </div>
        <div className="pv-mini-badges">
          <span className="pv-mini-pill pv-mini-pill--lavender">Dual-channel</span>
          <span className="pv-mini-pill pv-mini-pill--emerald">
            <span className="pv-mini-dot" />
            <span>CAPI + GA4</span>
          </span>
        </div>
      </header>

      <div className="pv-campaign-body">
        <div className="pv-campaign-channels">
          <div className="pv-campaign-channel pv-campaign-channel--google">
            <div className="pv-campaign-ch-head">
              <span>Google Search · Intent Capture</span>
              <span className="pv-arch-node-dot pv-arch-node-dot--lavender" />
            </div>
            <span className="pv-campaign-ch-sub">Sponsored · Exact match</span>
            <div className="pv-campaign-ad-preview">
              <img
                src="/services/media/thumb-ops.webp"
                alt=""
                width={170}
                height={58}
                loading="lazy"
                decoding="async"
                className="pv-campaign-shot"
              />
              <div className="pv-campaign-ad-title">
                Custom Software &amp; MVP Development
              </div>
              <div className="pv-campaign-ad-copy">
                High-intent search queries matched to dedicated landing flows.
              </div>
            </div>
          </div>

          <div className="pv-campaign-channel pv-campaign-channel--meta">
            <div className="pv-campaign-ch-head">
              <span>Meta Ads · Visual Discovery</span>
              <span className="pv-arch-node-dot" />
            </div>
            <span className="pv-campaign-ch-sub pv-campaign-ch-sub--emerald">
              Instagram &amp; Facebook Creative
            </span>
            <div className="pv-campaign-ad-preview">
              <img
                src="/services/media/product-ad.webp"
                alt=""
                width={170}
                height={58}
                loading="lazy"
                decoding="async"
                className="pv-campaign-shot"
              />
              <div className="pv-campaign-ad-title">
                Product Reel &amp; Carousel Angles
              </div>
              <div className="pv-campaign-ad-copy">
                Studio creative variants &amp; retargeting sequences across feeds.
              </div>
            </div>
          </div>
        </div>

        <div className="pv-campaign-funnel">
          <div className="pv-campaign-route">
            <span className="pv-arch-node-dot pv-arch-node-dot--lavender" />
            <span>Landing Page</span>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M2.5 6h7M6.5 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>Verified Lead Event</span>
          </div>
          <span className="pv-campaign-capi-pill">
            <span className="pv-mini-dot" />
            <span>GTM · Pixel · CAPI 200 OK</span>
          </span>
        </div>
      </div>
    </div>
  );
}

export default {
  ArchitecturePreviewCard,
  RoadmapPreviewCard,
  DesignCanvasPreviewCard,
  SeoPreviewCard,
  CampaignLabPreviewCard,
};
