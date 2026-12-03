'use client';

import { useMemo, useState } from 'react';
import {
  calculateSubscriptionSavings,
  compareCosts,
  EXAMPLE_WALLET,
} from '../../lib/cost-models.mjs';
import { trackEvent } from '../../lib/analytics';

const HORIZONS = [12, 24, 36, 60];
const CURRENCIES = ['USD', 'GBP', 'EUR', 'OMR', 'PKR'];

const makeEmptyRow = (idx = 1) => ({
  id: `sub-${idx}`,
  name: `Tool ${idx}`,
  billingCycle: 'monthly',
  knownMonthlyTotal: '0',
  baseFee: '0',
  seats: '0',
  perSeatFee: '0',
  usageFee: '0',
  status: 'replace',
  isPaymentProcessing: false,
});

const ILLUSTRATIVE_TCO_STATE = {
  currency: 'USD',
  horizonMonths: 36,
  existingSetupRemaining: '0',
  buildCost: '5000',
  migrationCost: '0',
  trainingCost: '0',
  customMonthlyCost: '150',
  rows: [
    {
      id: 'ex-1',
      name: 'Team CRM & operations SaaS (10 seats)',
      billingCycle: 'monthly',
      knownMonthlyTotal: '0',
      baseFee: '100',
      seats: '10',
      perSeatFee: '30',
      usageFee: '20',
      status: 'replace',
      isPaymentProcessing: false,
    },
    {
      id: 'ex-2',
      name: 'Automation connector & extra module',
      billingCycle: 'monthly',
      knownMonthlyTotal: '80',
      baseFee: '0',
      seats: '0',
      perSeatFee: '0',
      usageFee: '0',
      status: 'replace',
      isPaymentProcessing: false,
    },
    {
      id: 'ex-3',
      name: 'Payroll & email suite (kept)',
      billingCycle: 'monthly',
      knownMonthlyTotal: '60',
      baseFee: '0',
      seats: '0',
      perSeatFee: '0',
      usageFee: '0',
      status: 'keep',
      isPaymentProcessing: false,
    },
    {
      id: 'ex-4',
      name: 'Card payment processing fees',
      billingCycle: 'monthly',
      knownMonthlyTotal: '180',
      baseFee: '0',
      seats: '0',
      perSeatFee: '0',
      usageFee: '0',
      status: 'keep',
      isPaymentProcessing: true,
    },
  ],
};

function formatMoney(amount, currency) {
  const isOmr = currency === 'OMR';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: isOmr ? 3 : 0,
    maximumFractionDigits: isOmr ? 3 : 2,
  }).format(amount);
}

