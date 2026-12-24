'use client';

import { useId, useMemo, useRef, useState } from 'react';

export function safeNum(value, fallback = 0) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

export function formatInt(value) {
  return Math.round(safeNum(value, 0)).toLocaleString('en-US');
}

export function formatCompact(value) {
  const n = safeNum(value, 0);
  const abs = Math.abs(n);
  if (abs >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (abs >= 10_000) return `${Math.round(n / 1_000)}k`;
  if (abs >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, '')}k`;
  if (Number.isInteger(n)) return String(n);
  return n.toFixed(1).replace(/\.0$/, '');
}

export function formatPct(value, digits = 1) {
  return `${safeNum(value, 0).toFixed(digits)}%`;
}

export function formatSignedPts(value, digits = 1) {
  const n = safeNum(value, 0);
  const clean = Math.abs(n) < 0.05 ? 0 : n;
  const sign = clean > 0 ? '+' : clean < 0 ? '-' : '';
  return `${sign}${Math.abs(clean).toFixed(digits)} pts`;
}

export function formatDurationSec(seconds) {
  const total = Math.max(0, Math.round(safeNum(seconds, 0)));
  if (total < 60) return `${total}s`;
  if (total < 3600) {
    const mins = Math.floor(total / 60);
    const secs = total % 60;
    return `${mins}m ${secs}s`;
  }
  const hrs = Math.floor(total / 3600);
  const mins = Math.floor((total % 3600) / 60);
  return `${hrs}h ${mins}m`;
}

export function resolveDeltaValue({ value, current, previous, suffix = '%' }) {
  if (value !== null && value !== undefined && Number.isFinite(Number(value))) {
    return Number(value);
  }
  const curr = safeNum(current, 0);
  const prev = safeNum(previous, 0);
  if (suffix === 'pts') return curr - prev;
  if (prev === 0) return curr > 0 ? 100 : 0;
  return ((curr - prev) / Math.abs(prev)) * 100;
}

// shortcut: Fritsch-Carlson tangents inline instead of d3-shape so 0-traffic plateaus never overshoot below y=0 with zero added deps; upgrade only if polar/stacked-stream interpolators are needed.
function buildMonotonePath(points) {
  const n = points.length;
  if (n === 0) return '';
  if (n === 1) return `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
  if (n === 2) {
    return `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)} L ${points[1].x.toFixed(2)} ${points[1].y.toFixed(2)}`;
  }

  const d = new Array(n - 1);
  const m = new Array(n);
  for (let i = 0; i < n - 1; i += 1) {
    const dx = points[i + 1].x - points[i].x;
    d[i] = dx !== 0 ? (points[i + 1].y - points[i].y) / dx : 0;
  }
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i += 1) {
    m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) * 0.5;
  }
  for (let i = 0; i < n - 1; i += 1) {
    if (d[i] === 0) {
      m[i] = 0;
      m[i + 1] = 0;
    } else {
      const a = m[i] / d[i];
      const b = m[i + 1] / d[i];
      const h = Math.hypot(a, b);
      if (h > 3) {
        const t = 3 / h;
        m[i] = t * a * d[i];
        m[i + 1] = t * b * d[i];
      }
    }
  }

  let path = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
  for (let i = 0; i < n - 1; i += 1) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const dx = (p1.x - p0.x) / 3;
    const c1x = p0.x + dx;
    const c1y = p0.y + m[i] * dx;
    const c2x = p1.x - dx;
    const c2y = p1.y - m[i + 1] * dx;
    path += ` C ${c1x.toFixed(2)} ${c1y.toFixed(2)}, ${c2x.toFixed(2)} ${c2y.toFixed(2)}, ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`;
  }
  return path;
}

function computeNiceScale(maxValue, isPct = false) {
  const raw = safeNum(maxValue, 0);
  if (raw <= 0) {
    return isPct
      ? { max: 10, ticks: [0, 2.5, 5, 7.5, 10], isZero: true }
      : { max: 4, ticks: [0, 1, 2, 3, 4], isZero: true };
  }

  const intervals = 4;
  const padded = raw * 1.12;
  const roughStep = padded / intervals;
  const mag = Math.pow(10, Math.floor(Math.log10(Math.max(roughStep, 1e-6))));
  const norm = roughStep / mag;
  let niceNorm = 10;
  if (norm <= 1) niceNorm = 1;
  else if (norm <= 2) niceNorm = 2;
  else if (norm <= 2.5) niceNorm = 2.5;
  else if (norm <= 5) niceNorm = 5;

  let step = niceNorm * mag;
  if (!isPct) {
    step = raw <= 4 ? 1 : Math.max(1, Math.ceil(step));
  } else {
    step = Math.max(0.5, Number(step.toFixed(2)));
  }

  let count = intervals;
  while (step * count < raw && count < 6) {
    count += 1;
  }
  const max = Number((step * count).toFixed(4));
  const ticks = [];
  for (let i = 0; i <= count; i += 1) {
    ticks.push(Number((step * i).toFixed(2)));
  }
  return { max, ticks, isZero: false };
}

