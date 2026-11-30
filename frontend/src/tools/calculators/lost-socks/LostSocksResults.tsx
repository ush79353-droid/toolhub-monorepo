'use client';

import { useState } from 'react';
import { formatCurrencyValue } from '@/tools/shared/currency';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { fmt } from './calculation';
import {
  RISK_LABELS,
  type LostSocksResult,
} from './types';

interface LostSocksResultsProps {
  result: LostSocksResult | null;
  currency: SupportedCurrency;
  showAdvanced: boolean;
  onToggleAdvanced: () => void;
}

export function LostSocksResults({
  result,
  currency,
  showAdvanced,
  onToggleAdvanced,
}: LostSocksResultsProps) {
  const [showSteps, setShowSteps] = useState(false);
  const [showAssumptions, setShowAssumptions] = useState(false);

  if (!result) {
    return (
      <div className="rounded-xl border border-border bg-muted/20 p-4 text-sm text-muted-foreground">
        Enter laundry habits to see your Omega estimated Sock Loss Index and
        expected losses.
      </div>
    );
  }

  const money = (n: number | null) =>
    n == null ? '—' : formatCurrencyValue(n, currency);

  const riskHint =
    result.riskCategory === 'low' || result.riskCategory === 'moderate'
      ? 'Your laundry habits suggest a relatively low modeled risk of losing socks.'
      : 'Your laundry routine may benefit from improved sorting and pairing habits.';

  const maxBar = Math.max(result.expectedAnnualLoss, 1);

  return (
    <div
      className="space-y-3 rounded-xl border border-border bg-muted/20 p-4"
      aria-live="polite"
    >
      <h3 className="text-sm font-semibold text-accent">Socks Lost</h3>
      <p className="text-xs text-muted-foreground">{result.explanation}</p>

      <div className="rounded-lg border border-border bg-white px-4 py-3">
        <p className="text-xs text-muted-foreground">
          Omega estimated Sock Loss Index
        </p>
        <p className="text-3xl font-bold tracking-tight text-accent tabular-nums">
          {fmt(result.sockLossIndex, 2)}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Risk: {RISK_LABELS[result.riskCategory]} · {riskHint}
        </p>
      </div>

      <dl className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-3">
        <div className="rounded-lg border border-border bg-white px-3 py-2">
          <dt className="text-xs text-muted-foreground">Chance of losing a sock</dt>
          <dd className="font-semibold text-accent tabular-nums">
            {fmt(result.chanceOfLosingSockPercent, 2)}% / wash
          </dd>
        </div>
        <div className="rounded-lg border border-border bg-white px-3 py-2">
          <dt className="text-xs text-muted-foreground">Socks lost / week</dt>
          <dd className="font-semibold text-accent tabular-nums">
            {fmt(result.expectedWeeklyLoss, 2)}
          </dd>
        </div>
        <div className="rounded-lg border border-border bg-white px-3 py-2">
          <dt className="text-xs text-muted-foreground">Socks lost / month</dt>
          <dd className="font-semibold text-accent tabular-nums">
            {fmt(result.expectedMonthlyLoss, 2)}
          </dd>
        </div>
        <div className="rounded-lg border border-border bg-white px-3 py-2">
          <dt className="text-xs text-muted-foreground">Socks lost / year</dt>
          <dd className="font-semibold text-accent tabular-nums">
            {fmt(result.expectedAnnualLoss, 1)}
          </dd>
        </div>
        <div className="rounded-lg border border-border bg-white px-3 py-2">
          <dt className="text-xs text-muted-foreground">Socks washed / week</dt>
          <dd className="font-semibold text-accent tabular-nums">
            {fmt(result.socksWashedPerWeek, 1)}
          </dd>
        </div>
        <div className="rounded-lg border border-border bg-white px-3 py-2">
          <dt className="text-xs text-muted-foreground">Annual washes (est.)</dt>
          <dd className="font-semibold text-accent tabular-nums">
            {fmt(result.annualWashes, 0)}
          </dd>
        </div>
      </dl>

      <div className="rounded-lg border border-border bg-white px-3 py-3">
        <p className="mb-2 text-xs font-medium text-muted-foreground">
          Estimated socks lost (text chart)
        </p>
        <ul className="space-y-2 text-xs">
          {(
            [
              ['Week', result.expectedWeeklyLoss],
              ['Month', result.expectedMonthlyLoss],
              ['Year', result.expectedAnnualLoss],
            ] as const
          ).map(([label, value]) => (
            <li key={label} className="flex items-center gap-2">
              <span className="w-12 shrink-0 text-muted-foreground">{label}</span>
              <div
                className="h-2 flex-1 overflow-hidden rounded bg-muted"
                role="presentation"
              >
                <div
                  className="h-full rounded bg-primary/70"
                  style={{
                    width: `${Math.min(100, (value / maxBar) * 100)}%`,
                  }}
                />
              </div>
              <span className="w-14 shrink-0 text-right tabular-nums text-accent">
                {fmt(value, 2)}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {result.weeklyReplacementCost != null ? (
        <div className="rounded-lg border border-border bg-white px-3 py-3">
          <p className="text-xs font-medium text-muted-foreground">
            Replacement cost (denomination only)
          </p>
          <dl className="mt-2 grid grid-cols-3 gap-2 text-sm">
            <div>
              <dt className="text-xs text-muted-foreground">Weekly</dt>
              <dd className="font-semibold tabular-nums">
                {money(result.weeklyReplacementCost)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Monthly</dt>
              <dd className="font-semibold tabular-nums">
                {money(result.monthlyReplacementCost)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Annual</dt>
              <dd className="font-semibold tabular-nums">
                {money(result.annualReplacementCost)}
              </dd>
            </div>
          </dl>
          {result.costPerSock != null ? (
            <p className="mt-2 text-xs text-muted-foreground">
              Cost per sock ≈ {money(result.costPerSock)}
            </p>
          ) : null}
        </div>
      ) : null}

      {result.warnings.length > 0 ? (
        <ul className="space-y-1 text-xs text-amber-800">
          {result.warnings.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      ) : null}

      <div>
        <p className="mb-1 text-xs font-medium text-accent">Tips</p>
        <ul className="list-disc space-y-1 pl-5 text-xs text-muted-foreground">
          {result.recommendations.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onToggleAdvanced}
          className="rounded-md border border-border bg-white px-2.5 py-1 text-xs font-medium text-accent hover:bg-muted/30"
        >
          {showAdvanced ? 'Hide' : 'Show'} advanced probability
        </button>
        <button
          type="button"
          onClick={() => setShowSteps((s) => !s)}
          className="rounded-md border border-border bg-white px-2.5 py-1 text-xs font-medium text-accent hover:bg-muted/30"
        >
          {showSteps ? 'Hide' : 'Show'} formula steps
        </button>
        <button
          type="button"
          onClick={() => setShowAssumptions((s) => !s)}
          className="rounded-md border border-border bg-white px-2.5 py-1 text-xs font-medium text-accent hover:bg-muted/30"
        >
          {showAssumptions ? 'Hide' : 'Show'} assumptions
        </button>
      </div>

      {showAdvanced && result.annualProbabilityOfAnyLoss != null ? (
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
          P(at least one sock lost in a year) ≈{' '}
          <span className="font-semibold tabular-nums">
            {fmt(result.annualProbabilityOfAnyLoss * 100, 2)}%
          </span>
          , using 1−(1−p)^n with independence assumed. Expected loss and this
          probability are different concepts.
        </div>
      ) : null}

      {showSteps ? (
        <ol className="list-decimal space-y-1 pl-5 text-xs text-muted-foreground">
          {result.formulaSteps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      ) : null}

      {showAssumptions ? (
        <ul className="list-disc space-y-1 pl-5 text-xs text-muted-foreground">
          {result.assumptions.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
