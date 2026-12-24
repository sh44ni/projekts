'use client';

import { useMemo, useState } from 'react';
import {
  ActivityHeatmap,
  ChannelComparisonChart,
  ConversionFunnelChart,
  DeltaBadge,
  DonutChart,
  DualPeriodLineChart,
  MiniSparkline,
  formatDurationSec,
  formatInt,
  formatPct,
  formatSignedPts,
  safeNum,
} from './CrmCharts';

const ANALYTICS_FALLBACK_CSS = `
:where(.crm-analytics) {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  color: #F4F4F8;
  font-family: var(--font, 'Outfit', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif);
}
:where(.crm-analytics) .crm-tabular {
  font-variant-numeric: tabular-nums;
}
:where(.crm-analytics) .crm-muted {
  color: #9A9AAE;
}
:where(.crm-analytics) .crm-card {
  background: rgba(16, 16, 24, 0.82);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  padding: 20px 22px;
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.42);
  min-width: 0;
}
:where(.crm-analytics) .crm-kpi-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}
@media (max-width: 1120px) {
  :where(.crm-analytics) .crm-kpi-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 640px) {
  :where(.crm-analytics) .crm-kpi-grid {
    grid-template-columns: minmax(0, 1fr);
  }
  :where(.crm-analytics) .crm-card {
    padding: 16px;
  }
}
:where(.crm-analytics) .crm-kpi-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
  background: rgba(16, 16, 24, 0.82);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 14px;
  padding: 18px 20px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.38);
  min-width: 0;
  transition: border-color 180ms ease, background-color 180ms ease;
}
:where(.crm-analytics) .crm-kpi-card.is-interactive:hover {
  border-color: rgba(185, 166, 255, 0.32);
  background: rgba(20, 20, 31, 0.9);
}
:where(.crm-analytics) .crm-kpi-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
:where(.crm-analytics) .crm-kpi-label {
  font-size: 0.875rem;
  font-weight: 500;
  color: #C8C8DA;
  line-height: 1.3;
}
:where(.crm-analytics) .crm-kpi-main {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
}
:where(.crm-analytics) .crm-kpi-value {
  font-size: 1.75rem;
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.025em;
  color: #F4F4F8;
  font-variant-numeric: tabular-nums;
}
:where(.crm-analytics) .crm-kpi-compare {
  display: block;
  margin-top: 4px;
  font-size: 0.78125rem;
  color: #9A9AAE;
  font-variant-numeric: tabular-nums;
}
:where(.crm-analytics) .crm-kpi-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 10px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  font-size: 0.78125rem;
}
:where(.crm-analytics) .crm-kpi-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
:where(.crm-analytics) .crm-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 500;
  color: #E2E2EE;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.09);
  font-variant-numeric: tabular-nums;
}
:where(.crm-analytics) .crm-pill-violet {
  color: #EFE6FF;
  background: rgba(185, 166, 255, 0.14);
  border-color: rgba(185, 166, 255, 0.30);
}
:where(.crm-analytics) .crm-pill-emerald {
  color: #34D399;
  background: rgba(52, 211, 153, 0.12);
  border-color: rgba(52, 211, 153, 0.28);
}
:where(.crm-analytics) .crm-kpi-action {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  border-radius: 6px;
  border: 1px solid rgba(185, 166, 255, 0.25);
  background: rgba(185, 166, 255, 0.08);
  color: #EFE6FF;
  font-family: inherit;
  font-size: 0.75rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 150ms ease, border-color 150ms ease;
}
:where(.crm-analytics) .crm-kpi-action:hover {
  background: rgba(185, 166, 255, 0.18);
  border-color: rgba(185, 166, 255, 0.45);
}
:where(.crm-analytics) .crm-kpi-submetrics {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  width: 100%;
}
:where(.crm-analytics) .crm-kpi-subitem {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 0.78125rem;
  color: #C8C8DA;
}
:where(.crm-analytics) .crm-delta-badge {
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  line-height: 1.35;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.05);
  color: #C8C8DA;
}
:where(.crm-analytics) .crm-delta-positive {
  color: #34D399;
  background: rgba(52, 211, 153, 0.12);
  border-color: rgba(52, 211, 153, 0.28);
}
:where(.crm-analytics) .crm-delta-negative {
  color: #F87171;
  background: rgba(248, 113, 113, 0.12);
  border-color: rgba(248, 113, 113, 0.28);
}
:where(.crm-analytics) .crm-two-col {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}
@media (max-width: 1024px) {
  :where(.crm-analytics) .crm-two-col {
    grid-template-columns: minmax(0, 1fr);
  }
}
:where(.crm-analytics) .crm-chart-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
  margin-bottom: 18px;
}
:where(.crm-analytics) .crm-chart-title {
  margin: 0;
  font-size: 1.0625rem;
  font-weight: 600;
  letter-spacing: -0.015em;
  color: #F4F4F8;
}
:where(.crm-analytics) .crm-chart-subtitle {
  margin: 5px 0 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  font-size: 0.8125rem;
  color: #9A9AAE;
}
:where(.crm-analytics) .crm-legend-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
:where(.crm-analytics) .crm-legend-swatch {
  width: 12px;
  height: 3px;
  border-radius: 2px;
  display: inline-block;
}
:where(.crm-analytics) .crm-legend-swatch-current {
  background: #B9A6FF;
}
:where(.crm-analytics) .crm-legend-swatch-prev {
  border-top: 2px dashed #6E6E8A;
  height: 0;
}
:where(.crm-analytics) .crm-metric-tabs {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 4px;
  border-radius: 10px;
  background: rgba(5, 5, 7, 0.65);
  border: 1px solid rgba(255, 255, 255, 0.08);
}
:where(.crm-analytics) .crm-metric-tab {
  padding: 6px 11px;
  border-radius: 7px;
  border: 1px solid transparent;
  background: transparent;
  color: #9A9AAE;
  font-family: inherit;
  font-size: 0.78125rem;
  font-weight: 500;
  cursor: pointer;
  transition: color 150ms ease, background-color 150ms ease, border-color 150ms ease;
}
:where(.crm-analytics) .crm-metric-tab:hover {
  color: #F4F4F8;
}
:where(.crm-analytics) .crm-metric-tab.is-active {
  color: #F4F4F8;
  background: rgba(185, 166, 255, 0.16);
  border-color: rgba(185, 166, 255, 0.36);
}
:where(.crm-analytics) .crm-chart-empty-pill {
  position: absolute;
  left: 50%;
  top: 46%;
  transform: translate(-50%, -50%);
  padding: 6px 14px;
  border-radius: 999px;
  background: rgba(12, 12, 17, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #9A9AAE;
  font-size: 0.78125rem;
  pointer-events: none;
  white-space: nowrap;
}
:where(.crm-analytics) .crm-tooltip {
  min-width: 186px;
  padding: 10px 12px;
  border-radius: 10px;
  background: rgba(10, 10, 16, 0.96);
  border: 1px solid rgba(185, 166, 255, 0.28);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.62);
  color: #F4F4F8;
  font-size: 0.78125rem;
}
:where(.crm-analytics) .crm-tooltip-title {
  font-weight: 600;
  color: #EFE6FF;
  margin-bottom: 6px;
  padding-bottom: 5px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}
:where(.crm-analytics) .crm-tooltip-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 4px;
}
:where(.crm-analytics) .crm-tooltip-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #9A9AAE;
}
:where(.crm-analytics) .crm-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  display: inline-block;
}
:where(.crm-analytics) .crm-dot-current {
  background: #B9A6FF;
}
:where(.crm-analytics) .crm-dot-prev {
  background: #6E6E8A;
}
:where(.crm-analytics) .crm-tooltip-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 8px;
  padding-top: 6px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}
:where(.crm-analytics) .crm-funnel-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
:where(.crm-analytics) .crm-funnel-stage {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
:where(.crm-analytics) .crm-funnel-stage-top {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}
:where(.crm-analytics) .crm-funnel-stage-name {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 8px;
}
:where(.crm-analytics) .crm-funnel-title {
  font-size: 0.875rem;
  font-weight: 600;
  color: #F4F4F8;
}
:where(.crm-analytics) .crm-funnel-step-meta {
  font-size: 0.75rem;
  color: #9A9AAE;
}
:where(.crm-analytics) .crm-funnel-stage-stats {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 0.8125rem;
}
:where(.crm-analytics) .crm-funnel-count {
  font-weight: 600;
  color: #F4F4F8;
}
:where(.crm-analytics) .crm-funnel-share {
  color: #9A9AAE;
  font-size: 0.75rem;
}
:where(.crm-analytics) .crm-funnel-bar-track {
  border-radius: 7px;
  background: rgba(255, 255, 255, 0.035);
  border: 1px solid rgba(255, 255, 255, 0.06);
  overflow: hidden;
}
:where(.crm-analytics) .crm-funnel-bar-prev {
  border-radius: 5px;
  background: rgba(110, 110, 138, 0.22);
  border-right: 1px dashed #6E6E8A;
}
:where(.crm-analytics) .crm-funnel-bar-curr {
  border-radius: 4px;
  background: linear-gradient(90deg, rgba(185, 166, 255, 0.88), #B9A6FF);
}
:where(.crm-analytics) .crm-funnel-bar-curr.is-final {
  background: linear-gradient(90deg, #B9A6FF, #34D399);
}
:where(.crm-analytics) .crm-funnel-stage-foot {
  font-size: 0.75rem;
  color: #9A9AAE;
}
:where(.crm-analytics) .crm-channel-bars {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
:where(.crm-analytics) .crm-channel-row {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
:where(.crm-analytics) .crm-channel-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 0.8125rem;
}
:where(.crm-analytics) .crm-channel-name {
  font-weight: 500;
  color: #F4F4F8;
}
:where(.crm-analytics) .crm-channel-metrics {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}
:where(.crm-analytics) .crm-channel-leads {
  color: #9A9AAE;
  font-size: 0.75rem;
}
:where(.crm-analytics) .crm-dual-bars {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
:where(.crm-analytics) .crm-dual-bar-line {
  width: 100%;
  height: 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.04);
  overflow: hidden;
}
:where(.crm-analytics) .crm-dual-bar-fill {
  height: 100%;
  border-radius: 999px;
}
:where(.crm-analytics) .crm-dual-bar-curr {
  background: #B9A6FF;
}
:where(.crm-analytics) .crm-dual-bar-prev {
  background: #6E6E8A;
  opacity: 0.7;
}
:where(.crm-analytics) .crm-utm-section {
  margin-top: 18px;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}
:where(.crm-analytics) .crm-subsection-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 10px;
}
:where(.crm-analytics) .crm-subsection-title {
  margin: 0;
  font-size: 0.875rem;
  font-weight: 600;
  color: #F4F4F8;
}
:where(.crm-analytics) .crm-empty-note {
  margin: 0;
  padding: 12px 14px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.06);
  color: #9A9AAE;
  font-size: 0.8125rem;
}
:where(.crm-analytics) .crm-table-wrap {
  width: 100%;
  overflow-x: auto;
}
:where(.crm-analytics) .crm-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.8125rem;
}
:where(.crm-analytics) .crm-table th {
  text-align: left;
  padding: 9px 10px;
  font-weight: 500;
  color: #9A9AAE;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  white-space: nowrap;
}
:where(.crm-analytics) .crm-table td {
  padding: 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  color: #F4F4F8;
  vertical-align: middle;
}
:where(.crm-analytics) .crm-table tbody tr:hover td {
  background: rgba(255, 255, 255, 0.025);
}
:where(.crm-analytics) .crm-table .is-num {
  text-align: right;
}
:where(.crm-analytics) .crm-th-sort {
  background: none;
  border: none;
  padding: 0;
  color: inherit;
  font: inherit;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
:where(.crm-analytics) .crm-th-sort:hover {
  color: #F4F4F8;
}
:where(.crm-analytics) .crm-utm-cell {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
:where(.crm-analytics) .crm-utm-primary {
  font-weight: 500;
  color: #F4F4F8;
}
:where(.crm-analytics) .crm-utm-secondary {
  font-size: 0.75rem;
  color: #9A9AAE;
}
:where(.crm-analytics) .crm-route-cell {
  position: relative;
  padding: 6px 10px;
  border-radius: 7px;
  overflow: hidden;
}
:where(.crm-analytics) .crm-route-bar {
  position: absolute;
  inset: 0 auto 0 0;
  background: rgba(185, 166, 255, 0.12);
  border-radius: 7px;
  pointer-events: none;
}
:where(.crm-analytics) .crm-route-content {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
:where(.crm-analytics) .crm-route-path {
  font-weight: 500;
  color: #F4F4F8;
  word-break: break-all;
}
:where(.crm-analytics) .crm-route-sub {
  font-size: 0.75rem;
  color: #9A9AAE;
}
:where(.crm-analytics) .crm-devices-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr) minmax(0, 1fr);
  gap: 20px;
}
@media (max-width: 1120px) {
  :where(.crm-analytics) .crm-devices-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
:where(.crm-analytics) .crm-device-donut-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px;
}
:where(.crm-analytics) .crm-device-legend {
  flex: 1;
  min-width: 180px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
:where(.crm-analytics) .crm-device-legend-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 0.8125rem;
}
:where(.crm-analytics) .crm-donut-total {
  font-size: 1.25rem;
  font-weight: 600;
  color: #F4F4F8;
  line-height: 1.15;
}
:where(.crm-analytics) .crm-donut-label {
  font-size: 0.75rem;
  color: #9A9AAE;
  margin-top: 2px;
}
:where(.crm-analytics) .crm-meter-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
:where(.crm-analytics) .crm-meter-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
:where(.crm-analytics) .crm-meter-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 0.8125rem;
}
:where(.crm-analytics) .crm-meter-track {
  width: 100%;
  height: 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.05);
  overflow: hidden;
}
:where(.crm-analytics) .crm-meter-fill {
  height: 100%;
  border-radius: 999px;
  background: #B9A6FF;
}
:where(.crm-analytics) .crm-tier-stack {
  display: flex;
  width: 100%;
  height: 10px;
  border-radius: 999px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.05);
  margin-bottom: 12px;
  gap: 2px;
}
:where(.crm-analytics) .crm-heatmap-legend {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  margin-top: 12px;
  font-size: 0.75rem;
}
:where(.crm-analytics) .crm-alert-banner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 18px;
  border-radius: 12px;
  background: rgba(248, 113, 113, 0.1);
  border: 1px solid rgba(248, 113, 113, 0.3);
  color: #F4F4F8;
  font-size: 0.875rem;
}
:where(.crm-analytics) .crm-retry-btn {
  padding: 7px 14px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.08);
  color: #F4F4F8;
  font-family: inherit;
  font-size: 0.8125rem;
  font-weight: 500;
  cursor: pointer;
}
:where(.crm-analytics) .crm-retry-btn:hover {
  background: rgba(255, 255, 255, 0.14);
}
:where(.crm-analytics) .crm-skeleton-block {
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.045);
  border: 1px solid rgba(255, 255, 255, 0.06);
  animation: crmPulse 1.6s ease-in-out infinite;
}
@keyframes crmPulse {
  0%, 100% { opacity: 0.6; }
  50% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
  :where(.crm-analytics) .crm-skeleton-block {
    animation: none;
  }
}
`;