export function DeltaBadge({
  value,
  current,
  previous,
  suffix = '%',
  invert = false,
  className = '',
}) {
  const raw = resolveDeltaValue({ value, current, previous, suffix });
  const delta = Math.abs(raw) < 0.05 ? 0 : raw;
  const isUp = delta > 0;
  const isDown = delta < 0;
  const isPositive = (isUp && !invert) || (isDown && invert);
  const isNegative = (isDown && !invert) || (isUp && invert);
  const tone = isPositive ? 'positive' : isNegative ? 'negative' : 'neutral';

  const sign = isUp ? '+' : isDown ? '-' : '';
  const unit = suffix === 'pts' ? ' pts' : '%';
  const formatted = `${sign}${Math.abs(delta).toFixed(1)}${unit}`;
  const srDirection = isUp ? 'increase' : isDown ? 'decrease' : 'no change';

  return (
    <span
      className={`crm-delta-badge crm-delta-${tone} ${className}`.trim()}
      data-tone={tone}
      aria-label={`${formatted} (${srDirection})`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '3px',
        fontVariantNumeric: 'tabular-nums',
        whiteSpace: 'nowrap',
      }}
    >
      <span>{formatted}</span>
      {!isUp && !isDown ? null : (
        <svg
          width="10"
          height="10"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
          style={{ flexShrink: 0, display: 'block' }}
        >
          {isUp ? (
            <path
              d="M6 9.5V2.5M6 2.5L2.75 5.75M6 2.5L9.25 5.75"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : (
            <path
              d="M6 2.5V9.5M6 9.5L2.75 6.25M6 9.5L9.25 6.25"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </svg>
      )}
    </span>
  );
}

export function MiniSparkline({
  data = [],
  prevData = [],
  color = '#B9A6FF',
  width = 96,
  height = 30,
  label = 'Period trend',
}) {
  const uid = useId().replace(/:/g, '');
  const gradId = `crmSparkGrad_${uid}`;

  const geometry = useMemo(() => {
    const cleanCurr = Array.isArray(data) ? data.map((v) => Math.max(0, safeNum(v, 0))) : [];
    const cleanPrev = Array.isArray(prevData) ? prevData.map((v) => Math.max(0, safeNum(v, 0))) : [];
    const padX = 3;
    const padTop = 4;
    const padBot = 4;
    const plotW = Math.max(10, width - padX * 2);
    const plotH = Math.max(8, height - padTop - padBot);
    const baseY = padTop + plotH;

    if (cleanCurr.length === 0) {
      return {
        isEmpty: true,
        baseY,
        padX,
        endX: width - padX,
        currLine: '',
        currArea: '',
        prevLine: '',
        lastPoint: null,
      };
    }

    const maxVal = Math.max(...cleanCurr, ...cleanPrev, 0);
    const toPoints = (arr) => {
      if (arr.length === 0) return [];
      if (arr.length === 1) {
        const y = maxVal > 0 ? baseY - (arr[0] / maxVal) * plotH : baseY - 1;
        return [
          { x: padX, y },
          { x: padX + plotW, y },
        ];
      }
      return arr.map((v, idx) => ({
        x: padX + (idx / (arr.length - 1)) * plotW,
        y: maxVal > 0 ? baseY - (v / maxVal) * plotH : baseY - 1,
      }));
    };

    const currPts = toPoints(cleanCurr);
    const prevPts = toPoints(cleanPrev);
    const currLine = buildMonotonePath(currPts);
    const prevLine = prevPts.length > 0 ? buildMonotonePath(prevPts) : '';
    const first = currPts[0];
    const last = currPts[currPts.length - 1];
    const currArea =
      currLine && first && last
        ? `${currLine} L ${last.x.toFixed(2)} ${baseY.toFixed(2)} L ${first.x.toFixed(2)} ${baseY.toFixed(2)} Z`
        : '';

    return {
      isEmpty: maxVal <= 0,
      baseY,
      padX,
      endX: width - padX,
      currLine,
      currArea,
      prevLine,
      lastPoint: last,
    };
  }, [data, prevData, width, height]);

  return (
    <svg
      className="crm-sparkline"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={label}
      style={{ display: 'block', width: `${width}px`, height: `${height}px`, flexShrink: 0, overflow: 'visible' }}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.32" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {geometry.prevLine ? (
        <path
          d={geometry.prevLine}
          fill="none"
          stroke="#6E6E8A"
          strokeWidth="1.2"
          strokeDasharray="2.5 2.5"
          opacity="0.65"
        />
      ) : null}
      {geometry.currArea && !geometry.isEmpty ? (
        <path d={geometry.currArea} fill={`url(#${gradId})`} />
      ) : null}
      {geometry.currLine ? (
        <path
          d={geometry.currLine}
          fill="none"
          stroke={geometry.isEmpty ? 'rgba(154,154,174,0.35)' : color}
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      ) : (
        <line
          x1={geometry.padX}
          y1={geometry.baseY}
          x2={geometry.endX}
          y2={geometry.baseY}
          stroke="rgba(154,154,174,0.28)"
          strokeWidth="1.25"
          strokeDasharray="3 3"
        />
      )}
      {geometry.lastPoint && !geometry.isEmpty ? (
        <circle
          cx={geometry.lastPoint.x}
          cy={geometry.lastPoint.y}
          r="2.4"
          fill="#EFE6FF"
          stroke={color}
          strokeWidth="1.2"
        />
      ) : null}
    </svg>
  );
}

const SERIES_METRICS = [
  { id: 'visitors', label: 'Visitors', currKey: 'visitors', prevKey: 'prevVisitors', isPct: false },
  { id: 'sessions', label: 'Sessions', currKey: 'sessions', prevKey: 'prevSessions', isPct: false },
  { id: 'pageviews', label: 'Pageviews', currKey: 'pageviews', prevKey: 'prevPageviews', isPct: false },
  { id: 'leads', label: 'Leads', currKey: 'leads', prevKey: 'prevLeads', isPct: false },
  { id: 'chatSessions', label: 'AI Chats', currKey: 'chatSessions', prevKey: 'prevChatSessions', isPct: false },
  {
    id: 'conversionRatePct',
    label: 'Conv. Rate %',
    currKey: 'conversionRatePct',
    prevKey: 'prevConversionRatePct',
    isPct: true,
  },
];

