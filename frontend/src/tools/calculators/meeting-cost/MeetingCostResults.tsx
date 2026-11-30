'use client';

import { formatCurrencyValue } from '@/tools/shared/currency';
import { roundN } from './calculation';
import {
  MEETING_TYPE_LABELS,
  SALARY_MODE_LABELS,
  type MeetingCostResult,
} from './types';

interface Props {
  result: MeetingCostResult | null;
}

export function MeetingCostResults({ result }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter valid salaries, attendees, and duration to estimate meeting cost.
      </div>
    );
  }

  const money = (v: number) => formatCurrencyValue(v, result.currency);
  const slices = [
    { label: 'Labor', value: result.laborCost, color: '#163c43' },
    { label: 'Prep', value: result.preparationCost, color: '#5b8a8f' },
    { label: 'Extras', value: result.additionalCost, color: '#a8c5c8' },
  ].filter((s) => s.value > 0);
  const maxBar = Math.max(
    result.laborCost,
    result.preparationCost,
    result.additionalCost,
    1e-9
  );

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Meeting cost summary
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
          {money(result.totalCost)}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {MEETING_TYPE_LABELS[result.meetingType]} ·{' '}
          {SALARY_MODE_LABELS[result.salaryMode]} · {result.attendeeCount}{' '}
          attendees · {roundN(result.meetingMinutes, 2)} min
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          Estimate based on compensation and working-time assumptions (
          {roundN(result.annualWorkingHours, 0)} hours/year). Not a cash
          invoice.
        </p>
      </div>

      <div className="rounded-xl border border-border bg-white px-4 py-3">
        <p className="text-xs font-semibold text-accent">Cost breakdown</p>
        <ul className="mt-2 space-y-1.5">
          {(
            [
              ['Meeting labor', result.laborCost],
              ['Preparation', result.preparationCost],
              ['Additional expenses', result.additionalCost],
            ] as const
          ).map(([label, value]) => (
            <li
              key={label}
              className="grid grid-cols-[7rem_1fr_auto] items-center gap-2 text-xs"
            >
              <span className="text-muted-foreground">{label}</span>
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-accent"
                  style={{
                    width: `${Math.min(100, (value / maxBar) * 100)}%`,
                  }}
                />
              </div>
              <span className="tabular-nums text-accent">{money(value)}</span>
            </li>
          ))}
        </ul>
        {slices.length > 0 ? (
          <svg
            viewBox="0 0 200 200"
            className="mx-auto mt-3 w-36"
            role="img"
            aria-label="Cost breakdown pie chart"
          >
            {(() => {
              const total = slices.reduce((a, s) => a + s.value, 0) || 1;
              let angle = -Math.PI / 2;
              return slices.map((s) => {
                const sweep = (s.value / total) * Math.PI * 2;
                const x1 = 100 + 70 * Math.cos(angle);
                const y1 = 100 + 70 * Math.sin(angle);
                angle += sweep;
                const x2 = 100 + 70 * Math.cos(angle);
                const y2 = 100 + 70 * Math.sin(angle);
                const large = sweep > Math.PI ? 1 : 0;
                return (
                  <path
                    key={s.label}
                    d={`M100,100 L${x1},${y1} A70,70 0 ${large} 1 ${x2},${y2} Z`}
                    fill={s.color}
                  />
                );
              });
            })()}
          </svg>
        ) : null}
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2 text-sm">
        <div>
          <dt className="text-xs text-muted-foreground">Cost per attendee</dt>
          <dd className="font-semibold tabular-nums text-accent">
            {result.costPerAttendee != null
              ? money(result.costPerAttendee)
              : '—'}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Cost per minute</dt>
          <dd className="font-semibold tabular-nums text-accent">
            {result.costPerMinute != null ? money(result.costPerMinute) : '—'}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            Aggregate attendee-hours
          </dt>
          <dd className="font-semibold tabular-nums text-accent">
            {roundN(result.attendeeHours, 2)} person-hours
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Combined hourly rate</dt>
          <dd className="font-semibold tabular-nums text-accent">
            {money(result.combinedHourlyRate)}/h
          </dd>
        </div>
      </dl>

      {result.perAttendeeCosts.length > 0 ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-xs font-semibold text-accent">
            Per-attendee labor cost
          </p>
          <ul className="mt-2 space-y-1 text-xs">
            {result.perAttendeeCosts.map((a) => (
              <li key={a.id} className="flex justify-between gap-2">
                <span className="text-muted-foreground">{a.label}</span>
                <span className="tabular-nums text-accent">
                  {money(a.cost)} ({money(a.hourly)}/h)
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {result.meetingType === 'recurring' ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-xs font-semibold text-accent">
            Recurring projections
          </p>
          <dl className="mt-2 grid gap-2 sm:grid-cols-2 text-sm">
            <div>
              <dt className="text-xs text-muted-foreground">Cost per meeting</dt>
              <dd className="font-semibold tabular-nums text-accent">
                {money(result.totalCost)}
              </dd>
            </div>
            {result.weeklyCost != null ? (
              <div>
                <dt className="text-xs text-muted-foreground">Weekly cost</dt>
                <dd className="font-semibold tabular-nums text-accent">
                  {money(result.weeklyCost)}
                </dd>
              </div>
            ) : null}
            {result.monthlyCost != null ? (
              <div>
                <dt className="text-xs text-muted-foreground">
                  Monthly (annual ÷ 12)
                </dt>
                <dd className="font-semibold tabular-nums text-accent">
                  {money(result.monthlyCost)}
                </dd>
              </div>
            ) : null}
            {result.annualCost != null ? (
              <div>
                <dt className="text-xs text-muted-foreground">Annual cost</dt>
                <dd className="font-semibold tabular-nums text-accent">
                  {money(result.annualCost)}
                </dd>
              </div>
            ) : null}
            {result.periodCost != null ? (
              <div>
                <dt className="text-xs text-muted-foreground">
                  Selected-period cost
                </dt>
                <dd className="font-semibold tabular-nums text-accent">
                  {money(result.periodCost)}
                </dd>
              </div>
            ) : null}
          </dl>
          {result.annualCost != null && result.weeklyCost != null ? (
            <div className="mt-3">
              <p className="text-xs text-muted-foreground mb-1">
                Weekly → annual projection
              </p>
              <div className="h-3 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-accent"
                  style={{ width: '100%' }}
                  title={money(result.annualCost)}
                />
              </div>
              <p className="mt-1 text-xs tabular-nums text-accent">
                {money(result.weeklyCost)}/wk → {money(result.annualCost)}/yr
              </p>
            </div>
          ) : null}
        </div>
      ) : null}

      {result.compare ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3 text-sm">
          <p className="text-xs font-semibold text-accent">Scenario comparison</p>
          <p className="mt-2 tabular-nums text-accent">
            Savings: {money(result.compare.savings)}
            {result.compare.percent != null
              ? ` (${roundN(result.compare.percent, 2)}%)`
              : ' (original was zero)'}
          </p>
        </div>
      ) : null}

      {result.efficiency ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3 text-sm">
          <p className="text-xs font-semibold text-accent">
            Efficiency analysis
          </p>
          <dl className="mt-2 grid gap-2 sm:grid-cols-2">
            <div>
              <dt className="text-xs text-muted-foreground">Planned labor</dt>
              <dd className="font-semibold tabular-nums text-accent">
                {money(result.efficiency.plannedLabor)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Actual labor</dt>
              <dd className="font-semibold tabular-nums text-accent">
                {money(result.efficiency.actualLabor)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Extra cost</dt>
              <dd className="font-semibold tabular-nums text-accent">
                {money(result.efficiency.extraCost)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">
                Attendee-hour change
              </dt>
              <dd className="font-semibold tabular-nums text-accent">
                {roundN(
                  result.efficiency.actualHours -
                    result.efficiency.plannedHours,
                  2
                )}
              </dd>
            </div>
          </dl>
          <p className="mt-2 text-xs text-muted-foreground">
            Cost variance is not a measure of meeting value or productivity.
          </p>
        </div>
      ) : null}
    </div>
  );
}
