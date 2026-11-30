'use client';

import { fromSeconds, roundN } from './calculation';
import { CALC_MODE_LABELS, TIME_UNIT_LABELS, type LeadTimeResult } from './types';

interface Props {
  result: LeadTimeResult | null;
}

export function LeadTimeResults({ result }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter valid stage durations or order dates to calculate lead time.
      </div>
    );
  }

  const total = roundN(result.totalInResultUnit, 4);
  const eq = result.equivalents;

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {CALC_MODE_LABELS[result.mode]}
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
          {total}{' '}
          <span className="text-base font-medium text-muted-foreground">
            {TIME_UNIT_LABELS[result.resultUnit].toLowerCase()}
          </span>
        </p>
        <p className="mt-2 text-xs text-muted-foreground">{result.explanation}</p>
      </div>

      {result.stages.length > 0 ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-xs font-semibold text-accent">Stage breakdown</p>
          <ul className="mt-2 space-y-2">
            {result.stages.map((s) => (
              <li key={s.key}>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="text-muted-foreground">{s.label}</span>
                  <span className="tabular-nums text-accent">
                    {roundN(s.displayValue, 4)} {s.displayUnit} (
                    {roundN(s.percent, 1)}%)
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-accent"
                    style={{ width: `${Math.min(100, s.percent)}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
          {result.largestStage ? (
            <p className="mt-2 text-xs text-muted-foreground">
              Largest stage: {result.largestStage}
            </p>
          ) : null}
          <svg
            viewBox="0 0 200 200"
            className="mx-auto mt-3 w-36"
            role="img"
            aria-label="Stage contribution pie chart"
          >
            {(() => {
              const totalS =
                result.stages.reduce((a, s) => a + s.seconds, 0) || 1;
              const colors = ['#163c43', '#5b8a8f', '#a8c5c8', '#2f6f76', '#8fb4b8', '#c5d9db'];
              let angle = -Math.PI / 2;
              return result.stages.map((s, i) => {
                const sweep = (s.seconds / totalS) * Math.PI * 2;
                const x1 = 100 + 70 * Math.cos(angle);
                const y1 = 100 + 70 * Math.sin(angle);
                angle += sweep;
                const x2 = 100 + 70 * Math.cos(angle);
                const y2 = 100 + 70 * Math.sin(angle);
                const large = sweep > Math.PI ? 1 : 0;
                return (
                  <path
                    key={s.key}
                    d={`M100,100 L${x1},${y1} A70,70 0 ${large} 1 ${x2},${y2} Z`}
                    fill={colors[i % colors.length]}
                  />
                );
              });
            })()}
          </svg>
        </div>
      ) : null}

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2 text-sm">
        <div>
          <dt className="text-xs text-muted-foreground">Equivalent hours</dt>
          <dd className="font-semibold tabular-nums">
            {roundN(eq.hours, 4)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Equivalent days</dt>
          <dd className="font-semibold tabular-nums">{roundN(eq.days, 4)}</dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Equivalent weeks</dt>
          <dd className="font-semibold tabular-nums">
            {roundN(eq.weeks, 4)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Equivalent minutes</dt>
          <dd className="font-semibold tabular-nums">
            {roundN(eq.minutes, 2)}
          </dd>
        </div>
        {result.orderCalendarDays != null ? (
          <div>
            <dt className="text-xs text-muted-foreground">Calendar days</dt>
            <dd className="font-semibold tabular-nums">
              {result.orderCalendarDays}
            </dd>
          </div>
        ) : null}
        {result.orderBusinessDays != null ? (
          <div>
            <dt className="text-xs text-muted-foreground">Business days</dt>
            <dd className="font-semibold tabular-nums">
              {result.orderBusinessDays}
            </dd>
          </div>
        ) : null}
      </dl>

      {result.completionDate ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-xs font-semibold text-accent">
            Estimated completion date
          </p>
          <p className="mt-1 text-sm font-semibold tabular-nums text-accent">
            {result.completionDate}
          </p>
          <p className="text-xs text-muted-foreground">
            Start is day 0; duration rounded to whole days for calendar walks.
          </p>
        </div>
      ) : null}

      {result.reverseStartDate ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-xs font-semibold text-accent">
            Required start date
          </p>
          <p className="mt-1 text-sm font-semibold tabular-nums text-accent">
            {result.reverseStartDate}
          </p>
        </div>
      ) : null}

      {result.compare ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-xs font-semibold text-accent">
            Lead time comparison
          </p>
          <p className="mt-1 text-sm text-accent">
            Saved{' '}
            <span className="font-semibold tabular-nums">
              {roundN(fromSeconds(result.compare.savedSeconds, 'days'), 4)}{' '}
              days
            </span>
            {result.compare.reductionPercent !== null
              ? ` · ${roundN(result.compare.reductionPercent, 1)}% reduction`
              : ' · % N/A (original was zero)'}
          </p>
        </div>
      ) : null}
    </div>
  );
}