export function DualPeriodLineChart({
  series = [],
  range = {},
  metric: controlledMetric,
  defaultMetric = 'visitors',
  onMetricChange,
}) {
  const [internalMetric, setInternalMetric] = useState(defaultMetric);
  const [activeIndex, setActiveIndex] = useState(null);
  const svgRef = useRef(null);
  const uid = useId().replace(/:/g, '');

  const activeMetricId = controlledMetric || internalMetric;
  const metricDef = SERIES_METRICS.find((m) => m.id === activeMetricId) || SERIES_METRICS[0];

  const handleSelectMetric = (nextId) => {
    if (!controlledMetric) setInternalMetric(nextId);
    setActiveIndex(null);
    onMetricChange?.(nextId);
  };

  const rows = Array.isArray(series) ? series : [];

  const chart = useMemo(() => {
    const W = 860;
    const H = 296;
    const padL = 52;
    const padR = 20;
    const padT = 18;
    const padB = 38;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const baseY = padT + plotH;

    const currVals = rows.map((r) => Math.max(0, safeNum(r?.[metricDef.currKey], 0)));
    const prevVals = rows.map((r) => Math.max(0, safeNum(r?.[metricDef.prevKey], 0)));
    const maxRaw = rows.length > 0 ? Math.max(...currVals, ...prevVals, 0) : 0;
    const scale = computeNiceScale(maxRaw, metricDef.isPct);

    const xAt = (idx) => {
      if (rows.length <= 1) return padL + plotW / 2;
      return padL + (idx / (rows.length - 1)) * plotW;
    };
    const yAt = (val) => {
      const clamped = Math.max(0, safeNum(val, 0));
      return baseY - (clamped / Math.max(scale.max, 1e-6)) * plotH;
    };

    const currPts = rows.map((_, i) => ({ x: xAt(i), y: yAt(currVals[i]) }));
    const prevPts = rows.map((_, i) => ({ x: xAt(i), y: yAt(prevVals[i]) }));

    const currLine = buildMonotonePath(currPts);
    const prevLine = buildMonotonePath(prevPts);

    const makeArea = (line, pts) => {
      if (!line || pts.length === 0) return '';
      if (pts.length === 1) {
        const p = pts[0];
        return `M ${(p.x - 16).toFixed(2)} ${p.y.toFixed(2)} L ${(p.x + 16).toFixed(2)} ${p.y.toFixed(2)} L ${(p.x + 16).toFixed(2)} ${baseY.toFixed(2)} L ${(p.x - 16).toFixed(2)} ${baseY.toFixed(2)} Z`;
      }
      const first = pts[0];
      const last = pts[pts.length - 1];
      return `${line} L ${last.x.toFixed(2)} ${baseY.toFixed(2)} L ${first.x.toFixed(2)} ${baseY.toFixed(2)} Z`;
    };

    const xTickStride = Math.max(1, Math.ceil(rows.length / 7));
    const xTicks = rows
      .map((r, idx) => ({ idx, x: xAt(idx), label: r?.label || `#${idx + 1}` }))
      .filter((_, idx) => idx % xTickStride === 0 || idx === rows.length - 1);

    // Avoid final label colliding with previous sampled tick
    if (xTicks.length >= 2) {
      const prev = xTicks[xTicks.length - 2];
      const last = xTicks[xTicks.length - 1];
      if (last.x - prev.x < 54) {
        xTicks.splice(xTicks.length - 2, 1);
      }
    }

    let summaryCurr = 0;
    let summaryPrev = 0;
    if (metricDef.isPct) {
      const sumLeads = rows.reduce((acc, r) => acc + safeNum(r?.leads, 0), 0);
      const sumVis = rows.reduce((acc, r) => acc + safeNum(r?.visitors, 0), 0);
      const sumPrevLeads = rows.reduce((acc, r) => acc + safeNum(r?.prevLeads, 0), 0);
      const sumPrevVis = rows.reduce((acc, r) => acc + safeNum(r?.prevVisitors, 0), 0);
      summaryCurr =
        sumVis > 0
          ? (sumLeads / sumVis) * 100
          : currVals.length > 0
            ? currVals.reduce((a, b) => a + b, 0) / currVals.length
            : 0;
      summaryPrev =
        sumPrevVis > 0
          ? (sumPrevLeads / sumPrevVis) * 100
          : prevVals.length > 0
            ? prevVals.reduce((a, b) => a + b, 0) / prevVals.length
            : 0;
    } else {
      summaryCurr = currVals.reduce((a, b) => a + b, 0);
      summaryPrev = prevVals.reduce((a, b) => a + b, 0);
    }

    return {
      W,
      H,
      padL,
      padR,
      padT,
      padB,
      plotW,
      plotH,
      baseY,
      currVals,
      prevVals,
      currPts,
      prevPts,
      currLine,
      prevLine,
      currArea: makeArea(currLine, currPts),
      prevArea: makeArea(prevLine, prevPts),
      scale,
      xTicks,
      yAt,
      summaryCurr,
      summaryPrev,
      allZero: rows.length === 0 || maxRaw <= 0,
    };
  }, [rows, metricDef]);

  const resolvePointerIndex = (clientX) => {
    const svg = svgRef.current;
    if (!svg || rows.length === 0) return null;
    const rect = svg.getBoundingClientRect();
    if (rect.width <= 0) return null;
    const svgX = ((clientX - rect.left) / rect.width) * chart.W;
    if (rows.length === 1) return 0;
    const ratio = (svgX - chart.padL) / Math.max(chart.plotW, 1);
    const clamped = Math.max(0, Math.min(1, ratio));
    return Math.round(clamped * (rows.length - 1));
  };

  const handlePointerMove = (e) => {
    if (rows.length === 0) return;
    const idx = resolvePointerIndex(e.clientX);
    if (idx !== null) setActiveIndex(idx);
  };

  const handleKeyDown = (e) => {
    if (rows.length === 0) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveIndex((prev) => (prev === null ? 0 : Math.min(rows.length - 1, prev + 1)));
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveIndex((prev) => (prev === null ? rows.length - 1 : Math.max(0, prev - 1)));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setActiveIndex(rows.length - 1);
    } else if (e.key === 'Escape') {
      setActiveIndex(null);
    }
  };

  const safeIdx =
    activeIndex !== null && activeIndex >= 0 && activeIndex < rows.length ? activeIndex : null;
  const activeRow = safeIdx !== null ? rows[safeIdx] : null;
  const activeCurr = safeIdx !== null ? chart.currVals[safeIdx] : 0;
  const activePrev = safeIdx !== null ? chart.prevVals[safeIdx] : 0;
  const activePt = safeIdx !== null ? chart.currPts[safeIdx] : null;
  const activePrevPt = safeIdx !== null ? chart.prevPts[safeIdx] : null;

  const formatMetricVal = (v) => (metricDef.isPct ? formatPct(v, 2) : formatInt(v));
  const rawDiff = activeCurr - activePrev;
  const signedRawDiff = metricDef.isPct
    ? formatSignedPts(rawDiff, 2)
    : `${rawDiff > 0 ? '+' : rawDiff < 0 ? '-' : ''}${formatInt(Math.abs(rawDiff))}`;

  const tooltipAlignRight = safeIdx !== null && rows.length > 1 && safeIdx > rows.length * 0.6;
  const tooltipLeftPct =
    activePt !== null ? Math.max(6, Math.min(94, (activePt.x / chart.W) * 100)) : 50;

  const currGradId = `crmCurrArea_${uid}`;
  const prevGradId = `crmPrevArea_${uid}`;
  const glowFilterId = `crmLineGlow_${uid}`;

  const compareLabelText =
    range?.compare === 'prev_year' ? 'Prior year window' : 'Previous period';

  return (
    <section
      className="crm-card crm-chart-card crm-timeseries-card"
      data-crm-timeseries=""
      aria-label="Period-over-period performance trend"
    >
      <div className="crm-chart-header">
        <div className="crm-chart-title-group">
          <h3 className="crm-chart-title">Period-over-Period Trend</h3>
          <p className="crm-chart-subtitle">
            <span className="crm-legend-item">
              <span className="crm-legend-swatch crm-legend-swatch-current" aria-hidden="true" />
              <span>
                Current:{' '}
                <strong className="crm-tabular">{formatMetricVal(chart.summaryCurr)}</strong>
              </span>
            </span>
            <span className="crm-legend-item">
              <span className="crm-legend-swatch crm-legend-swatch-prev" aria-hidden="true" />
              <span>
                {compareLabelText}:{' '}
                <strong className="crm-tabular">{formatMetricVal(chart.summaryPrev)}</strong>
              </span>
            </span>
            <DeltaBadge
              current={chart.summaryCurr}
              previous={chart.summaryPrev}
              suffix={metricDef.isPct ? 'pts' : '%'}
            />
          </p>
        </div>

        <div className="crm-metric-tabs" role="tablist" aria-label="Select timeseries metric">
          {SERIES_METRICS.map((m) => {
            const selected = m.id === metricDef.id;
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={selected}
                className={`crm-metric-tab ${selected ? 'is-active' : ''}`.trim()}
                onClick={() => handleSelectMetric(m.id)}
              >
                {m.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        className="crm-svg-stage"
        tabIndex={0}
        role="group"
        aria-label={`${metricDef.label} comparison chart. Current period ${formatMetricVal(chart.summaryCurr)} versus comparison period ${formatMetricVal(chart.summaryPrev)}. Use Left and Right arrow keys to inspect each bucket.`}
        onKeyDown={handleKeyDown}
        onBlur={() => setActiveIndex(null)}
        style={{ position: 'relative', width: '100%', minWidth: 0 }}
      >
        <svg
          ref={svgRef}
          className="crm-timeseries-svg"
          viewBox={`0 0 ${chart.W} ${chart.H}`}
          width="100%"
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            overflow: 'visible',
            touchAction: 'pan-y',
            userSelect: 'none',
          }}
          onPointerMove={handlePointerMove}
          onPointerDown={handlePointerMove}
          onPointerLeave={() => setActiveIndex(null)}
        >
          <defs>
            <linearGradient id={currGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B9A6FF" stopOpacity="0.30" />
              <stop offset="88%" stopColor="#B9A6FF" stopOpacity="0.02" />
              <stop offset="100%" stopColor="#B9A6FF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={prevGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6E6E8A" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#6E6E8A" stopOpacity="0" />
            </linearGradient>
            <filter id={glowFilterId} x="-10%" y="-20%" width="120%" height="140%">
              <feGaussianBlur stdDeviation="3.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Horizontal Y-axis gridlines & labels */}
          {chart.scale.ticks.map((tick) => {
            const y = chart.yAt(tick);
            const tickLabel = metricDef.isPct
              ? `${Number(tick.toFixed(1))}%`
              : formatCompact(tick);
            return (
              <g key={`ytick_${tick}`}>
                <line
                  x1={chart.padL}
                  y1={y}
                  x2={chart.W - chart.padR}
                  y2={y}
                  stroke={tick === 0 ? 'rgba(255,255,255,0.13)' : 'rgba(255,255,255,0.06)'}
                  strokeWidth="1"
                />
                <text
                  x={chart.padL - 10}
                  y={y + 4}
                  textAnchor="end"
                  fill="#9A9AAE"
                  fontSize="11.5"
                  style={{ fontVariantNumeric: 'tabular-nums' }}
                >
                  {tickLabel}
                </text>
              </g>
            );
          })}

          {/* X-axis date labels */}
          {chart.xTicks.map((t) => (
            <text
              key={`xtick_${t.idx}`}
              x={t.x}
              y={chart.H - 10}
              textAnchor={
                t.idx === 0 && rows.length > 1
                  ? 'start'
                  : t.idx === rows.length - 1 && rows.length > 1
                    ? 'end'
                    : 'middle'
              }
              fill="#9A9AAE"
              fontSize="11.5"
              style={{ fontVariantNumeric: 'tabular-nums' }}
            >
              {t.label}
            </text>
          ))}

          {/* Comparison period area & dashed line */}
          {!chart.allZero && chart.prevArea ? (
            <path d={chart.prevArea} fill={`url(#${prevGradId})`} />
          ) : null}
          {chart.prevLine ? (
            <path
              d={chart.prevLine}
              fill="none"
              stroke="#6E6E8A"
              strokeWidth="1.75"
              strokeDasharray="5 4"
              strokeLinecap="round"
            />
          ) : null}

          {/* Current period gradient fill & glowing primary line */}
          {!chart.allZero && chart.currArea ? (
            <path d={chart.currArea} fill={`url(#${currGradId})`} />
          ) : null}
          {chart.currLine ? (
            <path
              d={chart.currLine}
              fill="none"
              stroke="#B9A6FF"
              strokeWidth="2.4"
              strokeLinecap="round"
              filter={chart.allZero ? undefined : `url(#${glowFilterId})`}
            />
          ) : (
            <line
              x1={chart.padL}
              y1={chart.baseY}
              x2={chart.W - chart.padR}
              y2={chart.baseY}
              stroke="rgba(185, 166, 255, 0.35)"
              strokeWidth="1.5"
            />
          )}

          {/* Data point dots when bucket count is compact */}
          {!chart.allZero && rows.length <= 36
            ? chart.currPts.map((pt, idx) => (
                <circle
                  key={`pt_${idx}`}
                  cx={pt.x}
                  cy={pt.y}
                  r={safeIdx === idx ? 4.8 : 2.8}
                  fill={safeIdx === idx ? '#EFE6FF' : '#0c0c11'}
                  stroke="#B9A6FF"
                  strokeWidth={safeIdx === idx ? 2.2 : 1.75}
                />
              ))
            : null}

          {/* Active hover crosshair & point highlights */}
          {activePt && safeIdx !== null ? (
            <g pointerEvents="none">
              <line
                x1={activePt.x}
                y1={chart.padT}
                x2={activePt.x}
                y2={chart.baseY}
                stroke="rgba(185, 166, 255, 0.42)"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              {activePrevPt ? (
                <circle
                  cx={activePrevPt.x}
                  cy={activePrevPt.y}
                  r="4"
                  fill="#0c0c11"
                  stroke="#6E6E8A"
                  strokeWidth="2"
                />
              ) : null}
              <circle
                cx={activePt.x}
                cy={activePt.y}
                r="8"
                fill="rgba(185, 166, 255, 0.18)"
              />
              <circle
                cx={activePt.x}
                cy={activePt.y}
                r="4.5"
                fill="#EFE6FF"
                stroke="#B9A6FF"
                strokeWidth="2"
              />
            </g>
          ) : null}
        </svg>

        {chart.allZero ? (
          <div className="crm-chart-empty-pill" role="status">
            Awaiting traffic in selected window
          </div>
        ) : null}

        {activeRow && activePt ? (
          <div
            className="crm-tooltip crm-timeseries-tooltip"
            role="status"
            aria-live="polite"
            style={{
              position: 'absolute',
              top: '12px',
              left: `${tooltipLeftPct}%`,
              transform: tooltipAlignRight
                ? 'translateX(calc(-100% - 14px))'
                : 'translateX(14px)',
              pointerEvents: 'none',
              zIndex: 20,
            }}
          >
            <div className="crm-tooltip-title">{metricDef.label}</div>
            <div className="crm-tooltip-row">
              <span className="crm-tooltip-label">
                <span className="crm-dot crm-dot-current" aria-hidden="true" />
                {activeRow.label || `Bucket ${safeIdx + 1}`}
              </span>
              <strong className="crm-tooltip-val crm-tabular">
                {formatMetricVal(activeCurr)}
              </strong>
            </div>
            <div className="crm-tooltip-row">
              <span className="crm-tooltip-label">
                <span className="crm-dot crm-dot-prev" aria-hidden="true" />
                {activeRow.compareLabel || 'Comparison'}
              </span>
              <span className="crm-tooltip-val crm-tabular crm-muted">
                {formatMetricVal(activePrev)}
              </span>
            </div>
            <div className="crm-tooltip-footer">
              <span className="crm-tabular crm-muted">{signedRawDiff}</span>
              <DeltaBadge
                current={activeCurr}
                previous={activePrev}
                suffix={metricDef.isPct ? 'pts' : '%'}
              />
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

const DEFAULT_FUNNEL_STAGES = [
  { key: 'visitors', label: 'Visitors' },
  { key: 'engaged', label: 'Engaged' },
  { key: 'intent', label: 'Intent' },
  { key: 'scoped', label: 'Scoped' },
  { key: 'leads', label: 'Converted Leads' },
];

export function ConversionFunnelChart({ funnel = [] }) {
  const stages = useMemo(() => {
    const incoming = Array.isArray(funnel) && funnel.length > 0 ? funnel : DEFAULT_FUNNEL_STAGES;
    const topCurr = Math.max(safeNum(incoming[0]?.current, 0), 0);
    const topPrev = Math.max(safeNum(incoming[0]?.previous, 0), 0);
    const maxCount = Math.max(
      topCurr,
      topPrev,
      ...incoming.map((s) => Math.max(safeNum(s?.current, 0), safeNum(s?.previous, 0))),
      1
    );

    return incoming.map((stage, idx) => {
      const curr = Math.max(0, safeNum(stage?.current, 0));
      const prev = Math.max(0, safeNum(stage?.previous, 0));
      const prevStageCurr = idx > 0 ? Math.max(0, safeNum(incoming[idx - 1]?.current, 0)) : curr;

      const rateFromTopPct =
        stage?.rateFromTopPct !== undefined && stage?.rateFromTopPct !== null
          ? safeNum(stage.rateFromTopPct, 0)
          : topCurr > 0
            ? (curr / topCurr) * 100
            : idx === 0 && curr > 0
              ? 100
              : 0;

      const prevRateFromTopPct =
        stage?.prevRateFromTopPct !== undefined && stage?.prevRateFromTopPct !== null
          ? safeNum(stage.prevRateFromTopPct, 0)
          : topPrev > 0
            ? (prev / topPrev) * 100
            : idx === 0 && prev > 0
              ? 100
              : 0;

      const stepRatePct =
        idx === 0
          ? 100
          : stage?.stepRatePct !== undefined && stage?.stepRatePct !== null
            ? safeNum(stage.stepRatePct, 0)
            : prevStageCurr > 0
              ? (curr / prevStageCurr) * 100
              : 0;

      const dropOffPct = idx === 0 ? 0 : Math.max(0, 100 - stepRatePct);
      const currWidthPct = curr > 0 ? Math.max(2.5, Math.min(100, (curr / maxCount) * 100)) : 0;
      const prevWidthPct = prev > 0 ? Math.max(2.5, Math.min(100, (prev / maxCount) * 100)) : 0;

      return {
        key: stage?.key || `stage_${idx}`,
        label: stage?.label || DEFAULT_FUNNEL_STAGES[idx]?.label || `Stage ${idx + 1}`,
        curr,
        prev,
        rateFromTopPct,
        prevRateFromTopPct,
        stepRatePct,
        dropOffPct,
        deltaPct: stage?.deltaPct,
        currWidthPct,
        prevWidthPct,
        isFinal: idx === incoming.length - 1,
      };
    });
  }, [funnel]);

  return (
    <section
      className="crm-card crm-chart-card crm-funnel"
      data-crm-funnel=""
      aria-label="5-stage comparative conversion funnel"
    >
      <div className="crm-chart-header">
        <div className="crm-chart-title-group">
          <h3 className="crm-chart-title">Conversion Funnel</h3>
          <p className="crm-chart-subtitle">
            Current stage progression overlaid against prior-period ghost baseline
          </p>
        </div>
      </div>

      <div className="crm-funnel-list">
        {stages.map((s, idx) => (
          <div key={s.key} className="crm-funnel-stage">
            <div className="crm-funnel-stage-top">
              <div className="crm-funnel-stage-name">
                <span className="crm-funnel-title">{s.label}</span>
                <span className="crm-funnel-step-meta crm-tabular">
                  {idx === 0
                    ? 'Entry cohort'
                    : `${formatPct(s.stepRatePct, 1)} step keep · ${formatPct(s.dropOffPct, 1)} drop`}
                </span>
              </div>

              <div className="crm-funnel-stage-stats crm-tabular">
                <span className="crm-funnel-count">{formatInt(s.curr)}</span>
                <span className="crm-funnel-share">
                  {formatPct(s.rateFromTopPct, 1)} of visitors
                </span>
                <DeltaBadge value={s.deltaPct} current={s.curr} previous={s.prev} />
              </div>
            </div>

            <div
              className="crm-funnel-bar-track"
              style={{ position: 'relative', width: '100%', height: '22px' }}
            >
              {s.prevWidthPct > 0 ? (
                <div
                  className="crm-funnel-bar-prev"
                  title={`Previous period: ${formatInt(s.prev)} (${formatPct(s.prevRateFromTopPct, 1)} of visitors)`}
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: '2px',
                    bottom: '2px',
                    width: `${s.prevWidthPct}%`,
                  }}
                />
              ) : null}
              {s.currWidthPct > 0 ? (
                <div
                  className={`crm-funnel-bar-curr ${s.isFinal ? 'is-final' : ''}`.trim()}
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: '4px',
                    bottom: '4px',
                    width: `${s.currWidthPct}%`,
                  }}
                />
              ) : null}
            </div>

            <div className="crm-funnel-stage-foot crm-tabular">
              <span>
                vs {formatInt(s.prev)} prev ({formatPct(s.prevRateFromTopPct, 1)})
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const CANONICAL_CHANNELS = ['Direct', 'Organic Search', 'Paid Ads', 'Social', 'Referral'];

export function ChannelComparisonChart({ channels = [], campaigns = [] }) {
  const [utmSort, setUtmSort] = useState({ key: 'visitors', dir: 'desc' });

  const normalizedChannels = useMemo(() => {
    const byName = new Map();
    if (Array.isArray(channels)) {
      for (const item of channels) {
        const name = item?.channel || 'Direct';
        byName.set(name, {
          channel: name,
          visitors: Math.max(0, safeNum(item?.visitors, 0)),
          prevVisitors: Math.max(0, safeNum(item?.prevVisitors, 0)),
          deltaPct: item?.deltaPct,
          sessions: Math.max(0, safeNum(item?.sessions, 0)),
          leads: Math.max(0, safeNum(item?.leads, 0)),
          prevLeads: Math.max(0, safeNum(item?.prevLeads, 0)),
          conversionRatePct: Math.max(0, safeNum(item?.conversionRatePct, 0)),
        });
      }
    }
    for (const canonical of CANONICAL_CHANNELS) {
      if (!byName.has(canonical)) {
        byName.set(canonical, {
          channel: canonical,
          visitors: 0,
          prevVisitors: 0,
          deltaPct: 0,
          sessions: 0,
          leads: 0,
          prevLeads: 0,
          conversionRatePct: 0,
        });
      }
    }
    const list = Array.from(byName.values()).sort(
      (a, b) => b.visitors - a.visitors || b.prevVisitors - a.prevVisitors
    );
    const maxVis = Math.max(
      ...list.map((c) => Math.max(c.visitors, c.prevVisitors)),
      1
    );
    return list.map((c) => ({
      ...c,
      currPct: c.visitors > 0 ? Math.max(2, (c.visitors / maxVis) * 100) : 0,
      prevPct: c.prevVisitors > 0 ? Math.max(2, (c.prevVisitors / maxVis) * 100) : 0,
    }));
  }, [channels]);

  const sortedCampaigns = useMemo(() => {
    const list = Array.isArray(campaigns) ? [...campaigns] : [];
    const { key, dir } = utmSort;
    const mul = dir === 'asc' ? 1 : -1;
    list.sort((a, b) => (safeNum(a?.[key], 0) - safeNum(b?.[key], 0)) * mul);
    return list;
  }, [campaigns, utmSort]);

  const toggleSort = (key) => {
    setUtmSort((prev) =>
      prev.key === key
        ? { key, dir: prev.dir === 'desc' ? 'asc' : 'desc' }
        : { key, dir: 'desc' }
    );
  };

  return (
    <section
      className="crm-card crm-chart-card crm-channels-panel"
      data-crm-channels=""
      aria-label="Acquisition channels and UTM campaign attribution"
    >
      <div className="crm-chart-header">
        <div className="crm-chart-title-group">
          <h3 className="crm-chart-title">Acquisition &amp; UTM Attribution</h3>
          <p className="crm-chart-subtitle">
            Direct includes visits with no identifiable source. Paid Ads indicates ad tags or ad click IDs, not verified spend.
          </p>
        </div>
      </div>

      <div className="crm-channel-bars">
        {normalizedChannels.map((ch) => (
          <div key={ch.channel} className="crm-channel-row">
            <div className="crm-channel-head">
              <span className="crm-channel-name">{ch.channel}</span>
              <div className="crm-channel-metrics crm-tabular">
                <span>
                  <strong>{formatInt(ch.visitors)}</strong>{' '}
                  <span className="crm-muted">vs {formatInt(ch.prevVisitors)}</span>
                </span>
                <span className="crm-channel-leads">
                  {formatInt(ch.leads)} leads ({formatPct(ch.conversionRatePct, 1)})
                </span>
                <DeltaBadge
                  value={ch.deltaPct}
                  current={ch.visitors}
                  previous={ch.prevVisitors}
                />
              </div>
            </div>
            <div className="crm-dual-bars">
              <div className="crm-dual-bar-line">
                <div
                  className="crm-dual-bar-fill crm-dual-bar-curr"
                  style={{ width: `${ch.currPct}%` }}
                />
              </div>
              <div className="crm-dual-bar-line">
                <div
                  className="crm-dual-bar-fill crm-dual-bar-prev"
                  style={{ width: `${ch.prevPct}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="crm-utm-section">
        <div className="crm-subsection-bar">
          <h4 className="crm-subsection-title">UTM Campaigns</h4>
          <span className="crm-muted crm-tabular">{sortedCampaigns.length} tracked</span>
        </div>

        {sortedCampaigns.length === 0 ? (
          <p className="crm-empty-note">
            No UTM-tagged sessions in this window. Links tagged with{' '}
            <code>utm_source</code>, <code>utm_medium</code>, and <code>utm_campaign</code>{' '}
            appear here automatically.
          </p>
        ) : (
          <div className="crm-table-wrap">
            <table className="crm-table crm-utm-table">
              <thead>
                <tr>
                  <th scope="col">Source / Medium / Campaign</th>
                  <th
                    scope="col"
                    className="is-num"
                    aria-sort={
                      utmSort.key === 'visitors'
                        ? utmSort.dir === 'desc'
                          ? 'descending'
                          : 'ascending'
                        : 'none'
                    }
                  >
                    <button
                      type="button"
                      className="crm-th-sort"
                      onClick={() => toggleSort('visitors')}
                    >
                      Visitors
                    </button>
                  </th>
                  <th
                    scope="col"
                    className="is-num"
                    aria-sort={
                      utmSort.key === 'leads'
                        ? utmSort.dir === 'desc'
                          ? 'descending'
                          : 'ascending'
                        : 'none'
                    }
                  >
                    <button
                      type="button"
                      className="crm-th-sort"
                      onClick={() => toggleSort('leads')}
                    >
                      Leads
                    </button>
                  </th>
                  <th
                    scope="col"
                    className="is-num"
                    aria-sort={
                      utmSort.key === 'conversionRatePct'
                        ? utmSort.dir === 'desc'
                          ? 'descending'
                          : 'ascending'
                        : 'none'
                    }
                  >
                    <button
                      type="button"
                      className="crm-th-sort"
                      onClick={() => toggleSort('conversionRatePct')}
                    >
                      Conv. %
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody>
                {sortedCampaigns.map((c, idx) => {
                  const src = c?.source || '(direct)';
                  const med = c?.medium || '(none)';
                  const camp = c?.campaign || '(not set)';
                  return (
                    <tr key={`${src}_${med}_${camp}_${idx}`}>
                      <td>
                        <div className="crm-utm-cell">
                          <span className="crm-utm-primary">
                            {src} / {med}
                          </span>
                          <span className="crm-utm-secondary">{camp}</span>
                        </div>
                      </td>
                      <td className="is-num crm-tabular">{formatInt(c?.visitors)}</td>
                      <td className="is-num crm-tabular">{formatInt(c?.leads)}</td>
                      <td className="is-num crm-tabular">
                        {formatPct(c?.conversionRatePct, 1)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

const DONUT_PALETTE = ['#B9A6FF', '#34D399', '#60A5FA', '#FBBF24', '#F472B6'];

export function DonutChart({
  items = [],
  centerLabel = 'Sessions',
  centerValue,
  size = 160,
  thickness = 20,
}) {
  const [hoverIdx, setHoverIdx] = useState(null);

  const ring = useMemo(() => {
    const clean = Array.isArray(items)
      ? items.map((it, idx) => ({
          key: it?.key || `slice_${idx}`,
          label: it?.label || it?.key || `Item ${idx + 1}`,
          count: Math.max(0, safeNum(it?.count, 0)),
          color: it?.color || DONUT_PALETTE[idx % DONUT_PALETTE.length],
        }))
      : [];

    const total = clean.reduce((sum, it) => sum + it.count, 0);
    const r = (size - thickness) / 2 - 4;
    const circumference = 2 * Math.PI * r;
    const activeSlices = clean.filter((c) => c.count > 0);
    const gapPx = activeSlices.length > 1 ? 3 : 0;

    let accFraction = 0;
    const segments = clean.map((it, idx) => {
      const frac = total > 0 ? it.count / total : 0;
      const rawLen = frac * circumference;
      const segLen = rawLen > gapPx ? rawLen - gapPx : rawLen;
      const dashOffset = -accFraction * circumference;
      accFraction += frac;
      return {
        ...it,
        idx,
        pct: frac * 100,
        segLen,
        dashOffset,
      };
    });

    return { total, r, circumference, segments };
  }, [items, size, thickness]);

  const activeSeg =
    hoverIdx !== null && ring.segments[hoverIdx] ? ring.segments[hoverIdx] : null;
  const displayTop = activeSeg
    ? formatInt(activeSeg.count)
    : centerValue !== undefined
      ? centerValue
      : formatInt(ring.total);
  const displaySub = activeSeg
    ? `${activeSeg.label} (${formatPct(activeSeg.pct, 0)})`
    : centerLabel;

  const cx = size / 2;
  const cy = size / 2;

  return (
    <div
      className="crm-donut-wrap"
      style={{
        position: 'relative',
        width: `${size}px`,
        height: `${size}px`,
        flexShrink: 0,
      }}
    >
      <svg
        className="crm-donut-svg"
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-label={`${centerLabel} breakdown`}
        style={{ display: 'block', width: `${size}px`, height: `${size}px` }}
      >
        <circle
          cx={cx}
          cy={cy}
          r={ring.r}
          fill="none"
          stroke="rgba(255, 255, 255, 0.06)"
          strokeWidth={thickness}
        />
        <g transform={`rotate(-90 ${cx} ${cy})`}>
          {ring.total > 0
            ? ring.segments.map((seg) =>
                seg.count > 0 ? (
                  <circle
                    key={seg.key}
                    cx={cx}
                    cy={cy}
                    r={ring.r}
                    fill="none"
                    stroke={seg.color}
                    strokeWidth={hoverIdx === seg.idx ? thickness + 3 : thickness}
                    strokeDasharray={`${seg.segLen.toFixed(2)} ${ring.circumference.toFixed(2)}`}
                    strokeDashoffset={seg.dashOffset.toFixed(2)}
                    style={{ cursor: 'pointer', transition: 'stroke-width 150ms ease' }}
                    onPointerEnter={() => setHoverIdx(seg.idx)}
                    onPointerLeave={() => setHoverIdx(null)}
                  />
                ) : null
              )
            : null}
        </g>
      </svg>
      <div
        className="crm-donut-center"
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
          textAlign: 'center',
          padding: '16px',
        }}
      >
        <strong className="crm-donut-total crm-tabular">{displayTop}</strong>
        <span className="crm-donut-label">{displaySub}</span>
      </div>
    </div>
  );
}

const DOW_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const DOW_FULL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function ActivityHeatmap({ heatmap = [], defaultMode = 'sessions' }) {
  const [mode, setMode] = useState(defaultMode);
  const [activeCell, setActiveCell] = useState(null);

  const matrix = useMemo(() => {
    const grid = Array.from({ length: 7 }, (_, dow) =>
      Array.from({ length: 24 }, (__, hour) => ({
        dow,
        hour,
        sessions: 0,
        leads: 0,
      }))
    );

    if (Array.isArray(heatmap)) {
      for (const slot of heatmap) {
        const d = Math.trunc(safeNum(slot?.dow, -1));
        const h = Math.trunc(safeNum(slot?.hour, -1));
        if (d >= 0 && d <= 6 && h >= 0 && h <= 23) {
          grid[d][h] = {
            dow: d,
            hour: h,
            sessions: Math.max(0, safeNum(slot?.sessions, 0)),
            leads: Math.max(0, safeNum(slot?.leads, 0)),
          };
        }
      }
    }

    let maxSessions = 0;
    let maxLeads = 0;
    let peakSlot = null;
    for (let d = 0; d < 7; d += 1) {
      for (let h = 0; h < 24; h += 1) {
        const cell = grid[d][h];
        if (cell.sessions > maxSessions) maxSessions = cell.sessions;
        if (cell.leads > maxLeads) maxLeads = cell.leads;
        const metricVal = mode === 'leads' ? cell.leads : cell.sessions;
        const peakVal = peakSlot ? (mode === 'leads' ? peakSlot.leads : peakSlot.sessions) : 0;
        if (metricVal > peakVal) peakSlot = cell;
      }
    }

    return {
      grid,
      maxVal: mode === 'leads' ? maxLeads : maxSessions,
      peakSlot,
    };
  }, [heatmap, mode]);

  const cellColor = (val) => {
    if (val <= 0 || matrix.maxVal <= 0) return 'rgba(255, 255, 255, 0.035)';
    const intensity = Math.pow(Math.min(1, val / matrix.maxVal), 0.72);
    if (mode === 'leads') {
      const alpha = (0.22 + 0.72 * intensity).toFixed(3);
      return `rgba(52, 211, 153, ${alpha})`;
    }
    const alpha = (0.18 + 0.74 * intensity).toFixed(3);
    return `rgba(185, 166, 255, ${alpha})`;
  };

  const W = 780;
  const H = 224;
  const padL = 44;
  const padR = 12;
  const padT = 26;
  const padB = 12;
  const cellGap = 3;
  const cellW = (W - padL - padR - cellGap * 23) / 24;
  const cellH = (H - padT - padB - cellGap * 6) / 7;

  const handleGridKeyDown = (e) => {
    const cur = activeCell || { dow: 0, hour: 0 };
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveCell({ dow: cur.dow, hour: (cur.hour + 1) % 24 });
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveCell({ dow: cur.dow, hour: (cur.hour + 23) % 24 });
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveCell({ dow: (cur.dow + 1) % 7, hour: cur.hour });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveCell({ dow: (cur.dow + 6) % 7, hour: cur.hour });
    } else if (e.key === 'Escape') {
      setActiveCell(null);
    }
  };

  const hovered =
    activeCell && matrix.grid[activeCell.dow]?.[activeCell.hour]
      ? matrix.grid[activeCell.dow][activeCell.hour]
      : null;

  const hoveredX =
    hovered !== null ? padL + hovered.hour * (cellW + cellGap) + cellW / 2 : 0;
  const hoveredY =
    hovered !== null ? padT + hovered.dow * (cellH + cellGap) : 0;
  const tipLeftPct = Math.max(8, Math.min(92, (hoveredX / W) * 100));
  const tipRightSide = hovered !== null && hovered.hour >= 15;

  const formatHourSlot = (h) => `${String(h).padStart(2, '0')}:00–${String(h).padStart(2, '0')}:59`;

  return (
    <section
      className="crm-card crm-chart-card crm-heatmap"
      data-crm-heatmap=""
      aria-label="7 by 24 hourly traffic and lead conversion heatmap"
    >
      <div className="crm-chart-header">
        <div className="crm-chart-title-group">
          <h3 className="crm-chart-title">7×24 Activity &amp; Conversion Heatmap</h3>
          <p className="crm-chart-subtitle">
            {matrix.peakSlot
              ? `Peak ${mode === 'leads' ? 'conversions' : 'traffic'}: ${DOW_FULL[matrix.peakSlot.dow]} ${String(matrix.peakSlot.hour).padStart(2, '0')}:00 (${formatInt(mode === 'leads' ? matrix.peakSlot.leads : matrix.peakSlot.sessions)} ${mode})`
              : 'Hourly session and lead density across the week'}
          </p>
        </div>

        <div className="crm-metric-tabs" role="tablist" aria-label="Select heatmap metric">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'sessions'}
            className={`crm-metric-tab ${mode === 'sessions' ? 'is-active' : ''}`.trim()}
            onClick={() => setMode('sessions')}
          >
            Sessions
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'leads'}
            className={`crm-metric-tab ${mode === 'leads' ? 'is-active' : ''}`.trim()}
            onClick={() => setMode('leads')}
          >
            Leads
          </button>
        </div>
      </div>

      <div
        className="crm-svg-stage crm-heatmap-stage"
        tabIndex={0}
        role="group"
        aria-label={`Weekly 24-hour ${mode} heatmap. Use arrow keys to inspect hourly cells.`}
        onKeyDown={handleGridKeyDown}
        onBlur={() => setActiveCell(null)}
        style={{ position: 'relative', width: '100%', minWidth: 0 }}
      >
        <svg
          className="crm-heatmap-svg"
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}
          onPointerLeave={() => setActiveCell(null)}
        >
          {/* Hour column headers */}
          {Array.from({ length: 24 }, (_, h) =>
            h % 3 === 0 || h === 23 ? (
              <text
                key={`hh_${h}`}
                x={padL + h * (cellW + cellGap) + cellW / 2}
                y={15}
                textAnchor="middle"
                fill="#9A9AAE"
                fontSize="10.5"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {String(h).padStart(2, '0')}
              </text>
            ) : null
          )}

          {/* 7 day rows x 24 hour cells */}
          {matrix.grid.map((row, d) => {
            const y = padT + d * (cellH + cellGap);
            return (
              <g key={`d_${d}`}>
                <text
                  x={padL - 8}
                  y={y + cellH / 2 + 4}
                  textAnchor="end"
                  fill="#9A9AAE"
                  fontSize="11"
                >
                  {DOW_SHORT[d]}
                </text>
                {row.map((cell) => {
                  const x = padL + cell.hour * (cellW + cellGap);
                  const val = mode === 'leads' ? cell.leads : cell.sessions;
                  const isFocused =
                    hovered?.dow === cell.dow && hovered?.hour === cell.hour;
                  return (
                    <rect
                      key={`c_${cell.dow}_${cell.hour}`}
                      x={x}
                      y={y}
                      width={cellW}
                      height={cellH}
                      rx="4"
                      ry="4"
                      fill={cellColor(val)}
                      stroke={
                        isFocused
                          ? '#EFE6FF'
                          : val > 0
                            ? 'rgba(255,255,255,0.12)'
                            : 'rgba(255,255,255,0.04)'
                      }
                      strokeWidth={isFocused ? '1.6' : '1'}
                      style={{ cursor: 'pointer' }}
                      onPointerEnter={() => setActiveCell({ dow: cell.dow, hour: cell.hour })}
                    />
                  );
                })}
              </g>
            );
          })}
        </svg>

        {hovered ? (
          <div
            className="crm-tooltip crm-heatmap-tooltip"
            role="status"
            aria-live="polite"
            style={{
              position: 'absolute',
              top: `${Math.max(4, (hoveredY / H) * 100)}%`,
              left: `${tipLeftPct}%`,
              transform: tipRightSide
                ? 'translate(calc(-100% - 12px), -18%)'
                : 'translate(12px, -18%)',
              pointerEvents: 'none',
              zIndex: 20,
            }}
          >
            <div className="crm-tooltip-title">
              {DOW_FULL[hovered.dow]} · {formatHourSlot(hovered.hour)}
            </div>
            <div className="crm-tooltip-row">
              <span className="crm-tooltip-label">Sessions</span>
              <strong className="crm-tooltip-val crm-tabular">
                {formatInt(hovered.sessions)}
              </strong>
            </div>
            <div className="crm-tooltip-row">
              <span className="crm-tooltip-label">Captured Leads</span>
              <strong
                className="crm-tooltip-val crm-tabular"
                style={{ color: hovered.leads > 0 ? '#34D399' : '#F4F4F8' }}
              >
                {formatInt(hovered.leads)}
              </strong>
            </div>
            {hovered.sessions > 0 ? (
              <div className="crm-tooltip-row">
                <span className="crm-tooltip-label">Slot Conv.</span>
                <span className="crm-tooltip-val crm-tabular crm-muted">
                  {formatPct((hovered.leads / hovered.sessions) * 100, 1)}
                </span>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="crm-heatmap-legend">
        <span className="crm-muted">Low</span>
        {[0, 0.25, 0.5, 0.75, 1].map((step) => (
          <span
            key={step}
            className="crm-heatmap-swatch"
            aria-hidden="true"
            style={{
              width: '14px',
              height: '14px',
              borderRadius: '3px',
              display: 'inline-block',
              background:
                step === 0
                  ? 'rgba(255, 255, 255, 0.04)'
                  : mode === 'leads'
                    ? `rgba(52, 211, 153, ${(0.22 + 0.72 * step).toFixed(2)})`
                    : `rgba(185, 166, 255, ${(0.18 + 0.74 * step).toFixed(2)})`,
              border: '1px solid rgba(255, 255, 255, 0.08)',
            }}
          />
        ))}
        <span className="crm-muted">
          Peak ({formatInt(matrix.maxVal)} {mode})
        </span>
      </div>
    </section>
  );
}
