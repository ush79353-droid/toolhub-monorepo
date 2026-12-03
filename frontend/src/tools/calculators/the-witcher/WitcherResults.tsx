'use client';

import { round2 } from './calculation';
import type { WitcherCalculatorResult } from './types';

interface Props {
  result: WitcherCalculatorResult | null;
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-white px-3 py-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 text-lg font-semibold tabular-nums text-accent">
        {value}
      </p>
    </div>
  );
}

export function WitcherResults({ result }: Props) {
  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        Select books and reading preferences to build your Witcher reading plan.
      </div>
    );
  }

  const hoursMax = Math.max(
    1,
    ...result.schedule.map((r) => r.readingMinutes / 60)
  );
  const doneShare =
    result.totalPages > 0
      ? (result.completedPages / result.totalPages) * 100
      : 0;

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-xl border border-border bg-accent px-4 py-4 text-white sm:px-5">
        <p className="text-xs font-medium uppercase tracking-wide text-white/80">
          Estimated finish date
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums sm:text-3xl">
          {result.estimatedFinishDate ?? '—'}
        </p>
        <p className="mt-1 text-sm text-white/85">
          {result.estimatedReadingDays ?? '—'} reading days · start{' '}
          {result.startDate}
        </p>
      </div>

      {result.warnings.map((w) => (
        <p
          key={w}
          className="rounded-lg border border-border bg-muted/20 px-3 py-2 text-xs text-muted-foreground"
        >
          {w}
        </p>
      ))}

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Metric label="Books" value={String(result.totalBooks)} />
        <Metric label="Pages left" value={String(result.remainingPages)} />
        <Metric
          label="Hours left"
          value={String(round2(result.remainingReadingMinutes / 60))}
        />
        <Metric label="Progress" value={`${result.progressPercentage}%`} />
      </div>

      <div
        className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4"
        role="img"
        aria-label="Reading progress completed versus remaining pages"
      >
        <p className="text-sm font-semibold text-accent">Reading progress</p>
        <div className="mt-3 flex items-center gap-4">
          <div
            className="relative h-20 w-20 shrink-0 rounded-full"
            style={{
              background: `conic-gradient(var(--primary, #0d9488) ${doneShare}%, #e5e7eb 0)`,
            }}
            aria-hidden
          >
            <div className="absolute inset-2 flex items-center justify-center rounded-full bg-white text-xs font-semibold text-accent">
              {round2(doneShare)}%
            </div>
          </div>
          <ul className="space-y-1 text-sm text-muted-foreground">
            <li>Completed pages: {result.completedPages}</li>
            <li>Remaining pages: {result.remainingPages}</li>
            <li>Total pages: {result.totalPages}</li>
          </ul>
        </div>
      </div>

      <div
        className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4"
        role="img"
        aria-label="Reading time by book in hours"
      >
        <p className="text-sm font-semibold text-accent">
          Remaining reading time by book
        </p>
        <ul className="mt-3 space-y-2">
          {result.schedule.map((row) => {
            const hours = row.readingMinutes / 60;
            return (
              <li key={row.id}>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>
                    {row.orderIndex}. {row.title}
                    {row.completed ? ' (done)' : ''}
                  </span>
                  <span>{round2(hours)} h</span>
                </div>
                <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary/80"
                    style={{
                      width: `${Math.min(100, (hours / hoursMax) * 100)}%`,
                    }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4">
        <p className="text-sm font-semibold text-accent">
          Recommended reading plan
        </p>
        <ol className="mt-3 space-y-3">
          {result.schedule.map((row) => (
            <li
              key={row.id}
              className="rounded-lg border border-border bg-muted/10 px-3 py-2 text-sm"
            >
              <p className="font-medium text-accent">
                {row.orderIndex}. {row.title}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Pages: {row.pages} · remaining {row.remainingPages} · ~
                {round2(row.readingMinutes)} min
                {row.estimatedDays != null
                  ? ` · ~${row.estimatedDays} reading day(s)`
                  : ''}
                {row.completionDate
                  ? ` · complete by ${row.completionDate}`
                  : ''}
              </p>
            </li>
          ))}
        </ol>
      </div>

      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-3 py-3"
        role="img"
        aria-label="Reading timeline from start to finish"
      >
        <p className="text-sm font-semibold text-accent">Reading timeline</p>
        <p className="mt-2 text-xs text-muted-foreground">
          {result.startDate}
          {' → '}
          {result.estimatedFinishDate ?? '…'}
        </p>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-accent"
            style={{ width: `${Math.min(100, Math.max(4, doneShare))}%` }}
          />
        </div>
      </div>

      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
      <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
    </div>
  );
}
