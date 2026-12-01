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
    <div className="pv-cost-toolbar"><div className="pv-cost-field"><label htmlFor="cost-currency">{wallet ? 'Pass budget currency' : 'TCO currency'}</label><select id="cost-currency" value={currency} onChange={e => setCurrency(e.target.value)}><option>USD</option><option>GBP</option><option>EUR</option><option>OMR</option><option>PKR</option></select></div>{field('months', wallet ? 'Program horizon (months)' : 'Ownership window (months)', 120)}{field('adminRate', wallet ? 'Staff hourly rate' : 'Team hourly cost')}<button type="button" className="btn-secondary" onClick={() => { setValues(Object.fromEntries(Object.entries(example).map(([k,v]) => [k, String(v)]))); trackEvent('tool_example_loaded', { tool: mode }); }}>{wallet ? 'Load pass example' : 'Load TCO example'}</button></div>
    <p id="cost-assumptions">{wallet ? 'Enter all loyalty figures in one currency. Numbers stay inside your browser.' : 'Keep one currency across both stacks. Calculations run locally in your browser.'}</p>
    <div className="pv-growth-grid pv-growth-grid--two">{['a', 'b'].map((key, i) => <fieldset key={key} className="pv-growth-card"><legend>{wallet ? (i ? 'Custom Apple & Google Wallet build' : 'Managed loyalty pass SaaS') : (i ? 'Owned custom software' : 'Off-the-shelf SaaS subscription')}</legend>{field(`${key}Setup`, wallet ? (i ? 'Custom PassKit & Wallet build' : 'Initial pass setup & POS link') : (i ? 'Fixed-quote build & migration' : 'SaaS onboarding & data import'))}{field(`${key}Monthly`, wallet ? (i ? 'Monthly hosting, certs & care' : 'Monthly pass tier & card fees') : (i ? 'Monthly cloud hosting & support' : 'Base platform & connector fees'))}{!wallet && <>{field(`${key}People`, i ? 'Vendor-licensed seats (usually 0)' : 'Paid user seats')}{field(`${key}PerPerson`, i ? 'Third-party seat add-on' : 'Monthly fee per user seat')}</>}{field(`${key}AdminHours`, wallet ? (i ? 'Staff hours/month on pass ops' : 'Staff hours/month on pass tasks') : (i ? 'Internal oversight hours/month' : 'Workaround & CSV hours/month'))}</fieldset>)}</div>
    <div className="pv-cost-result" aria-live="polite" aria-atomic="true">{result.error ? <p role="alert">{result.error}</p> : <><h2>{wallet ? `Loyalty pass cost over ${result.data.months} months` : `Software TCO over ${result.data.months} months`}</h2><dl className="pv-cost-totals"><div><dt>{wallet ? 'Managed pass SaaS' : 'SaaS subscription'}</dt><dd>{money(result.data.a.total)}</dd></div><div><dt>{wallet ? 'Custom Wallet build' : 'Owned custom software'}</dt><dd>{money(result.data.b.total)}</dd></div><div><dt>{wallet ? 'Pass budget gap' : 'Net TCO spread'}</dt><dd>{money(Math.abs(result.data.difference))}</dd></div></dl><p>{result.data.difference === 0 ? (wallet ? 'Both loyalty paths match at zero difference.' : 'Both software models show identical totals.') : (wallet ? `${result.data.difference > 0 ? 'Custom Wallet build' : 'Managed pass SaaS'} costs less over this window.` : `${result.data.difference > 0 ? 'Owned custom software' : 'SaaS subscription'} totals less across this period.`)}</p>{result.data.crossingMonth && <p>{wallet ? `Pass break-even near month ${result.data.crossingMonth}.` : `TCO crossover around month ${result.data.crossingMonth}.`}</p>}</>}</div>
  </div>;
}
