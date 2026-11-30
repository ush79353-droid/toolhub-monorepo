'use client';

import { useState } from 'react';
import { formatCurrencyValue } from '@/tools/shared/currency';
import { roundKwh } from './calculation';
import type { LedSavingsResult } from './types';

interface Props {
  result: LedSavingsResult | null;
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
          className="grid grid-cols-[5.5rem_1fr_auto] items-center gap-2 text-xs"
        >
          <span className="text-muted-foreground">{row.label}</span>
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

function CumulativeChart({
  points,
  money,
}: {
  points: LedSavingsResult['breakdown']['cumulative'];
  money: (v: number) => string;
}) {
  if (points.length < 2) return null;
  const w = 320;
  const h = 140;
  const pad = 28;
  const maxH = Math.max(...points.map((p) => p.hours), 1);
  const maxC = Math.max(
    ...points.flatMap((p) => [p.ledCost, p.regularCost]),
    1
  );
  const x = (hours: number) => pad + (hours / maxH) * (w - pad * 2);
  const y = (cost: number) => h - pad - (cost / maxC) * (h - pad * 2);
  const ledPath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${x(p.hours)} ${y(p.ledCost)}`)
    .join(' ');
  const regPath = points
    .map(
      (p, i) => `${i === 0 ? 'M' : 'L'} ${x(p.hours)} ${y(p.regularCost)}`
    )
    .join(' ');

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="h-auto w-full max-w-md"
      role="img"
      aria-label="Cumulative ownership cost chart"
    >
      <path d={regPath} fill="none" stroke="#94a3b8" strokeWidth={2} />
      <path d={ledPath} fill="none" stroke="#163c43" strokeWidth={2} />
      <text x={pad} y={14} fontSize={10} className="fill-muted-foreground">
        Cumulative TCO (LED dark · Regular gray)
      </text>
      <text x={pad} y={h - 6} fontSize={9} className="fill-muted-foreground">
        0 h → {roundKwh(maxH, 0)} h · max {money(maxC)}
      </text>
    </svg>
  );
}

export function LedSavingsResults({ result }: Props) {
  const [showSteps, setShowSteps] = useState(false);
  const [showSchedule, setShowSchedule] = useState(false);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter LED and regular bulb details, usage, and electricity rate to
        compare ownership costs and savings.
      </div>
    );
  }

  const b = result.breakdown;
  const money = (v: number) => formatCurrencyValue(v, result.currency);
  const savedPositive = b.moneySaved >= 0;

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {savedPositive ? 'Estimated savings' : 'Additional cost vs LED'}
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {money(Math.abs(b.moneySaved))}
          {!savedPositive ? ' more' : ''}
        </p>
        <p className="mt-1 text-sm text-accent">{result.explanation}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-xs font-semibold text-accent">LED lighting</p>
          <dl className="mt-2 space-y-1 text-xs">
            <div className="flex justify-between gap-2">
              <dt className="text-muted-foreground">Wattage</dt>
              <dd className="tabular-nums">{b.led.wattage} W</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-muted-foreground">Lifetime</dt>
              <dd className="tabular-nums">{b.led.lifetimeHours} h</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-muted-foreground">Unit price</dt>
              <dd className="tabular-nums">{money(b.led.unitPrice)}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-muted-foreground">Electricity</dt>
              <dd className="tabular-nums">{money(b.led.electricityCost)}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-muted-foreground">Purchase / replace</dt>
              <dd className="tabular-nums">{money(b.led.purchaseCost)}</dd>
            </div>
            <div className="flex justify-between gap-2 font-semibold">
              <dt>Total ownership</dt>
              <dd className="tabular-nums">{money(b.led.totalCost)}</dd>
            </div>
            {b.led.luminousEfficacy != null ? (
              <div className="flex justify-between gap-2">
                <dt className="text-muted-foreground">lm/W</dt>
                <dd className="tabular-nums">{b.led.luminousEfficacy}</dd>
              </div>
            ) : null}
          </dl>
        </div>
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-xs font-semibold text-accent">Regular lighting</p>
          <dl className="mt-2 space-y-1 text-xs">
            <div className="flex justify-between gap-2">
              <dt className="text-muted-foreground">Wattage</dt>
              <dd className="tabular-nums">{b.regular.wattage} W</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-muted-foreground">Lifetime</dt>
              <dd className="tabular-nums">{b.regular.lifetimeHours} h</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-muted-foreground">Unit price</dt>
              <dd className="tabular-nums">{money(b.regular.unitPrice)}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-muted-foreground">Electricity</dt>
              <dd className="tabular-nums">
                {money(b.regular.electricityCost)}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-muted-foreground">Purchase / replace</dt>
              <dd className="tabular-nums">{money(b.regular.purchaseCost)}</dd>
            </div>
            <div className="flex justify-between gap-2 font-semibold">
              <dt>Total ownership</dt>
              <dd className="tabular-nums">{money(b.regular.totalCost)}</dd>
            </div>
            {b.regular.luminousEfficacy != null ? (
              <div className="flex justify-between gap-2">
                <dt className="text-muted-foreground">lm/W</dt>
                <dd className="tabular-nums">{b.regular.luminousEfficacy}</dd>
              </div>
            ) : null}
          </dl>
        </div>
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">Energy saved</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {b.energySavedKwh} kWh
            {b.energySavingsPercent != null
              ? ` (${b.energySavingsPercent}%)`
              : ''}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Annual energy / $</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {b.annualEnergySavedKwh} kWh · {money(b.annualMoneySaved)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            Simple break-even
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {b.simpleBreakEvenHours != null
              ? `${b.simpleBreakEvenHours} h`
              : 'n/a'}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            Ownership break-even
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {b.ownershipBreakEvenHours != null
              ? `${b.ownershipBreakEvenHours} h`
              : 'n/a'}
          </dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="text-xs text-muted-foreground">Break-even note</dt>
          <dd className="text-xs text-accent">{b.breakEvenNote}</dd>
        </div>
        {b.avoidedEmissionsKg != null ? (
          <>
            <div>
              <dt className="text-xs text-muted-foreground">
                Avoided CO₂e (period)
              </dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {b.avoidedEmissionsKg} kg
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">
                Avoided CO₂e (annual)
              </dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {b.annualAvoidedEmissionsKg} kg
              </dd>
            </div>
          </>
        ) : null}
      </dl>

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-semibold text-accent">
          Electricity consumption (period)
        </p>
        <BarList
          points={b.chartEnergy}
          format={(v) => `${roundKwh(v, 3)} kWh`}
        />
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-semibold text-accent">
          Ownership cost (period)
        </p>
        <BarList points={b.chartCost} format={money} />
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-semibold text-accent">
          Cumulative ownership cost
        </p>
        <CumulativeChart points={b.cumulative} money={money} />
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-semibold text-accent">
          Savings projection
        </p>
        <BarList
          points={b.projections.map((p) => ({
            label: p.label,
            value: p.savings,
          }))}
          format={money}
        />
      </div>

      <button
        type="button"
        className="text-xs font-medium text-primary underline"
        onClick={() => setShowSchedule((v) => !v)}
      >
        {showSchedule ? 'Hide' : 'Show'} replacement schedule
      </button>
      {showSchedule ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3 text-xs text-accent">
          <p>
            Usage hours in period: {roundKwh(b.totalHours, 2)} · sockets:{' '}
            {b.numberOfBulbs}
          </p>
          <ul className="mt-2 space-y-1">
            <li>
              LED purchased: {b.led.bulbsPurchased} (replacements{' '}
              {b.led.replacementCount})
            </li>
            <li>
              Regular purchased: {b.regular.bulbsPurchased} (replacements{' '}
              {b.regular.replacementCount})
            </li>
            <li>
              Regular replacements avoided vs LED:{' '}
              {Math.max(
                0,
                b.regular.replacementCount - b.led.replacementCount
              )}
            </li>
          </ul>
          <p className="mt-2 text-muted-foreground">
            Assumes one initially installed bulb per socket. Lifetimes are
            estimates.
          </p>
        </div>
      ) : null}

      {result.warnings.length > 0 ? (
        <ul className="space-y-1 rounded-xl border border-amber-200 bg-amber-50/60 px-4 py-3 text-xs text-amber-900">
          {result.warnings.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      ) : null}

      <button
        type="button"
        className="text-xs font-medium text-primary underline"
        onClick={() => setShowSteps((v) => !v)}
      >
        {showSteps ? 'Hide' : 'Show'} formula steps
      </button>
      {showSteps ? (
        <ol className="list-decimal space-y-1 rounded-xl border border-border bg-white px-4 py-3 pl-8 text-xs text-accent">
          {result.formulaSteps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      ) : null}
    </div>
  );
}
