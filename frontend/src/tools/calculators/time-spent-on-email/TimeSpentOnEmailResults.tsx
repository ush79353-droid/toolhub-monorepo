'use client';

import {
  formatDuration,
  formatMoney,
  roundN,
} from './calculation';
import type { TimeSpentOnEmailResult } from './types';

interface Props {
  result: TimeSpentOnEmailResult | null;
}

export function TimeSpentOnEmailResults({ result }: Props) {
  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        Enter email activity details to see time estimates.
      </div>
    );
  }

  const b = result.breakdown;
  const maxPart = Math.max(b.reading, b.replies, b.newEmails, b.checking, 1);

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border bg-gradient-to-br from-muted/40 to-white px-4 py-4 sm:px-5">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Time spent on email
        </p>
        <p className="mt-1 text-2xl font-bold text-accent">
          {formatDuration(result.dailyMinutes)}
          <span className="ml-2 text-sm font-normal text-muted-foreground">
            / working day
          </span>
        </p>
        <dl className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          <Metric label="Weekly" value={`${roundN(result.weeklyHours, 2)} h`} />
          <Metric label="Annually" value={`${roundN(result.annualHours, 1)} h`} />
          <Metric
            label="Equiv. workdays"
            value={`${roundN(result.equivalentWorkdays, 1)}`}
          />
          <Metric
            label="Workday %"
            value={`${roundN(result.workdayPercent, 2)}%`}
          />
          <Metric
            label="Emails read"
            value={`${roundN(result.emailsRead, 1)}`}
          />
          <Metric
            label="Remaining work %"
            value={`${roundN(result.remainingWorkPercent, 2)}%`}
          />
        </dl>
        <p className="mt-2 text-xs text-muted-foreground">{result.explanation}</p>
      </div>

      <figure className="rounded-xl border border-border bg-white px-3 py-3">
        <figcaption className="text-xs font-semibold text-accent">
          Daily activity breakdown (minutes)
        </figcaption>
        <svg
          viewBox="0 0 320 120"
          className="mt-2 h-auto w-full"
          role="img"
          aria-label="Bar chart of reading, replies, new emails, and checking minutes"
        >
          {[
            { label: 'Read', v: b.reading, c: '#0f766e' },
            { label: 'Reply', v: b.replies, c: '#163c43' },
            { label: 'New', v: b.newEmails, c: '#2563eb' },
            { label: 'Check', v: b.checking, c: '#ca8a04' },
          ].map((row, i) => {
            const y = 8 + i * 28;
            const w = (row.v / maxPart) * 200;
            return (
              <g key={row.label}>
                <text x="0" y={y + 12} fontSize="10" fill="#163c43">
                  {row.label}
                </text>
                <rect
                  x="48"
                  y={y}
                  width={Math.max(2, w)}
                  height="16"
                  rx="3"
                  fill={row.c}
                />
                <text x="56" y={y + 12} fontSize="9" fill="#fff">
                  {roundN(row.v, 1)}m
                </text>
              </g>
            );
          })}
        </svg>
      </figure>

      {result.savingsAnnualHours > 0 ? (
        <div className="rounded-xl border border-border bg-muted/15 px-3 py-3">
          <p className="text-sm font-semibold text-accent">Potential savings</p>
          <p className="mt-1 text-xs text-foreground/90">
            {formatDuration(result.savingsDailyMinutes)}/day ·{' '}
            {roundN(result.savingsWeeklyHours, 2)} h/week ·{' '}
            {roundN(result.savingsAnnualHours, 1)} h/year (~
            {roundN(result.savingsWorkdays, 1)} workdays)
          </p>
          <svg
            viewBox="0 0 320 70"
            className="mt-2 h-auto w-full"
            role="img"
            aria-label="Current versus improved daily email minutes"
          >
            <text x="0" y="18" fontSize="10" fill="#163c43">
              Current
            </text>
            <rect
              x="60"
              y="6"
              width={Math.min(
                240,
                (result.dailyMinutes / Math.max(result.dailyMinutes, 1)) * 240
              )}
              height="16"
              rx="3"
              fill="#163c43"
            />
            <text x="0" y="48" fontSize="10" fill="#0f766e">
              Improved
            </text>
            <rect
              x="60"
              y="36"
              width={Math.min(
                240,
                (result.improvedDailyMinutes /
                  Math.max(result.dailyMinutes, 1)) *
                  240
              )}
              height="16"
              rx="3"
              fill="#0f766e"
            />
          </svg>
        </div>
      ) : null}

      {result.careerHours != null ? (
        <div className="rounded-xl border border-border px-3 py-3 text-sm">
          <p className="font-semibold text-accent">Career projection</p>
          <p className="mt-1 text-xs text-muted-foreground">
            {result.careerYears} remaining working years ×{' '}
            {roundN(result.annualHours, 1)} h/year ≈{' '}
            <strong className="text-accent">
              {roundN(result.careerHours, 0)} hours
            </strong>{' '}
            (~{result.careerWorkdays != null
              ? roundN(result.careerWorkdays, 0)
              : '—'}{' '}
            eight-hour days). Projection only.
          </p>
        </div>
      ) : null}

      {result.annualEmailValue != null ? (
        <div className="rounded-xl border border-border px-3 py-3 text-xs">
          <p className="font-semibold text-accent">Estimated time value</p>
          <p className="mt-1">
            Annual email time ≈{' '}
            {formatMoney(result.annualEmailValue, result.currency)}
            {result.annualSavingsValue != null
              ? ` · potential savings value ≈ ${formatMoney(result.annualSavingsValue, result.currency)}`
              : ''}
            . Not guaranteed cash or employer cost savings.
          </p>
        </div>
      ) : null}

      {result.comparisons.familyHours > 0 &&
      (result.comparisons.books != null ||
        result.comparisons.exerciseSessions != null ||
        result.comparisons.courses != null ||
        result.comparisons.movies != null) ? (
        <ul className="rounded-xl border border-border px-3 py-3 text-xs space-y-1 text-foreground/90">
          <li className="font-semibold text-accent">
            With annual savings (~{roundN(result.savingsAnnualHours, 1)} h)
          </li>
          {result.comparisons.books != null ? (
            <li>~{result.comparisons.books} books (at your pace)</li>
          ) : null}
          {result.comparisons.exerciseSessions != null ? (
            <li>~{result.comparisons.exerciseSessions} exercise sessions</li>
          ) : null}
          {result.comparisons.courses != null ? (
            <li>~{result.comparisons.courses} course equivalents</li>
          ) : null}
          {result.comparisons.movies != null ? (
            <li>~{result.comparisons.movies} movies/episodes</li>
          ) : null}
          <li>
            ~{roundN(result.comparisons.familyHours, 1)} h for family/personal
            time (optional use)
          </li>
        </ul>
      ) : null}

      {result.scenario ? (
        <div className="rounded-xl border border-border px-3 py-3 text-xs">
          <p className="font-semibold text-accent">Scenario projection</p>
          <p className="mt-1">
            Projected daily {formatDuration(result.scenario.projectedDailyMinutes)}{' '}
            · save {formatDuration(result.scenario.dailySavedMinutes)}/day (
            {roundN(result.scenario.percentReduction, 1)}%) · ~
            {roundN(result.scenario.annualSavedHours, 1)} h/year
          </p>
        </div>
      ) : null}

      <ol className="space-y-1 rounded-xl border border-border bg-white px-3 py-3 text-[11px] text-foreground/90">
        {result.formulaSteps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>

      {result.warnings.length > 0 ? (
        <ul className="space-y-1 text-xs text-amber-800">
          {result.warnings.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-muted/15 px-3 py-2">
      <dt className="text-[11px] text-muted-foreground">{label}</dt>
      <dd className="text-sm font-semibold tabular-nums text-accent">{value}</dd>
    </div>
  );
}
