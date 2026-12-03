'use client';

import { formatMinutes } from './calculation';
import type { LordOfTheRingsResult } from './types';

interface Props {
  result: LordOfTheRingsResult | null;
}

export function LordOfTheRingsResults({ result }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        aria-live="polite"
      >
        Select books and/or movies and set your schedule to see estimates.
      </div>
    );
  }

  const showBooks = result.mode !== 'movies';
  const showMovies = result.mode !== 'books';

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-accent/30 bg-accent/5 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Estimated completion
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {result.overallCompletionDate ?? '—'}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          Combined activity: {formatMinutes(result.combinedActivityMinutes)}
          {result.totalScheduledDays != null
            ? ` · ${result.totalScheduledDays} scheduled day${result.totalScheduledDays === 1 ? '' : 's'}`
            : ''}
        </p>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {showBooks ? (
          <>
            <Metric label="Total reading time" value={formatMinutes(result.totalReadingMinutes)} />
            <Metric
              label="Reading days"
              value={
                result.requiredReadingDays == null
                  ? '—'
                  : String(result.requiredReadingDays)
              }
            />
            <Metric label="Total pages" value={String(result.totalPages)} />
            <Metric
              label="Avg days / book"
              value={
                result.avgDaysPerBook == null
                  ? '—'
                  : String(result.avgDaysPerBook)
              }
            />
          </>
        ) : null}
        {showMovies ? (
          <>
            <Metric
              label="Film runtime"
              value={formatMinutes(result.totalRuntimeMinutes)}
            />
            <Metric
              label="Break time"
              value={formatMinutes(result.totalBreakMinutes)}
            />
            <Metric
              label="Marathon duration"
              value={formatMinutes(result.totalMarathonMinutes)}
            />
            <Metric
              label="Watching days"
              value={
                result.requiredWatchingDays == null
                  ? '—'
                  : String(result.requiredWatchingDays)
              }
            />
          </>
        ) : null}
      </div>

      {showBooks && result.bookRows.length > 0 ? (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[18rem] text-left text-sm">
            <caption className="sr-only">Per-book reading breakdown</caption>
            <thead className="bg-muted/40 text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">#</th>
                <th className="px-3 py-2 font-medium">Book</th>
                <th className="px-3 py-2 font-medium">Pages</th>
                <th className="px-3 py-2 font-medium">Time</th>
              </tr>
            </thead>
            <tbody>
              {result.bookRows.map((row) => (
                <tr key={row.id} className="border-t border-border">
                  <td className="px-3 py-2">{row.orderIndex}</td>
                  <td className="px-3 py-2 text-accent">{row.title}</td>
                  <td className="px-3 py-2">{row.pages}</td>
                  <td className="px-3 py-2">
                    {formatMinutes(row.readingMinutes)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      {showMovies && result.movieRows.length > 0 ? (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[18rem] text-left text-sm">
            <caption className="sr-only">Per-movie runtime breakdown</caption>
            <thead className="bg-muted/40 text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">Movie</th>
                <th className="px-3 py-2 font-medium">Edition</th>
                <th className="px-3 py-2 font-medium">Runtime</th>
              </tr>
            </thead>
            <tbody>
              {result.movieRows.map((row) => (
                <tr key={row.id} className="border-t border-border">
                  <td className="px-3 py-2 text-accent">{row.title}</td>
                  <td className="px-3 py-2 capitalize">{row.edition}</td>
                  <td className="px-3 py-2">
                    {formatMinutes(row.runtimeMinutes)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      <div className="rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4">
        <p className="text-sm font-semibold text-accent">Schedule notes</p>
        <p className="mt-2 text-xs text-muted-foreground sm:text-sm">
          {result.scheduleNote}
        </p>
        {result.movieCompletionDateTime ? (
          <p className="mt-2 text-xs text-muted-foreground">
            Approx. watching end marker: {result.movieCompletionDateTime}
          </p>
        ) : null}
        {result.warnings.map((w) => (
          <p key={w} className="mt-2 text-xs text-destructive">
            {w}
          </p>
        ))}
        <p className="mt-3 text-xs text-muted-foreground">{result.modelNote}</p>
        <p className="mt-2 text-xs font-medium text-muted-foreground">
          {result.disclaimer}
        </p>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-white px-3 py-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-0.5 text-sm font-semibold text-accent">{value}</p>
    </div>
  );
}