function WalletCalculator() {
  const [values, setValues] = useState(() =>
    Object.fromEntries(
      Object.keys(EXAMPLE_WALLET).map((k) => [k, k === 'months' ? '24' : '0'])
    )
  );
  const [currency, setCurrency] = useState('USD');
  const [touched, setTouched] = useState(false);

  const result = useMemo(() => {
    try {
      return { data: compareCosts(values) };
    } catch (e) {
      return { error: e.message };
    }
  }, [values]);

  const money = (n) => formatMoney(n, currency);
  const update = (key, value) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (!touched) {
      setTouched(true);
      trackEvent('tool_used', { tool: 'wallet' });
    }
  };

  const field = (key, label, max = 1e9) => (
    <div className="pv-cost-field" key={key}>
      <label htmlFor={`cost-${key}`}>{label}</label>
      <input
        id={`cost-${key}`}
        type="number"
        inputMode="decimal"
        min={key === 'months' ? 1 : 0}
        max={max}
        step={key === 'months' ? 1 : 'any'}
        value={values[key]}
        onChange={(e) => update(key, e.target.value)}
        aria-describedby="cost-assumptions"
      />
    </div>
  );

  return (
    <div className="pv-cost-calculator">
      <div className="pv-cost-toolbar">
        <div className="pv-cost-field">
          <label htmlFor="cost-currency">Pass budget currency</label>
          <select
            id="cost-currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
          >
            {CURRENCIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        {field('months', 'Program horizon (months)', 120)}
        {field('adminRate', 'Staff hourly rate')}
        <button
          type="button"
          className="btn-secondary"
          onClick={() => {
            setValues(
              Object.fromEntries(
                Object.entries(EXAMPLE_WALLET).map(([k, v]) => [k, String(v)])
              )
            );
            trackEvent('tool_example_loaded', { tool: 'wallet' });
          }}
        >
          Load pass example
        </button>
      </div>

      <p id="cost-assumptions">
        Enter all loyalty figures in one currency. Numbers stay inside your browser with zero email gate.
      </p>

      <div className="pv-growth-grid pv-growth-grid--two">
        {['a', 'b'].map((key, i) => (
          <fieldset key={key} className="pv-growth-card">
            <legend>
              {i ? 'Custom Apple & Google Wallet build' : 'Managed loyalty pass SaaS'}
            </legend>
            {field(
              `${key}Setup`,
              i ? 'Custom PassKit & Wallet build' : 'Initial pass setup & POS link'
            )}
            {field(
              `${key}Monthly`,
              i ? 'Monthly hosting, certs & care' : 'Monthly pass tier & card fees'
            )}
            {field(
              `${key}AdminHours`,
              i ? 'Staff hours/month on pass ops' : 'Staff hours/month on pass tasks'
            )}
          </fieldset>
        ))}
      </div>

      <div className="pv-cost-result" aria-live="polite" aria-atomic="true">
        {result.error ? (
          <p role="alert">{result.error}</p>
        ) : (
          <>
            <h2>{`Loyalty pass cost over ${result.data.months} months`}</h2>
            <dl className="pv-cost-totals">
              <div>
                <dt>Managed pass SaaS</dt>
                <dd>{money(result.data.a.total)}</dd>
              </div>
              <div>
                <dt>Custom Wallet build</dt>
                <dd>{money(result.data.b.total)}</dd>
              </div>
              <div>
                <dt>Pass budget gap</dt>
                <dd>{money(Math.abs(result.data.difference))}</dd>
              </div>
            </dl>
            <p>
              {result.data.difference === 0
                ? 'Both loyalty paths match at zero difference.'
                : `${
                    result.data.difference > 0
                      ? 'Custom Wallet build'
                      : 'Managed pass SaaS'
                  } costs less over this window.`}
            </p>
            {result.data.crossingMonth && (
              <p>{`Pass break-even near month ${result.data.crossingMonth}.`}</p>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function MultiSubscriptionTcoCalculator() {
  const [currency, setCurrency] = useState('USD');
  const [horizonMonths, setHorizonMonths] = useState(36);
  const [existingSetupRemaining, setExistingSetupRemaining] = useState('0');
  const [buildCost, setBuildCost] = useState('0');
  const [migrationCost, setMigrationCost] = useState('0');
  const [trainingCost, setTrainingCost] = useState('0');
  const [customMonthlyCost, setCustomMonthlyCost] = useState('0');
  const [rows, setRows] = useState(() => [makeEmptyRow(1)]);
  const [nextRowId, setNextRowId] = useState(2);
  const [isExampleLoaded, setIsExampleLoaded] = useState(false);
  const [touched, setTouched] = useState(false);
  const [proboShared, setProboShared] = useState(false);

  const markUsed = () => {
    if (!touched) {
      setTouched(true);
      trackEvent('tool_used', { tool: 'tco' });
    }
  };

  const result = useMemo(() => {
    try {
      const data = calculateSubscriptionSavings({
        currency,
        horizonMonths,
        existingSetupRemaining: existingSetupRemaining === '' ? '0' : existingSetupRemaining,
        buildCost: buildCost === '' ? '0' : buildCost,
        migrationCost: migrationCost === '' ? '0' : migrationCost,
        trainingCost: trainingCost === '' ? '0' : trainingCost,
        customMonthlyCost: customMonthlyCost === '' ? '0' : customMonthlyCost,
        subscriptions: rows.map((row) => ({
          id: row.id,
          name: row.name,
          billingCycle: row.billingCycle,
          knownMonthlyTotal: row.knownMonthlyTotal === '' ? '0' : row.knownMonthlyTotal,
          baseFee: row.baseFee === '' ? '0' : row.baseFee,
          seats: row.seats === '' ? '0' : row.seats,
          perSeatFee: row.perSeatFee === '' ? '0' : row.perSeatFee,
          usageFee: row.usageFee === '' ? '0' : row.usageFee,
          status: row.status,
          isPaymentProcessing: Boolean(row.isPaymentProcessing),
        })),
      });
      return { data };
    } catch (e) {
      return { error: e.message };
    }
  }, [
    currency,
    horizonMonths,
    existingSetupRemaining,
    buildCost,
    migrationCost,
    trainingCost,
    customMonthlyCost,
    rows,
  ]);

  const money = (n) => formatMoney(n, currency);

  const updateRow = (id, patch) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
    setIsExampleLoaded(false);
    setProboShared(false);
    markUsed();
  };

  const addRow = () => {
    setRows((prev) => [...prev, makeEmptyRow(nextRowId)]);
    setNextRowId((n) => n + 1);
    setIsExampleLoaded(false);
    setProboShared(false);
    markUsed();
  };

  const removeRow = (id) => {
    setRows((prev) => prev.filter((r) => r.id !== id));
    setIsExampleLoaded(false);
    setProboShared(false);
    markUsed();
  };

  const loadIllustrativeExample = () => {
    setCurrency(ILLUSTRATIVE_TCO_STATE.currency);
    setHorizonMonths(ILLUSTRATIVE_TCO_STATE.horizonMonths);
    setExistingSetupRemaining(ILLUSTRATIVE_TCO_STATE.existingSetupRemaining);
    setBuildCost(ILLUSTRATIVE_TCO_STATE.buildCost);
    setMigrationCost(ILLUSTRATIVE_TCO_STATE.migrationCost);
    setTrainingCost(ILLUSTRATIVE_TCO_STATE.trainingCost);
    setCustomMonthlyCost(ILLUSTRATIVE_TCO_STATE.customMonthlyCost);
    setRows(ILLUSTRATIVE_TCO_STATE.rows.map((r) => ({ ...r })));
    setIsExampleLoaded(true);
    setProboShared(false);
    trackEvent('tool_example_loaded', { tool: 'tco' });
  };

  const resetCalculator = () => {
    setHorizonMonths(36);
    setExistingSetupRemaining('0');
    setBuildCost('0');
    setMigrationCost('0');
    setTrainingCost('0');
    setCustomMonthlyCost('0');
    setRows([makeEmptyRow(1)]);
    setNextRowId(2);
    setIsExampleLoaded(false);
    setProboShared(false);
  };

  const handleOpenProbo = () => {
    if (typeof window === 'undefined' || !result.data) return;
    const data = result.data;
    const summary = {
      version: 1,
      source: 'calculator',
      mode: 'tco',
      currency: data.currency,
      horizonMonths: data.horizonMonths,
      rowCount: data.rows.length,
      replacedCount: data.rows.filter((r) => r.status === 'replace' && !r.isPaymentProcessing).length,
      retainedCount: data.rows.filter((r) => r.status === 'keep' && !r.isPaymentProcessing).length,
      unknownCount: data.unknownCount,
      hasIncompleteEstimate: data.hasIncompleteEstimate,
      replacedMonthly: data.replacedMonthly,
      retainedMonthly: data.retainedMonthly,
      customMonthlyCost: data.customMonthlyCost,
      upfrontTotal: data.upfrontTotal,
      existingTotal: data.existingTotal,
      customTotal: data.customTotal,
      netSavings: data.netSavings,
      breakEvenMonth: data.breakEvenMonth,
      paymentProcessingMonthly: data.paymentProcessingMonthly,
      isIllustrativeExample: isExampleLoaded,
    };
    try {
      window.sessionStorage?.setItem('pv_calc_share_v1', JSON.stringify(summary));
    } catch {
      // Ignore storage quota or private-browsing errors
    }
    window.dispatchEvent(
      new CustomEvent('pv:open-probo', {
        detail: {
          source: 'calculator',
          horizonMonths: data.horizonMonths,
          currency: data.currency,
        },
      })
    );
    setProboShared(true);
    trackEvent('tool_probo_handoff', {
      tool: 'tco',
      currency: data.currency,
      horizonMonths: data.horizonMonths,
    });
  };

  return (
    <div className="pv-cost-calculator pv-stack-lg">
      <div className="pv-cost-toolbar">
        <div className="pv-cost-field">
          <label htmlFor="cost-currency">TCO currency</label>
          <select
            id="cost-currency"
            value={currency}
            onChange={(e) => {
              setCurrency(e.target.value);
              setProboShared(false);
              markUsed();
            }}
          >
            {CURRENCIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="pv-cost-field">
          <span id="cost-horizon-label">Ownership horizon (months)</span>
          <div
            className="pv-cs-tab-row"
            role="group"
            aria-labelledby="cost-horizon-label"
          >
            {HORIZONS.map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={horizonMonths === m}
                className={`pv-cs-tab-btn${horizonMonths === m ? ' is-active' : ''}`}
                onClick={() => {
                  setHorizonMonths(m);
                  setProboShared(false);
                  markUsed();
                }}
              >
                {m} mo
              </button>
            ))}
          </div>
        </div>

        <div className="pv-row-wrap">
          <button
            type="button"
            className="btn-secondary"
            onClick={loadIllustrativeExample}
          >
            Load illustrative example
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={resetCalculator}
          >
            Reset to zero
          </button>
        </div>
      </div>

      <p id="cost-assumptions" className="pv-card-p pv-card-p--sm">
        Calculations run locally in your browser with zero email gate. Enter all figures in one currency. Card-processing fees stay separate from software subscriptions and are never counted as software savings.
      </p>

      {isExampleLoaded ? (
        <div className="pv-card-note-box" role="note">
          <strong>Illustrative example loaded:</strong> These fictional planning numbers demonstrate multi-subscription math and are not a Projekts Vision quote.
        </div>
      ) : null}

      <section aria-labelledby="tco-subscriptions-heading" className="pv-stack-md">
        <div className="pv-banner-row pv-banner-row--gap12">
          <h2 id="tco-subscriptions-heading" className="pv-card-h pv-card-h--lg pv-m-0">
            Current software subscriptions &amp; tools
          </h2>
          <button type="button" className="btn-secondary" onClick={addRow}>
            + Add subscription
          </button>
        </div>

        {rows.length === 0 ? (
          <div className="pv-surface-box">
            <p className="pv-card-p pv-m-0">
              No subscription rows added yet. Add a tool to compare its multi-year cost against an owned system.
            </p>
          </div>
        ) : (
          <div className="pv-stack-md">
            {rows.map((row, idx) => (
              <fieldset key={row.id} className="pv-surface-box pv-stack-md">
                <legend>{row.name.trim() || `Subscription ${idx + 1}`}</legend>
                <div className="pv-growth-grid pv-growth-grid--two">
                  <div className="pv-cost-field">
                    <label htmlFor={`sub-name-${row.id}`}>Tool or subscription name</label>
                    <input
                      id={`sub-name-${row.id}`}
                      type="text"
                      value={row.name}
                      onChange={(e) => updateRow(row.id, { name: e.target.value })}
                    />
                  </div>
                  <div className="pv-cost-field">
                    <label htmlFor={`sub-status-${row.id}`}>Plan for this tool</label>
                    <select
                      id={`sub-status-${row.id}`}
                      value={row.status}
                      onChange={(e) => updateRow(row.id, { status: e.target.value })}
                    >
                      <option value="replace">Replace with custom build</option>
                      <option value="keep">Keep (charged on both sides)</option>
                      <option value="unknown">Unknown (exclude from savings)</option>
                    </select>
                  </div>
                  <div className="pv-cost-field">
                    <label htmlFor={`sub-cycle-${row.id}`}>Billing cycle</label>
                    <select
                      id={`sub-cycle-${row.id}`}
                      value={row.billingCycle}
                      onChange={(e) =>
                        updateRow(row.id, { billingCycle: e.target.value })
                      }
                    >
                      <option value="monthly">Monthly</option>
                      <option value="annual">Annual (normalized / 12)</option>
                    </select>
                  </div>
                  <div className="pv-cost-field">
                    <label htmlFor={`sub-known-${row.id}`}>
                      Known monthly total (optional override)
                    </label>
                    <input
                      id={`sub-known-${row.id}`}
                      type="number"
                      inputMode="decimal"
                      min={0}
                      max={1e9}
                      step="any"
                      value={row.knownMonthlyTotal}
                      onChange={(e) =>
                        updateRow(row.id, { knownMonthlyTotal: e.target.value })
                      }
                    />
                  </div>
                  <div className="pv-cost-field">
                    <label htmlFor={`sub-base-${row.id}`}>
                      {row.billingCycle === 'annual' ? 'Annual base fee' : 'Monthly base fee'}
                    </label>
                    <input
                      id={`sub-base-${row.id}`}
                      type="number"
                      inputMode="decimal"
                      min={0}
                      max={1e9}
                      step="any"
                      value={row.baseFee}
                      onChange={(e) => updateRow(row.id, { baseFee: e.target.value })}
                    />
                  </div>
                  <div className="pv-cost-field">
                    <label htmlFor={`sub-seats-${row.id}`}>Paid seats</label>
                    <input
                      id={`sub-seats-${row.id}`}
                      type="number"
                      inputMode="numeric"
                      min={0}
                      max={1000000}
                      step="1"
                      value={row.seats}
                      onChange={(e) => updateRow(row.id, { seats: e.target.value })}
                    />
                  </div>
                  <div className="pv-cost-field">
                    <label htmlFor={`sub-perseat-${row.id}`}>
                      {row.billingCycle === 'annual' ? 'Annual fee per seat' : 'Monthly fee per seat'}
                    </label>
                    <input
                      id={`sub-perseat-${row.id}`}
                      type="number"
                      inputMode="decimal"
                      min={0}
                      max={1e9}
                      step="any"
                      value={row.perSeatFee}
                      onChange={(e) =>
                        updateRow(row.id, { perSeatFee: e.target.value })
                      }
                    />
                  </div>
                  <div className="pv-cost-field">
                    <label htmlFor={`sub-usage-${row.id}`}>
                      {row.billingCycle === 'annual' ? 'Annual usage / add-ons' : 'Monthly usage / add-ons'}
                    </label>
                    <input
                      id={`sub-usage-${row.id}`}
                      type="number"
                      inputMode="decimal"
                      min={0}
                      max={1e9}
                      step="any"
                      value={row.usageFee}
                      onChange={(e) => updateRow(row.id, { usageFee: e.target.value })}
                    />
                  </div>
                </div>

                <div className="pv-banner-row pv-banner-row--gap12">
                  <label className="pv-row-wrap">
                    <input
                      type="checkbox"
                      checked={row.isPaymentProcessing}
                      onChange={(e) =>
                        updateRow(row.id, { isPaymentProcessing: e.target.checked })
                      }
                    />
                    <span>
                      Card / payment processing fee (keep separate from software savings)
                    </span>
                  </label>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => removeRow(row.id)}
                  >
                    Remove row
                  </button>
                </div>
              </fieldset>
            ))}
          </div>
        )}
      </section>

      <div className="pv-growth-grid pv-growth-grid--two">
        <fieldset className="pv-growth-card">
          <legend>Current stack upfront / remaining fees</legend>
          <div className="pv-cost-field">
            <label htmlFor="tco-existing-setup">
              Remaining onboarding or contract setup fees
            </label>
            <input
              id="tco-existing-setup"
              type="number"
              inputMode="decimal"
              min={0}
              max={1e9}
              step="any"
              value={existingSetupRemaining}
              onChange={(e) => {
                setExistingSetupRemaining(e.target.value);
                setIsExampleLoaded(false);
                setProboShared(false);
                markUsed();
              }}
            />
          </div>
          <p className="pv-card-p pv-card-p--sm">
            Leave at 0 if your existing tools are already set up without pending onboarding bills.
          </p>
        </fieldset>

        <fieldset className="pv-growth-card">
          <legend>Owned custom software</legend>
          <div className="pv-cost-field">
            <label htmlFor="tco-build-cost">Fixed-quote build cost</label>
            <input
              id="tco-build-cost"
              type="number"
              inputMode="decimal"
              min={0}
              max={1e9}
              step="any"
              value={buildCost}
              onChange={(e) => {
                setBuildCost(e.target.value);
                setIsExampleLoaded(false);
                setProboShared(false);
                markUsed();
              }}
            />
          </div>
          <div className="pv-cost-field">
            <label htmlFor="tco-migration-cost">Data migration cost</label>
            <input
              id="tco-migration-cost"
              type="number"
              inputMode="decimal"
              min={0}
              max={1e9}
              step="any"
              value={migrationCost}
              onChange={(e) => {
                setMigrationCost(e.target.value);
                setIsExampleLoaded(false);
                setProboShared(false);
                markUsed();
              }}
            />
          </div>
          <div className="pv-cost-field">
            <label htmlFor="tco-training-cost">Team training &amp; rollout</label>
            <input
              id="tco-training-cost"
              type="number"
              inputMode="decimal"
              min={0}
              max={1e9}
              step="any"
              value={trainingCost}
              onChange={(e) => {
                setTrainingCost(e.target.value);
                setIsExampleLoaded(false);
                setProboShared(false);
                markUsed();
              }}
            />
          </div>
          <div className="pv-cost-field">
            <label htmlFor="tco-custom-monthly">
              Monthly cloud hosting &amp; software care
            </label>
            <input
              id="tco-custom-monthly"
              type="number"
              inputMode="decimal"
              min={0}
              max={1e9}
              step="any"
              value={customMonthlyCost}
              onChange={(e) => {
                setCustomMonthlyCost(e.target.value);
                setIsExampleLoaded(false);
                setProboShared(false);
                markUsed();
              }}
            />
          </div>
        </fieldset>
      </div>

      <div className="pv-cost-result pv-stack-md" aria-live="polite" aria-atomic="true">
        {result.error ? (
          <p role="alert">{result.error}</p>
        ) : (
          <>
            <div className="pv-banner-row pv-banner-row--gap12">
              <h2 className="pv-m-0">
                {`Multi-subscription software TCO over ${result.data.horizonMonths} months`}
              </h2>
              {isExampleLoaded ? (
                <span className="pv-work-bp-kicker">Illustrative example</span>
              ) : null}
            </div>

            {result.data.unknownCount > 0 ? (
              <div className="pv-card-note-box" role="status">
                <strong>
                  {`Incomplete estimate — ${result.data.unknownCount} ${
                    result.data.unknownCount === 1 ? 'tool' : 'tools'
                  } marked unknown`}
                </strong>
                {'. '}Unknown tools are excluded from totals and are never counted as $0 saved.
              </div>
            ) : null}

            <dl className="pv-cost-totals">
              <div>
                <dt>Current software total</dt>
                <dd>{money(result.data.existingTotal)}</dd>
              </div>
              <div>
                <dt>Owned custom total</dt>
                <dd>{money(result.data.customTotal)}</dd>
              </div>
              <div>
                <dt>
                  {result.data.netSavings >= 0
                    ? 'Estimated net savings'
                    : 'Estimated cost gap (SaaS lower)'}
                </dt>
                <dd>{money(Math.abs(result.data.netSavings))}</dd>
              </div>
            </dl>

            <p className="pv-m-0">
              {`Replaced software spend: ${money(result.data.replacedMonthly)}/mo. `}
              {result.data.retainedMonthly > 0
                ? `Kept tools on both sides: ${money(result.data.retainedMonthly)}/mo. `
                : ''}
              {`Custom hosting & care: ${money(result.data.customMonthlyCost)}/mo. `}
              {result.data.monthlySavings > 0
                ? `Monthly savings: ${money(result.data.monthlySavings)}/mo.`
                : result.data.monthlySavings < 0
                  ? `Custom monthly cost is ${money(Math.abs(result.data.monthlySavings))}/mo higher.`
                  : 'Monthly recurring spend matches.'}
            </p>

            <p className="pv-m-0">
              {result.data.breakEvenMonth !== null
                ? `Estimated break-even: month ${result.data.breakEvenMonth}.`
                : 'No break-even month under these recurring rates (SaaS stays lower per month).'}
            </p>

            <p className="pv-card-p pv-card-p--sm pv-m-0">
              {result.data.paymentProcessingMonthly > 0
                ? `Card-processing fees (${money(result.data.paymentProcessingMonthly)}/mo; ${money(result.data.paymentProcessingTotal)} over ${result.data.horizonMonths} mo) are tracked separately and excluded from software savings.`
                : 'Card payment processing fees stay separate from software subscription savings—toggle any processor row above to isolate it.'}
            </p>

            <div className="pv-row-wrap pv-mt-4">
              <button
                type="button"
                className="btn-primary"
                onClick={handleOpenProbo}
              >
                Review my software costs with Probo
              </button>
              {proboShared ? (
                <span className="pv-growth-status">
                  Summary ready for Probo.
                </span>
              ) : null}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function CostCalculator({ mode = 'tco' }) {
  if (mode === 'wallet') {
    return <WalletCalculator />;
  }
  return <MultiSubscriptionTcoCalculator />;
}
