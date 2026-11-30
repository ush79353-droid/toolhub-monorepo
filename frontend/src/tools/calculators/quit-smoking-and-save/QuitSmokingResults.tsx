'use client';

import { useState } from 'react';
import { formatCurrencyValue } from '@/tools/shared/currency';
import { roundN } from './calculation';
import type { QuitSmokingInput, QuitSmokingResult } from './types';

interface Props {
  result: QuitSmokingResult | null;
  chartView: QuitSmokingInput['chartView'];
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
          className="grid grid-cols-[6.5rem_1fr_auto] items-center gap-2 text-xs"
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

export function QuitSmokingResults({ result, chartView }: Props) {
  const [showSteps, setShowSteps] = useState(false);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter cigarette use and pack price to estimate smoking costs and
        potential savings.
      </div>
    );
  }

  const b = result.breakdown;
  const money = (v: number) => formatCurrencyValue(v, result.currency);

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Projected money not spent on smoking
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {money(b.moneySaved)}
        </p>
        <p className="mt-1 text-sm text-accent">{result.explanation}</p>
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">Daily / weekly</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(b.dailyCost)} · {money(b.weeklyCost)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Monthly / annual</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(b.monthlyCost)} · {money(b.annualCost)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Packs / year</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {roundN(b.annualPacks, 1)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            Cigarettes avoided
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {roundN(b.cigarettesAvoided, 0)} · {roundN(b.packsAvoided, 1)}{' '}
            packs
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            Allocated to savings
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(b.allocatedToSavings)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Redirected elsewhere</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(b.redirectedElsewhere)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            Starting · contributions
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(b.startingBalance)} · {money(b.totalContributions)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            Growth · ending balance
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(b.investmentGrowth)} · {money(b.endingBalance)}
          </dd>
        </div>
      </dl>

      {b.quitDaysElapsed != null ? (
        <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-3">
          <div>
            <dt className="text-xs text-muted-foreground">Days since quit</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {b.quitDaysElapsed}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">
              Cigarettes avoided
            </dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {b.quitCigarettesAvoided}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Money not spent</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {b.quitMoneySaved != null ? money(b.quitMoneySaved) : '—'}
            </dd>
          </div>
        </dl>
      ) : null}

      <div className="overflow-x-auto rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-semibold text-accent">Savings milestones</p>
        <table className="mt-2 w-full min-w-[16rem] text-left text-xs">
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              <th className="py-1.5 pr-2 font-medium">Period</th>
              <th className="py-1.5 font-medium">Money not spent</th>
            </tr>
          </thead>
          <tbody>
            {b.milestones.map((m) => (
              <tr key={m.label} className="border-b border-border/60">
                <td className="py-1.5 pr-2 text-accent">{m.label}</td>
                <td className="py-1.5 tabular-nums text-accent">
                  {money(m.moneySaved)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {b.goals.length > 0 ? (
        <div className="overflow-x-auto rounded-xl border border-border bg-white px-3 py-3">
          <p className="text-xs font-semibold text-accent">
            Goal timelines (approx.)
          </p>
          <table className="mt-2 w-full min-w-[18rem] text-left text-xs">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="py-1.5 pr-2 font-medium">Goal</th>
                <th className="py-1.5 pr-2 font-medium">Without invest</th>
                <th className="py-1.5 font-medium">With invest</th>
              </tr>
            </thead>
            <tbody>
              {b.goals.map((g) => (
                <tr key={g.id} className="border-b border-border/60">
                  <td className="py-1.5 pr-2 text-accent">
                    {g.label} ({money(g.amount)})
                  </td>
                  <td className="py-1.5 pr-2 tabular-nums text-accent">
                    {g.daysWithoutInvest == null
                      ? '—'
                      : `${roundN(g.daysWithoutInvest, 0)} days`}
                  </td>
                  <td className="py-1.5 tabular-nums text-accent">
                    {g.daysWithInvest == null
                      ? '—'
                      : `${roundN(g.daysWithInvest, 0)} days`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-semibold text-accent">
          Smoking cost over time
        </p>
        <BarList points={b.chartSmoking} format={(v) => money(v)} />
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-semibold text-accent">
          Money saved by quitting
        </p>
        <BarList points={b.chartSaved} format={(v) => money(v)} />
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-semibold text-accent">
          {chartView === 'detailed'
            ? 'Investment breakdown'
            : 'Investment growth (totals)'}
        </p>
        <BarList points={b.chartInvest} format={(v) => money(v)} />
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-semibold text-accent">
          Continue smoking vs quit
        </p>
        <BarList points={b.chartCompare} format={(v) => money(v)} />
        <p className="mt-1 text-xs text-muted-foreground">
          “Continue smoking spend” is hypothetical expenditure, not a cash asset.
        </p>
      </div>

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
