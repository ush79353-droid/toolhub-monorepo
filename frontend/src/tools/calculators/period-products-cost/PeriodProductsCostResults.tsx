'use client';

import { useState } from 'react';
import { formatCurrencyValue } from '@/tools/shared/currency';
import { roundN } from './calculation';
import type { PeriodProductsCostResult, ProductCostBreakdown } from './types';

interface Props {
  result: PeriodProductsCostResult | null;
}

function BarList({
  points,
  format,
}: {
  points: { label: string; value: number }[];
  format: (v: number) => string;
}) {
  const max = Math.max(...points.map((p) => Math.abs(p.value)), 1e-9);
  return (
    <ul className="mt-2 space-y-1.5">
      {points.map((row) => (
        <li
          key={row.label}
          className="grid grid-cols-[7rem_1fr_auto] items-center gap-2 text-xs"
        >
          <span className="truncate text-muted-foreground">{row.label}</span>
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-accent"
              style={{
                width: `${Math.min(100, (Math.abs(row.value) / max) * 100)}%`,
              }}
            />
          </div>
          <span className="tabular-nums text-accent">{format(row.value)}</span>
        </li>
      ))}
    </ul>
  );
}

function ProductCards({
  p,
  money,
}: {
  p: ProductCostBreakdown;
  money: (v: number) => string;
}) {
  return (
    <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <dt className="text-xs text-muted-foreground">Product</dt>
        <dd className="text-sm font-semibold text-accent">{p.label}</dd>
      </div>
      {p.unitCost != null ? (
        <div>
          <dt className="text-xs text-muted-foreground">
            {p.category === 'disposable' ? 'Unit cost' : 'Unit price'}
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(p.unitCost)}
          </dd>
        </div>
      ) : null}
      <div>
        <dt className="text-xs text-muted-foreground">Cost per period</dt>
        <dd className="text-sm font-semibold tabular-nums text-accent">
          {money(p.costPerPeriod)}
        </dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">Monthly average</dt>
        <dd className="text-sm font-semibold tabular-nums text-accent">
          {money(p.monthlyCost)}
        </dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">Annual</dt>
        <dd className="text-sm font-semibold tabular-nums text-accent">
          {money(p.annualCost)}
        </dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">5-year</dt>
        <dd className="text-sm font-semibold tabular-nums text-accent">
          {money(p.fiveYearCost)}
        </dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">10-year</dt>
        <dd className="text-sm font-semibold tabular-nums text-accent">
          {money(p.tenYearCost)}
        </dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">
          {p.horizonYears}-year horizon
        </dt>
        <dd className="text-sm font-semibold tabular-nums text-accent">
          {money(p.horizonCost)}
        </dd>
      </div>
      {p.category === 'reusable' ? (
        <>
          <div>
            <dt className="text-xs text-muted-foreground">Initial cash</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {money(p.initialCash)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">
              Purchases in horizon
            </dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {p.purchasesInHorizon}
            </dd>
          </div>
        </>
      ) : null}
      <div>
        <dt className="text-xs text-muted-foreground">Periods / year</dt>
        <dd className="text-sm font-semibold tabular-nums text-accent">
          {roundN(p.periodsPerYear, 2)}
        </dd>
      </div>
    </dl>
  );
}

