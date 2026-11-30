'use client';

import { useState } from 'react';
import { formatCurrencyValue } from '@/tools/shared/currency';
import { roundN } from './calculation';
import type { UnitPriceResult } from './types';

interface Props {
  result: UnitPriceResult | null;
}

function BarCompare({
  points,
  format,
  cheaper,
}: {
  points: { label: string; value: number }[];
  format: (v: number) => string;
  cheaper: 'A' | 'B' | 'tie';
}) {
  const max = Math.max(...points.map((p) => p.value), 1e-9);
  return (
    <ul className="mt-2 space-y-2">
      {points.map((row, i) => {
        const isCheap =
          cheaper === 'tie'
            ? false
            : (cheaper === 'A' && i === 0) || (cheaper === 'B' && i === 1);
        return (
          <li key={row.label} className="space-y-1">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="truncate text-muted-foreground">
                {row.label}
                {isCheap ? ' · cheaper' : ''}
              </span>
              <span className="tabular-nums font-semibold text-accent">
                {format(row.value)}
              </span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-muted">
              <div
                className={`h-full rounded-full ${
                  isCheap ? 'bg-emerald-600' : 'bg-accent'
                }`}
                style={{ width: `${Math.min(100, (row.value / max) * 100)}%` }}
                role="presentation"
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function UnitPriceResults({ result }: Props) {
  const [showSteps, setShowSteps] = useState(false);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter two product quantities and prices to compare unit costs.
      </div>
    );
  }

  const money = (v: number) => formatCurrencyValue(v, result.currency);
  const a = result.optionA;
  const b = result.optionB;

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Unit price comparison · {result.compareLabel}
        </p>
        <p className="mt-1 text-sm text-accent">{result.explanation}</p>
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">
            Option A · {result.compareLabel}
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(a.pricePerReference)}
          </dd>
          <dd className="text-xs text-muted-foreground">
            Effective cost {money(a.effectiveCost)} · qty base{' '}
            {roundN(a.totalQuantityBase, 4)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            Option B · {result.compareLabel}
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(b.pricePerReference)}
          </dd>
          <dd className="text-xs text-muted-foreground">
            Effective cost {money(b.effectiveCost)} · qty base{' '}
            {roundN(b.totalQuantityBase, 4)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Cheaper option</dt>
          <dd className="text-sm font-semibold text-accent">
            {result.cheaper === 'tie'
              ? 'Same unit price'
              : result.cheaper === 'A'
                ? a.name || 'Option A'
                : b.name || 'Option B'}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            Absolute · % savings
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {result.cheaper === 'tie'
              ? '—'
              : `${money(result.absoluteDiff)} · ${roundN(result.percentSavings, 2)}%`}
          </dd>
        </div>
        {result.savingsOnDesired != null ? (
          <div className="sm:col-span-2">
            <dt className="text-xs text-muted-foreground">
              Savings on desired quantity
            </dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {money(result.savingsOnDesired)}
            </dd>
          </div>
        ) : null}
      </dl>

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-semibold text-accent">
          Price per comparison unit
        </p>
        <BarCompare
          points={result.chart}
          format={(v) => money(v)}
          cheaper={result.cheaper}
        />
        <p className="mt-2 text-[11px] text-muted-foreground">
          Bar length scales with unit price; “cheaper” is also labeled in text.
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
