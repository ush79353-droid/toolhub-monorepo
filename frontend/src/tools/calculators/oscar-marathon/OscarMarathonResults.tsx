'use client';

import { formatRuntime } from './calculation';
import type { OscarMarathonResult } from './types';

const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';

export function OscarMarathonResults({
  result,
}: {
  result: OscarMarathonResult | null;
}) {
  if (!result) {
    return (
      <div className={outClass}>
        <p className="text-xs text-muted-foreground">
          Select films and set viewing preferences to see your Oscar marathon
          plan.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className={outClass}>
        <h3 className="text-base font-semibold text-sky-800">
          Your Oscar Marathon Results
        </h3>
        <dl className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <dt className="text-xs text-muted-foreground">Selected movies</dt>
            <dd className="text-2xl font-semibold tabular-nums">
              {result.selectedCount}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Total movie runtime</dt>
            <dd className="text-lg font-semibold">
              {formatRuntime(result.movieRuntimeMinutes)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Break duration</dt>
            <dd className="text-lg font-semibold">
              {formatRuntime(result.betweenBreakMinutes)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Meal breaks</dt>
            <dd className="text-lg font-semibold">
              {formatRuntime(result.mealBreakMinutes)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Total marathon time</dt>
            <dd className="text-xl font-semibold">
              {formatRuntime(result.totalMarathonMinutes)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">
              Estimated viewing days
            </dt>
            <dd className="text-2xl font-semibold tabular-nums">
              {result.viewingDays}
            </dd>
          </div>
        </dl>
        <p className="mt-3 text-xs text-muted-foreground">
          Daily viewing budget: {formatRuntime(result.dailyWatchMinutes)}
          {result.completionDate
            ? ` · Estimated finish ${result.completionDate}`
            : ''}
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-accent">Day-by-day schedule</h4>
        {result.days.map((day) => (
          <div
            key={day.dayIndex}
            className="rounded-xl border border-border bg-muted/15 px-3 py-3"
          >
            <p className="text-sm font-semibold text-accent">
              Day {day.dayIndex}
              <span className="ml-2 text-xs font-normal text-muted-foreground">
                total {formatRuntime(day.totalMinutes)}
              </span>
            </p>
            <ul className="mt-2 space-y-1 text-sm">
              {day.movies.map((row, i) => (
                <li
                  key={`${row.movieId}-${i}`}
                  className="flex flex-wrap justify-between gap-2"
                >
                  <span>
                    {row.kind === 'movie' ? (
                      <span className="font-medium">{row.title}</span>
                    ) : (
                      <span className="text-muted-foreground">{row.title}</span>
                    )}
                  </span>
                  <span className="tabular-nums text-muted-foreground">
                    {row.startLabel && row.endLabel
                      ? `${row.startLabel}–${row.endLabel} · `
                      : ''}
                    {formatRuntime(row.runtimeMinutes)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
      <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
    </div>
  );
}