export function PeriodProductsCostResults({ result }: Props) {
  const [showSteps, setShowSteps] = useState(false);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter cycle length and product prices to estimate period product costs.
      </div>
    );
  }

  const money = (v: number) => formatCurrencyValue(v, result.currency);
  const p = result.primary;

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Estimated annual cost
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {money(p.annualCost)}
        </p>
        <p className="mt-1 text-sm text-accent">{result.explanation}</p>
      </div>

      <ProductCards p={p} money={money} />

      {result.secondary && result.comparison ? (
        <>
          <ProductCards p={result.secondary} money={money} />
          <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
            <div>
              <dt className="text-xs text-muted-foreground">
                Horizon savings
              </dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {money(result.comparison.savingsHorizon)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">
                Percentage savings
              </dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {result.comparison.savingsPercent != null
                  ? `${roundN(result.comparison.savingsPercent, 1)}%`
                  : '—'}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs text-muted-foreground">Break-even</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {result.comparison.breakEvenYears != null
                  ? `≈ ${roundN(result.comparison.breakEvenYears, 2)} years`
                  : 'No crossing in the selected horizon'}
              </dd>
            </div>
          </dl>

          <div className="overflow-x-auto rounded-xl border border-border bg-white px-3 py-3">
            <p className="text-xs font-semibold text-accent">Comparison</p>
            <table className="mt-2 w-full min-w-[18rem] text-left text-xs">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="py-1.5 pr-2 font-medium">Metric</th>
                  <th className="py-1.5 pr-2 font-medium">{p.label}</th>
                  <th className="py-1.5 font-medium">
                    {result.secondary.label}
                  </th>
                </tr>
              </thead>
              <tbody>
                {(
                  [
                    ['Initial cost', p.initialCash, result.secondary.initialCash],
                    [
                      'Cost / period',
                      p.costPerPeriod,
                      result.secondary.costPerPeriod,
                    ],
                    [
                      'Monthly avg',
                      p.monthlyCost,
                      result.secondary.monthlyCost,
                    ],
                    ['Annual', p.annualCost, result.secondary.annualCost],
                    [
                      '5-year',
                      p.fiveYearCost,
                      result.secondary.fiveYearCost,
                    ],
                    [
                      '10-year',
                      p.tenYearCost,
                      result.secondary.tenYearCost,
                    ],
                  ] as const
                ).map(([label, a, b]) => (
                  <tr key={label} className="border-b border-border/60">
                    <td className="py-1.5 pr-2 text-accent">{label}</td>
                    <td className="py-1.5 pr-2 tabular-nums text-accent">
                      {money(a)}
                    </td>
                    <td className="py-1.5 tabular-nums text-accent">
                      {money(b)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : null}

      {result.comparison ? (
        <div className="rounded-xl border border-border bg-white px-3 py-3">
          <p className="text-xs font-semibold text-accent">
            Annual cost by product
          </p>
          <BarList
            points={result.comparison.chartAnnual}
            format={(v) => money(v)}
          />
        </div>
      ) : null}

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-semibold text-accent">
          Cumulative spending ({p.label})
        </p>
        <BarList
          points={p.chartCumulative.map((row) => ({
            label: `Y${row.year}`,
            value: row.cost,
          }))}
          format={(v) => money(v)}
        />
      </div>

      {result.secondary && result.comparison ? (
        <div className="rounded-xl border border-border bg-white px-3 py-3">
          <p className="text-xs font-semibold text-accent">
            Disposable vs reusable cumulative
          </p>
          <BarList
            points={result.comparison.chartCumulativeA.map((row, i) => ({
              label: `Y${row.year}`,
              value: Math.abs(
                row.cost - (result.comparison!.chartCumulativeB[i]?.cost ?? 0)
              ),
            }))}
            format={(v) => money(v)}
          />
          <p className="mt-1 text-xs text-muted-foreground">
            Absolute cumulative gap by year (smaller gap near break-even).
          </p>
        </div>
      ) : null}

      {p.chartBreakdown.length > 0 ? (
        <div className="rounded-xl border border-border bg-white px-3 py-3">
          <p className="text-xs font-semibold text-accent">
            Annual expense breakdown
          </p>
          <BarList points={p.chartBreakdown} format={(v) => money(v)} />
        </div>
      ) : null}

      {result.warnings.length > 0 ? (
        <ul className="space-y-1 text-xs text-muted-foreground">
          {result.warnings.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      ) : null}

      <button
        type="button"
        className="text-xs font-semibold text-accent underline-offset-2 hover:underline"
        onClick={() => setShowSteps((s) => !s)}
      >
        {showSteps ? 'Hide' : 'Show'} formula steps
      </button>
      {showSteps ? (
        <ol className="list-decimal space-y-1 pl-5 text-xs text-muted-foreground">
          {result.formulaSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      ) : null}
    </div>
  );
}