const PAGE_SORT_OPTIONS = [
  { id: 'views', label: 'Views' },
  { id: 'leads', label: 'Leads' },
  { id: 'chatOpens', label: 'Chat Opens' },
  { id: 'avgEngagedSec', label: 'Avg Dwell' },
];

const DEVICE_TYPE_META = {
  desktop: { label: 'Desktop', color: '#B9A6FF' },
  mobile: { label: 'Mobile', color: '#34D399' },
  tablet: { label: 'Tablet', color: '#60A5FA' },
};

const TIER_META = {
  high: { label: 'High Tier (Flagship / Desktop)', color: '#B9A6FF' },
  mid: { label: 'Mid Tier (Balanced Mobile)', color: '#60A5FA' },
  low: { label: 'Low Tier (<=4GB / Save-Data)', color: '#FBBF24' },
};

function DistributionList({ items = [], emptyText = 'No telemetry yet', showLeads = false }) {
  const normalized = useMemo(() => {
    const clean = Array.isArray(items)
      ? items
          .map((it) => ({
            key: it?.key || 'Unknown',
            count: Math.max(0, safeNum(it?.count, 0)),
            leads: Math.max(0, safeNum(it?.leads, 0)),
          }))
          .filter((it) => it.count > 0 || it.leads > 0)
      : [];
    const total = clean.reduce((acc, it) => acc + it.count, 0);
    const max = Math.max(...clean.map((it) => it.count), 1);
    return clean.slice(0, 6).map((it) => ({
      ...it,
      sharePct: total > 0 ? (it.count / total) * 100 : 0,
      barPct: it.count > 0 ? Math.max(3, (it.count / max) * 100) : 0,
    }));
  }, [items]);

  if (normalized.length === 0) {
    return <p className="crm-empty-note">{emptyText}</p>;
  }

  return (
    <div className="crm-meter-list">
      {normalized.map((row) => (
        <div key={row.key} className="crm-meter-item">
          <div className="crm-meter-head">
            <span>{row.key}</span>
            <span className="crm-tabular crm-muted">
              <strong style={{ color: '#F4F4F8' }}>{formatInt(row.count)}</strong> (
              {formatPct(row.sharePct, 0)})
              {showLeads ? (
                <span
                  style={{
                    marginLeft: '8px',
                    color: row.leads > 0 ? '#34D399' : '#9A9AAE',
                  }}
                >
                  · {formatInt(row.leads)} leads
                </span>
              ) : null}
            </span>
          </div>
          <div className="crm-meter-track">
            <div className="crm-meter-fill" style={{ width: `${row.barPct}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function formatUsd(val, smallDecimals = 2) {
  if (val === null || val === undefined || val === '') return '—';
  const n = Number(val);
  if (!Number.isFinite(n)) return '—';
  if (n > 0 && n < 1) {
    return `$${n.toFixed(Math.max(2, smallDecimals))}`;
  }
  return `$${n.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: n < 100 && n % 1 !== 0 ? 2 : 0,
  })}`;
}

export default function AnalyticsView({
  overview,
  hideLegacyMoney = false,
  loading = false,
  error = null,
  onRefresh,
  onOpenChatsFilter,
  onOpenLeadsFilter,
}) {
  const [pageSort, setPageSort] = useState({ key: 'views', dir: 'desc' });

  const errorMessage = error
    ? typeof error === 'string'
      ? error
      : error?.message || 'Unable to load analytics overview.'
    : null;

  const kpis = overview?.kpis || {};
  const series = Array.isArray(overview?.series) ? overview.series : [];
  const funnel = Array.isArray(overview?.funnel) ? overview.funnel : [];
  const channels = Array.isArray(overview?.channels) ? overview.channels : [];
  const campaigns = Array.isArray(overview?.campaigns) ? overview.campaigns : [];
  const topPages = Array.isArray(overview?.topPages) ? overview.topPages : [];
  const devices = overview?.devices || {};
  const heatmap = Array.isArray(overview?.heatmap) ? overview.heatmap : [];

  const commercial = useMemo(() => {
    const raw = overview?.commercial || {};
    const leadCounts = overview?.leadCounts || {};
    const fallbackDisposition = [
      { status: 'new', label: 'New', count: safeNum(leadCounts.new, 0), value: 0 },
      { status: 'contacted', label: 'Contacted', count: safeNum(leadCounts.contacted, 0), value: 0 },
      { status: 'scoping', label: 'Scoping', count: safeNum(leadCounts.scoping, 0), value: 0 },
      { status: 'proposal', label: 'Proposal', count: safeNum(leadCounts.proposal, 0), value: 0 },
      { status: 'won', label: 'Won / Signed', count: safeNum(leadCounts.won, 0), value: 0 },
      { status: 'lost', label: 'Lost', count: safeNum(leadCounts.lost, 0), value: 0 },
    ];
    const disposition =
      Array.isArray(raw.disposition) && raw.disposition.length > 0
        ? raw.disposition.map((d) => ({
            status: d?.status || 'new',
            label: d?.label || d?.status || 'Unknown',
            count: Math.max(0, safeNum(d?.count, 0)),
            value: Math.max(0, safeNum(d?.value, 0)),
          }))
        : fallbackDisposition;

    const qualifiedLeads =
      raw.qualifiedLeads !== undefined
        ? Math.max(0, safeNum(raw.qualifiedLeads, 0))
        : disposition
            .filter((d) => d.status === 'scoping' || d.status === 'proposal' || d.status === 'won')
            .reduce((sum, d) => sum + d.count, 0);
    const wonLeads =
      raw.wonLeads !== undefined
        ? Math.max(0, safeNum(raw.wonLeads, 0))
        : disposition.find((d) => d.status === 'won')?.count || 0;
    const signedProjectValue = Math.max(0, safeNum(raw.signedProjectValue, 0));
    const pipelineValue = Math.max(0, safeNum(raw.pipelineValue, 0));
    const proboAttributedLeads = Math.max(0, safeNum(raw.proboAttributedLeads, 0));
    const proboQualifiedLeads = Math.max(0, safeNum(raw.proboQualifiedLeads, 0));
    const chatSessionsCount = Math.max(0, safeNum(kpis.chatSessions?.current, 0));
    const chatTokensTotal = Math.max(0, safeNum(raw.chatTokensTotal, 0));
    const estimatedTokenCostUsd = Math.max(0, safeNum(raw.estimatedTokenCostUsd, 0));

    const costPerConversationUsd =
      raw.costPerConversationUsd !== undefined
        ? raw.costPerConversationUsd === null
          ? null
          : Math.max(0, safeNum(raw.costPerConversationUsd, 0))
        : chatSessionsCount > 0
          ? estimatedTokenCostUsd / chatSessionsCount
          : null;

    const tokensPerConversation =
      raw.tokensPerConversation !== undefined
        ? Math.max(0, safeNum(raw.tokensPerConversation, 0))
        : chatSessionsCount > 0
          ? Math.round(chatTokensTotal / chatSessionsCount)
          : 0;

    const costPerProboQualifiedLeadUsd =
      raw.costPerProboQualifiedLeadUsd !== undefined
        ? raw.costPerProboQualifiedLeadUsd === null
          ? null
          : Math.max(0, safeNum(raw.costPerProboQualifiedLeadUsd, 0))
        : proboQualifiedLeads > 0
          ? estimatedTokenCostUsd / proboQualifiedLeads
          : null;

    const tokensPerProboQualifiedLead =
      raw.tokensPerProboQualifiedLead !== undefined
        ? raw.tokensPerProboQualifiedLead === null
          ? null
          : Math.max(0, safeNum(raw.tokensPerProboQualifiedLead, 0))
        : proboQualifiedLeads > 0
          ? Math.round(chatTokensTotal / proboQualifiedLeads)
          : null;

    const maxDispositionCount = Math.max(...disposition.map((d) => d.count), 1);

    return {
      disposition: disposition.map((d) => ({
        ...d,
        barPct: d.count > 0 ? Math.max(4, (d.count / maxDispositionCount) * 100) : 0,
      })),
      qualifiedLeads,
      wonLeads,
      signedProjectValue,
      pipelineValue,
      proboAttributedLeads,
      proboQualifiedLeads,
      chatSessionsCount,
      chatTokensTotal,
      estimatedTokenCostUsd,
      costPerConversationUsd,
      tokensPerConversation,
      costPerProboQualifiedLeadUsd,
      tokensPerProboQualifiedLead,
    };
  }, [overview, kpis.chatSessions?.current]);

  const spark = useMemo(
    () => ({
      visitors: series.map((s) => safeNum(s?.visitors, 0)),
      prevVisitors: series.map((s) => safeNum(s?.prevVisitors, 0)),
      sessions: series.map((s) => safeNum(s?.sessions, 0)),
      prevSessions: series.map((s) => safeNum(s?.prevSessions, 0)),
      leads: series.map((s) => safeNum(s?.leads, 0)),
      prevLeads: series.map((s) => safeNum(s?.prevLeads, 0)),
      chats: series.map((s) => safeNum(s?.chatSessions, 0)),
      prevChats: series.map((s) => safeNum(s?.prevChatSessions, 0)),
      conv: series.map((s) => safeNum(s?.conversionRatePct, 0)),
      prevConv: series.map((s) => safeNum(s?.prevConversionRatePct, 0)),
    }),
    [series]
  );

  const sortedPages = useMemo(() => {
    const list = topPages.map((p) => ({
      path: p?.path || '/',
      views: Math.max(0, safeNum(p?.views, 0)),
      prevViews: Math.max(0, safeNum(p?.prevViews, 0)),
      deltaPct: p?.deltaPct,
      visitors: Math.max(0, safeNum(p?.visitors, 0)),
      entries: Math.max(0, safeNum(p?.entries, 0)),
      exits: Math.max(0, safeNum(p?.exits, 0)),
      avgEngagedSec: Math.max(0, safeNum(p?.avgEngagedSec, 0)),
      avgScrollPct: Math.max(0, safeNum(p?.avgScrollPct, 0)),
      chatOpens: Math.max(0, safeNum(p?.chatOpens, 0)),
      leads: Math.max(0, safeNum(p?.leads, 0)),
    }));
    const mul = pageSort.dir === 'asc' ? 1 : -1;
    list.sort((a, b) => (safeNum(a[pageSort.key], 0) - safeNum(b[pageSort.key], 0)) * mul);
    const maxViews = Math.max(...list.map((p) => p.views), 1);
    return list.map((p) => ({
      ...p,
      shareBarPct: p.views > 0 ? Math.max(2, (p.views / maxViews) * 100) : 0,
    }));
  }, [topPages, pageSort]);

  const handlePageSort = (key) => {
    setPageSort((prev) =>
      prev.key === key
        ? { key, dir: prev.dir === 'desc' ? 'asc' : 'desc' }
        : { key, dir: 'desc' }
    );
  };

  const deviceTypes = useMemo(() => {
    const byKey = new Map();
    if (Array.isArray(devices?.types)) {
      for (const item of devices.types) {
        const k = String(item?.key || 'desktop').toLowerCase();
        byKey.set(k, {
          key: k,
          label: DEVICE_TYPE_META[k]?.label || item?.key || 'Other',
          color: DEVICE_TYPE_META[k]?.color || '#A78BFA',
          count: Math.max(0, safeNum(item?.count, 0)),
          prevCount: Math.max(0, safeNum(item?.prevCount, 0)),
          leads: Math.max(0, safeNum(item?.leads, 0)),
        });
      }
    }
    for (const k of ['mobile', 'desktop', 'tablet']) {
      if (!byKey.has(k)) {
        byKey.set(k, {
          key: k,
          label: DEVICE_TYPE_META[k].label,
          color: DEVICE_TYPE_META[k].color,
          count: 0,
          prevCount: 0,
          leads: 0,
        });
      }
    }
    const list = Array.from(byKey.values()).sort((a, b) => b.count - a.count);
    const total = list.reduce((sum, d) => sum + d.count, 0);
    return list.map((d) => ({
      ...d,
      sharePct: total > 0 ? (d.count / total) * 100 : 0,
    }));
  }, [devices?.types]);

  const hardwareTiers = useMemo(() => {
    const byKey = new Map();
    if (Array.isArray(devices?.tiers)) {
      for (const item of devices.tiers) {
        const k = String(item?.key || 'high').toLowerCase();
        byKey.set(k, {
          key: k,
          label: TIER_META[k]?.label || item?.key || 'Standard',
          color: TIER_META[k]?.color || '#B9A6FF',
          count: Math.max(0, safeNum(item?.count, 0)),
          prevCount: Math.max(0, safeNum(item?.prevCount, 0)),
        });
      }
    }
    for (const k of ['high', 'mid', 'low']) {
      if (!byKey.has(k)) {
        byKey.set(k, {
          key: k,
          label: TIER_META[k].label,
          color: TIER_META[k].color,
          count: 0,
          prevCount: 0,
        });
      }
    }
    const list = ['high', 'mid', 'low'].map((k) => byKey.get(k));
    const total = list.reduce((sum, t) => sum + t.count, 0);
    return {
      total,
      items: list.map((t) => ({
        ...t,
        sharePct: total > 0 ? (t.count / total) * 100 : 0,
      })),
    };
  }, [devices?.tiers]);

  if (loading && !overview) {
    return (
      <div className="crm-analytics" data-crm-analytics="" aria-busy="true">
        <style data-crm-analytics-defaults="">{ANALYTICS_FALLBACK_CSS}</style>
        <div className="crm-kpi-grid" data-crm-kpis="">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="crm-skeleton-block" style={{ height: '148px' }} />
          ))}
        </div>
        <div className="crm-skeleton-block" style={{ height: '360px' }} />
        <div className="crm-two-col">
          <div className="crm-skeleton-block" style={{ height: '320px' }} />
          <div className="crm-skeleton-block" style={{ height: '320px' }} />
        </div>
      </div>
    );
  }

  if (errorMessage && !overview) {
    return (
      <div className="crm-analytics" data-crm-analytics="">
        <style data-crm-analytics-defaults="">{ANALYTICS_FALLBACK_CSS}</style>
        <div className="crm-alert-banner" role="alert">
          <span>Analytics overview failed to load: {errorMessage}</span>
          {onRefresh ? (
            <button type="button" className="crm-retry-btn" onClick={() => onRefresh()}>
              Retry overview
            </button>
          ) : null}
        </div>
      </div>
    );
  }

  const convDeltaPts =
    kpis.conversionRatePct?.deltaPts !== undefined &&
    kpis.conversionRatePct?.deltaPts !== null
      ? safeNum(kpis.conversionRatePct.deltaPts, 0)
      : safeNum(kpis.conversionRatePct?.current, 0) -
        safeNum(kpis.conversionRatePct?.previous, 0);

  return (
    <div
      className="crm-analytics"
      data-crm-analytics=""
      aria-busy={loading ? 'true' : undefined}
    >
      <style data-crm-analytics-defaults="">{ANALYTICS_FALLBACK_CSS}</style>

      {errorMessage ? (
        <div className="crm-alert-banner" role="alert">
          <span>Refresh error: {errorMessage}</span>
          {onRefresh ? (
            <button type="button" className="crm-retry-btn" onClick={() => onRefresh()}>
              Retry
            </button>
          ) : null}
        </div>
      ) : null}

      {/* 1. 6-Card Executive Comparative KPI Grid */}
      <section
        className="crm-kpi-grid"
        data-crm-kpis=""
        aria-label="Executive comparative performance indicators"
      >
        {/* KPI 1: Unique Visitors */}
        <article className="crm-kpi-card">
          <div className="crm-kpi-top">
            <span className="crm-kpi-label">Unique Visitors</span>
            <DeltaBadge
              value={kpis.visitors?.deltaPct}
              current={kpis.visitors?.current}
              previous={kpis.visitors?.previous}
            />
          </div>
          <div className="crm-kpi-main">
            <div>
              <div className="crm-kpi-value">{formatInt(kpis.visitors?.current)}</div>
              <span className="crm-kpi-compare">
                vs {formatInt(kpis.visitors?.previous)} prev
              </span>
            </div>
            <MiniSparkline
              data={spark.visitors}
              prevData={spark.prevVisitors}
              label="Unique visitors sparkline"
            />
          </div>
          <div className="crm-kpi-foot">
            <span className="crm-muted">{overview?.excludedSessions
              ? `${formatInt(overview.excludedSessions)} test sessions excluded`
              : 'Distinct browsers'}</span>
            <span className="crm-tabular crm-muted">
              {overview?.range?.days ? `${overview.range.days}d window` : 'Active window'}
            </span>
          </div>
        </article>

        {/* KPI 2: Sessions & Pageviews */}
        <article className="crm-kpi-card">
          <div className="crm-kpi-top">
            <span className="crm-kpi-label">Sessions &amp; Pageviews</span>
            <DeltaBadge
              value={kpis.sessions?.deltaPct}
              current={kpis.sessions?.current}
              previous={kpis.sessions?.previous}
            />
          </div>
          <div className="crm-kpi-main">
            <div>
              <div className="crm-kpi-value">{formatInt(kpis.sessions?.current)}</div>
              <span className="crm-kpi-compare">
                vs {formatInt(kpis.sessions?.previous)} prev
              </span>
            </div>
            <MiniSparkline
              data={spark.sessions}
              prevData={spark.prevSessions}
              label="Sessions sparkline"
            />
          </div>
          <div className="crm-kpi-foot crm-tabular">
            <span className="crm-pill">
              {formatInt(kpis.pageviews?.current)} views
            </span>
            <span className="crm-muted">
              {safeNum(kpis.pagesPerSession?.current, 0).toFixed(2)} pages / session
            </span>
          </div>
        </article>

        {/* KPI 3: CRM lead records */}
        <article
          className={`crm-kpi-card ${onOpenLeadsFilter ? 'is-interactive' : ''}`.trim()}
          onClick={onOpenLeadsFilter ? () => onOpenLeadsFilter() : undefined}
          style={onOpenLeadsFilter ? { cursor: 'pointer' } : undefined}
        >
          <div className="crm-kpi-top">
            <span className="crm-kpi-label">CRM lead records</span>
            <DeltaBadge
              value={kpis.leads?.deltaPct}
              current={kpis.leads?.current}
              previous={kpis.leads?.previous}
            />
          </div>
          <div className="crm-kpi-main">
            <div>
              <div className="crm-kpi-value">{formatInt(kpis.leads?.current)}</div>
              <span className="crm-kpi-compare">
                vs {formatInt(kpis.leads?.previous)} prev
              </span>
            </div>
            <MiniSparkline
              data={spark.leads}
              prevData={spark.prevLeads}
              color="#34D399"
              label="CRM lead records sparkline"
            />
          </div>
          <div className="crm-kpi-foot">
            <div className="crm-kpi-pills">
              <span className="crm-pill">
                Other: {formatInt(kpis.leads?.formLeads)}
              </span>
              <span className="crm-pill crm-pill-violet">
                Probo: {formatInt(kpis.leads?.chatLeads)}
              </span>
            </div>
            {onOpenLeadsFilter ? (
              <button
                type="button"
                className="crm-kpi-action"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenLeadsFilter();
                }}
              >
                Pipeline
              </button>
            ) : null}
          </div>
        </article>

        {/* KPI 4: Lead records per visitor */}
        <article className="crm-kpi-card">
          <div className="crm-kpi-top">
            <span className="crm-kpi-label">Lead records per visitor</span>
            <DeltaBadge
              value={kpis.conversionRatePct?.deltaPct}
              current={kpis.conversionRatePct?.current}
              previous={kpis.conversionRatePct?.previous}
            />
          </div>
          <div className="crm-kpi-main">
            <div>
              <div className="crm-kpi-value">
                {formatPct(kpis.conversionRatePct?.current, 2)}
              </div>
              <span className="crm-kpi-compare">
                vs {formatPct(kpis.conversionRatePct?.previous, 2)} prev
              </span>
            </div>
            <MiniSparkline
              data={spark.conv}
              prevData={spark.prevConv}
              label="Lead records per visitor sparkline"
            />
          </div>
          <div className="crm-kpi-foot crm-tabular">
            <span className="crm-muted">Period point shift</span>
            <span>{formatSignedPts(convDeltaPts, 2)}</span>
          </div>
        </article>

        {/* KPI 5: AI Chat Sessions & Chat -> Lead Conv. % */}
        <article
          className={`crm-kpi-card ${onOpenChatsFilter ? 'is-interactive' : ''}`.trim()}
          onClick={onOpenChatsFilter ? () => onOpenChatsFilter() : undefined}
          style={onOpenChatsFilter ? { cursor: 'pointer' } : undefined}
        >
          <div className="crm-kpi-top">
            <span className="crm-kpi-label">AI Chat Sessions</span>
            <DeltaBadge
              value={kpis.chatSessions?.deltaPct}
              current={kpis.chatSessions?.current}
              previous={kpis.chatSessions?.previous}
            />
          </div>
          <div className="crm-kpi-main">
            <div>
              <div className="crm-kpi-value">{formatInt(kpis.chatSessions?.current)}</div>
              <span className="crm-kpi-compare">
                vs {formatInt(kpis.chatSessions?.previous)} prev
              </span>
            </div>
            <MiniSparkline
              data={spark.chats}
              prevData={spark.prevChats}
              label="AI chat sessions sparkline"
            />
          </div>
          <div className="crm-kpi-foot">
            <span className="crm-pill crm-pill-emerald">
              Chat-to-Lead: {formatPct(kpis.chatConversionRatePct?.current, 1)}
            </span>
            {onOpenChatsFilter ? (
              <button
                type="button"
                className="crm-kpi-action"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenChatsFilter();
                }}
              >
                Transcripts
              </button>
            ) : (
              <span className="crm-muted crm-tabular">
                vs {formatPct(kpis.chatConversionRatePct?.previous, 1)}
              </span>
            )}
          </div>
        </article>

        {/* KPI 6: Engagement Quality (Avg Dwell, Avg Scroll %, Bounce % inverted) */}
        <article className="crm-kpi-card">
          <div className="crm-kpi-top">
            <span className="crm-kpi-label">Engagement Quality</span>
            <DeltaBadge
              value={kpis.avgEngagedSec?.deltaPct}
              current={kpis.avgEngagedSec?.current}
              previous={kpis.avgEngagedSec?.previous}
            />
          </div>
          <div className="crm-kpi-main">
            <div>
              <div className="crm-kpi-value">
                {formatDurationSec(kpis.avgEngagedSec?.current)}
              </div>
              <span className="crm-kpi-compare">
                Avg dwell · vs {formatDurationSec(kpis.avgEngagedSec?.previous)} prev
              </span>
            </div>
          </div>
          <div className="crm-kpi-foot">
            <div className="crm-kpi-submetrics crm-tabular">
              <div className="crm-kpi-subitem">
                <span>Scroll {formatPct(kpis.avgScrollPct?.current, 0)}</span>
                <DeltaBadge
                  value={kpis.avgScrollPct?.deltaPts}
                  current={kpis.avgScrollPct?.current}
                  previous={kpis.avgScrollPct?.previous}
                  suffix="pts"
                />
              </div>
              <div className="crm-kpi-subitem">
                <span>Bounce {formatPct(kpis.bounceRatePct?.current, 1)}</span>
                <DeltaBadge
                  value={kpis.bounceRatePct?.deltaPts}
                  current={kpis.bounceRatePct?.current}
                  previous={kpis.bounceRatePct?.previous}
                  suffix="pts"
                  invert
                />
              </div>
            </div>
          </div>
        </article>
      </section>

      {/* 2. Interactive Dual-Period Overlay Area/Line Graph */}
      <DualPeriodLineChart series={series} range={overview?.range} />

      {/* 3 & 4. Funnel + Acquisition Channels & UTM Attribution */}
      <div className="crm-two-col">
        <ConversionFunnelChart funnel={funnel} />
        <ChannelComparisonChart channels={channels} campaigns={campaigns} />
      </div>

      {/* 4b. Commercial Disposition & AI Token Unit Economics */}
      {!hideLegacyMoney && <section
        className="crm-card crm-chart-card"
        data-crm-commercial=""
        aria-label="Commercial pipeline disposition and AI token unit economics"
      >
        <div className="crm-chart-header">
          <div className="crm-chart-title-group">
            <h3 className="crm-chart-title">
              Commercial Disposition &amp; AI Unit Economics
            </h3>
            <p className="crm-chart-subtitle">
              Qualified pipeline, signed project value, and Probo token cost efficiency
            </p>
          </div>
          <div className="crm-kpi-pills">
            <span className="crm-pill crm-pill-violet crm-tabular">
              Qualified: {formatInt(commercial.qualifiedLeads)}
            </span>
            <span className="crm-pill crm-pill-emerald crm-tabular">
              Signed: {formatUsd(commercial.signedProjectValue)} ({formatInt(commercial.wonLeads)})
            </span>
          </div>
        </div>

        <div className="crm-two-col">
          <div>
            <div className="crm-subsection-bar">
              <h4 className="crm-subsection-title">Lead Disposition &amp; Value</h4>
              <span className="crm-muted crm-tabular">
                Pipeline: {formatUsd(commercial.pipelineValue)}
              </span>
            </div>
            <div className="crm-meter-list">
              {commercial.disposition.map((stage) => (
                <div key={stage.status} className="crm-meter-item">
                  <div className="crm-meter-head">
                    <span>{stage.label}</span>
                    <span className="crm-tabular crm-muted">
                      <strong style={{ color: '#F4F4F8' }}>{formatInt(stage.count)}</strong>
                      {stage.value > 0 ? ` · ${formatUsd(stage.value)}` : ''}
                    </span>
                  </div>
                  <div className="crm-meter-track">
                    <div
                      className="crm-meter-fill"
                      style={{
                        width: `${stage.barPct}%`,
                        background:
                          stage.status === 'won'
                            ? '#34D399'
                            : stage.status === 'lost'
                              ? '#F87171'
                              : '#B9A6FF',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', minWidth: 0 }}>
            <div className="crm-subsection-bar">
              <h4 className="crm-subsection-title">Probo AI Token Economics</h4>
              <span className="crm-muted crm-tabular">
                {formatInt(commercial.chatTokensTotal)} approx. tokens
              </span>
            </div>

            <div className="crm-kpi-submetrics crm-tabular">
              <div className="crm-kpi-card" style={{ padding: '14px 16px' }}>
                <span className="crm-kpi-label">Cost / Conversation</span>
                <div className="crm-kpi-value" style={{ fontSize: '1.35rem' }}>
                  {commercial.costPerConversationUsd !== null
                    ? formatUsd(commercial.costPerConversationUsd, 4)
                    : '—'}
                </div>
                <span className="crm-kpi-compare">
                  {commercial.chatSessionsCount > 0
                    ? `${formatInt(commercial.tokensPerConversation)} tok / chat`
                    : '0 conversations in window'}
                </span>
              </div>

              <div className="crm-kpi-card" style={{ padding: '14px 16px' }}>
                <span className="crm-kpi-label">Cost / Probo Qualified Lead</span>
                <div className="crm-kpi-value" style={{ fontSize: '1.35rem' }}>
                  {commercial.costPerProboQualifiedLeadUsd !== null
                    ? formatUsd(commercial.costPerProboQualifiedLeadUsd, 4)
                    : '—'}
                </div>
                <span className="crm-kpi-compare">
                  {commercial.proboQualifiedLeads > 0
                    ? `${formatInt(commercial.proboQualifiedLeads)} qualified (${formatInt(commercial.tokensPerProboQualifiedLead)} tok)`
                    : '0 Probo qualified leads yet'}
                </span>
              </div>
            </div>

            <p className="crm-empty-note crm-tabular" style={{ marginTop: 'auto' }}>
              Total est. token spend: {formatUsd(commercial.estimatedTokenCostUsd, 4)} · Probo attributed leads: {formatInt(commercial.proboAttributedLeads)}
            </p>
          </div>
        </div>
      </section>}

      {/* 5. Top Pages & Entry/Exit Performance Matrix */}
      <section
        className="crm-card crm-chart-card crm-pages-card"
        data-crm-pages=""
        aria-label="Top pages and entry exit performance matrix"
      >
        <div className="crm-chart-header">
          <div className="crm-chart-title-group">
            <h3 className="crm-chart-title">Top Pages &amp; Entry / Exit Matrix</h3>
            <p className="crm-chart-subtitle">
              Route-level traffic share, dwell depth, Probo chat opens, and attributed leads
            </p>
          </div>

          <div className="crm-metric-tabs" role="group" aria-label="Sort top pages by metric">
            {PAGE_SORT_OPTIONS.map((opt) => {
              const active = pageSort.key === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={`crm-metric-tab ${active ? 'is-active' : ''}`.trim()}
                  aria-pressed={active}
                  onClick={() => handlePageSort(opt.id)}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {sortedPages.length === 0 ? (
          <p className="crm-empty-note">
            No pageviews recorded in the selected date window yet.
          </p>
        ) : (
          <div className="crm-table-wrap">
            <table className="crm-table crm-pages-table">
              <thead>
                <tr>
                  <th scope="col">Route</th>
                  <th
                    scope="col"
                    className="is-num"
                    aria-sort={
                      pageSort.key === 'views'
                        ? pageSort.dir === 'desc'
                          ? 'descending'
                          : 'ascending'
                        : 'none'
                    }
                  >
                    <button
                      type="button"
                      className="crm-th-sort"
                      onClick={() => handlePageSort('views')}
                    >
                      Views
                    </button>
                  </th>
                  <th scope="col" className="is-num">
                    Entries / Exits
                  </th>
                  <th
                    scope="col"
                    className="is-num"
                    aria-sort={
                      pageSort.key === 'avgEngagedSec'
                        ? pageSort.dir === 'desc'
                          ? 'descending'
                          : 'ascending'
                        : 'none'
                    }
                  >
                    <button
                      type="button"
                      className="crm-th-sort"
                      onClick={() => handlePageSort('avgEngagedSec')}
                    >
                      Avg Dwell
                    </button>
                  </th>
                  <th scope="col" className="is-num">
                    Avg Scroll
                  </th>
                  <th
                    scope="col"
                    className="is-num"
                    aria-sort={
                      pageSort.key === 'chatOpens'
                        ? pageSort.dir === 'desc'
                          ? 'descending'
                          : 'ascending'
                        : 'none'
                    }
                  >
                    <button
                      type="button"
                      className="crm-th-sort"
                      onClick={() => handlePageSort('chatOpens')}
                    >
                      Chat Opens
                    </button>
                  </th>
                  <th
                    scope="col"
                    className="is-num"
                    aria-sort={
                      pageSort.key === 'leads'
                        ? pageSort.dir === 'desc'
                          ? 'descending'
                          : 'ascending'
                        : 'none'
                    }
                  >
                    <button
                      type="button"
                      className="crm-th-sort"
                      onClick={() => handlePageSort('leads')}
                    >
                      Leads
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody>
                {sortedPages.map((row) => (
                  <tr key={row.path}>
                    <td>
                      <div className="crm-route-cell">
                        <div
                          className="crm-route-bar"
                          style={{ width: `${row.shareBarPct}%` }}
                          aria-hidden="true"
                        />
                        <div className="crm-route-content">
                          <span className="crm-route-path">{row.path}</span>
                          <span className="crm-route-sub crm-tabular">
                            {formatInt(row.visitors)} unique visitors
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="is-num crm-tabular">
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '8px',
                        }}
                      >
                        <strong>{formatInt(row.views)}</strong>
                        <DeltaBadge
                          value={row.deltaPct}
                          current={row.views}
                          previous={row.prevViews}
                        />
                      </div>
                    </td>
                    <td className="is-num crm-tabular crm-muted">
                      {formatInt(row.entries)} / {formatInt(row.exits)}
                    </td>
                    <td className="is-num crm-tabular">
                      {formatDurationSec(row.avgEngagedSec)}
                    </td>
                    <td className="is-num crm-tabular">
                      {formatPct(row.avgScrollPct, 0)}
                    </td>
                    <td className="is-num crm-tabular">{formatInt(row.chatOpens)}</td>
                    <td className="is-num crm-tabular">
                      {row.leads > 0 ? (
                        <span className="crm-pill crm-pill-emerald">
                          {formatInt(row.leads)}
                        </span>
                      ) : (
                        <span className="crm-muted">0</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* 6. Device Form Factor, Hardware Tier, OS/Browser & Top Countries */}
      <section
        className="crm-card crm-chart-card crm-devices-card"
        data-crm-devices=""
        aria-label="Device form factor, hardware tier, operating system, browser, and country breakdown"
      >
        <div className="crm-chart-header">
          <div className="crm-chart-title-group">
            <h3 className="crm-chart-title">
              Devices, Hardware Tiers &amp; Geography
            </h3>
            <p className="crm-chart-subtitle">
              Form factor mix, client hardware capability tiers, environments, and top regions
            </p>
          </div>
        </div>

        <div className="crm-devices-grid">
          {/* Column 1: Donut Chart + Hardware Tiers */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', minWidth: 0 }}>
            <div className="crm-device-donut-row">
              <DonutChart
                items={deviceTypes}
                centerLabel="Sessions"
                size={156}
                thickness={20}
              />
              <div className="crm-device-legend">
                {deviceTypes.map((d) => (
                  <div key={d.key} className="crm-device-legend-item">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
                      <span
                        aria-hidden="true"
                        style={{
                          width: '9px',
                          height: '9px',
                          borderRadius: '999px',
                          background: d.color,
                          display: 'inline-block',
                        }}
                      />
                      <span>{d.label}</span>
                    </span>
                    <span className="crm-tabular" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      <strong>{formatInt(d.count)}</strong>
                      <span className="crm-muted">({formatPct(d.sharePct, 0)})</span>
                      <DeltaBadge current={d.count} previous={d.prevCount} />
                      <span className="crm-muted">· {formatInt(d.leads)}L</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ paddingTop: '14px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              <div className="crm-subsection-bar">
                <h4 className="crm-subsection-title">Client Hardware Tier</h4>
                <span className="crm-muted crm-tabular">
                  {formatInt(hardwareTiers.total)} profiled
                </span>
              </div>

              <div className="crm-tier-stack" aria-hidden="true">
                {hardwareTiers.items.map((t) =>
                  t.sharePct > 0 ? (
                    <div
                      key={t.key}
                      style={{
                        width: `${t.sharePct}%`,
                        background: t.color,
                        height: '100%',
                      }}
                    />
                  ) : null
                )}
              </div>

              <div className="crm-meter-list">
                {hardwareTiers.items.map((t) => (
                  <div key={t.key} className="crm-meter-item">
                    <div className="crm-meter-head">
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
                        <span
                          aria-hidden="true"
                          style={{
                            width: '8px',
                            height: '8px',
                            borderRadius: '2px',
                            background: t.color,
                            display: 'inline-block',
                          }}
                        />
                        <span>{t.label}</span>
                      </span>
                      <span className="crm-tabular" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                        <strong>{formatInt(t.count)}</strong>
                        <span className="crm-muted">vs {formatInt(t.prevCount)}</span>
                        <DeltaBadge current={t.count} previous={t.prevCount} />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: OS & Browsers */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', minWidth: 0 }}>
            <div>
              <div className="crm-subsection-bar">
                <h4 className="crm-subsection-title">Operating Systems</h4>
              </div>
              <DistributionList
                items={devices?.os}
                emptyText="No OS telemetry recorded yet."
              />
            </div>

            <div style={{ paddingTop: '14px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              <div className="crm-subsection-bar">
                <h4 className="crm-subsection-title">Browsers</h4>
              </div>
              <DistributionList
                items={devices?.browsers}
                emptyText="No browser telemetry recorded yet."
              />
            </div>
          </div>

          {/* Column 3: Top Countries / Regions */}
          <div style={{ minWidth: 0 }}>
            <div className="crm-subsection-bar">
              <h4 className="crm-subsection-title">Top Countries &amp; Regions</h4>
              <span className="crm-muted">Sessions &amp; Leads</span>
            </div>
            <DistributionList
              items={devices?.countries}
              emptyText="No country telemetry recorded yet."
              showLeads
            />
          </div>
        </div>
      </section>

      {/* 7. 7x24 Traffic & Lead Conversion Heatmap */}
      <ActivityHeatmap heatmap={heatmap} />
    </div>
  );
}
