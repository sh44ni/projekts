'use client';

import { useMemo, useState } from 'react';
import { compareCosts, EXAMPLE_TCO, EXAMPLE_WALLET } from '../../lib/cost-models.mjs';
import { trackEvent } from '../../lib/analytics';

export default function CostCalculator({ mode = 'tco' }) {
  const wallet = mode === 'wallet';
  const example = wallet ? EXAMPLE_WALLET : EXAMPLE_TCO;
  const [values, setValues] = useState(() => Object.fromEntries(Object.keys(example).map(k => [k, k === 'months' ? '24' : '0'])));
  const [currency, setCurrency] = useState('USD');
  const [touched, setTouched] = useState(false);
  const result = useMemo(() => { try { return { data: compareCosts(values) }; } catch (e) { return { error: e.message }; } }, [values]);
  const money = n => new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 0 }).format(n);
  const update = (key, value) => {
    setValues(v => ({ ...v, [key]: value }));
    if (!touched) { setTouched(true); trackEvent('tool_used', { tool: mode }); }
  };
  const field = (key, label, max = 1e9) => <div className="pv-cost-field" key={key}><label htmlFor={`cost-${key}`}>{label}</label><input id={`cost-${key}`} type="number" inputMode="decimal" min={key === 'months' ? 1 : 0} max={max} step={key === 'months' ? 1 : 'any'} value={values[key]} onChange={e => update(key, e.target.value)} aria-describedby="cost-assumptions" /></div>;
  return <div className="pv-cost-calculator">
    <div className="pv-cost-toolbar"><div className="pv-cost-field"><label htmlFor="cost-currency">Display currency</label><select id="cost-currency" value={currency} onChange={e => setCurrency(e.target.value)}><option>USD</option><option>GBP</option><option>EUR</option><option>OMR</option><option>PKR</option></select></div>{field('months', 'Comparison period in months', 120)}{field('adminRate', 'Internal admin cost per hour')}<button type="button" className="btn-secondary" onClick={() => { setValues(Object.fromEntries(Object.entries(example).map(([k,v]) => [k, String(v)]))); trackEvent('tool_example_loaded', { tool: mode }); }}>Load illustrative example</button></div>
    <p id="cost-assumptions">Enter your own costs in one currency. Changing currency changes the label only; no exchange conversion is applied. Zero inputs mean no cost included. No project prices are supplied by this tool.</p>
    <div className="pv-growth-grid pv-growth-grid--two">{['a', 'b'].map((key, i) => <fieldset key={key} className="pv-growth-card"><legend>{wallet ? (i ? 'Custom Wallet integration' : 'Managed loyalty service') : (i ? 'Custom software' : 'Subscription software')}</legend>{field(`${key}Setup`, 'Upfront setup, migration and integration')}{field(`${key}Monthly`, 'Monthly platform, support and operating costs')}{!wallet && <>{field(`${key}People`, 'Licensed people')}{field(`${key}PerPerson`, 'Monthly cost per licensed person')}</>}{field(`${key}AdminHours`, 'Internal administration hours per month')}</fieldset>)}</div>
    <div className="pv-cost-result" aria-live="polite" aria-atomic="true">{result.error ? <p role="alert">{result.error}</p> : <><h2>Cost over {result.data.months} months</h2><dl className="pv-cost-totals"><div><dt>{wallet ? 'Managed service' : 'Subscription software'}</dt><dd>{money(result.data.a.total)}</dd></div><div><dt>{wallet ? 'Custom integration' : 'Custom software'}</dt><dd>{money(result.data.b.total)}</dd></div><div><dt>Absolute cost difference</dt><dd>{money(Math.abs(result.data.difference))}</dd></div></dl><p>{result.data.difference === 0 ? 'The modelled costs are equal.' : `${result.data.difference > 0 ? 'The second option' : 'The first option'} costs less under these inputs.`} This compares entered costs, not product suitability, revenue or a binding quote.</p>{result.data.crossingMonth && <p>The cost lines cross at approximately month {result.data.crossingMonth}; this can be outside your selected period. A crossing is not guaranteed savings.</p>}</>}</div>
  </div>;
}
