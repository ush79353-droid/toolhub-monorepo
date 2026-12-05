'use client';

import type { DateCalculatorResult } from './types';

interface Props {
  result: DateCalculatorResult | null;
  detailsOpen: boolean;
  onToggleDetails: () => void;
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-white px-3 py-2.5">
      <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="mt-0.5 text-lg font-semibold tabular-nums text-accent">
        {value}
      </p>
    </div>
  );
}

export function DateResults({ result, detailsOpen, onToggleDetails }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-sm text-muted-foreground"
        role="status"
      >
        Enter valid dates and duration values to see the calculated result.
      </div>
    );
  }

  const isDiff = result.mode === 'difference';

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-2xl border border-border bg-muted/20 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          {isDiff ? 'Date difference' : 'Resulting date'}
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {result.primaryLabel}
        </p>
        {!isDiff && result.resultingDateIso ? (
          <p className="mt-1 text-xs text-muted-foreground">
            ISO {result.resultingDateIso}
          </p>
        ) : null}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {isDiff ? (
          <>
            <Metric
              label="Total days"
              value={result.totalDays.toLocaleString('en-US')}
            />
            <Metric
              label="Total weeks"
              value={`${result.totalWeeks.toLocaleString('en-US')} (+${result.weekRemainderDays}d)`}
            />
            <Metric
              label="Total months"
              value={result.totalMonths.toLocaleString('en-US')}
            />
            <Metric
              label="Total hours"
              value={result.totalHours.toLocaleString('en-US')}
            />
            <Metric
              label="Total minutes"
              value={result.totalMinutes.toLocaleString('en-US')}
            />
            <Metric
              label="Include end date"
              value={result.includeEndDate ? 'Yes' : 'No'}
            />
          </>
        ) : (
          <>
            <Metric label="Start" value={result.startDateLabel} />
            <Metric
              label="Operation"
              value={result.operation === 'add' ? 'Add' : 'Subtract'}
            />
            <Metric
              label="Span days"
              value={result.totalDays.toLocaleString('en-US')}
            />
            <Metric
              label="Crosses year"
              value={result.crossesYearBoundary ? 'Yes' : 'No'}
            />
          </>
        )}
      </div>

      <div className="rounded-xl border border-border bg-muted/10 px-3 py-3">
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          onClick={onToggleDetails}
          aria-expanded={detailsOpen}
        >
          Date summary
          <span className="text-xs font-normal text-muted-foreground">
            {detailsOpen ? 'Hide' : 'Show'}
          </span>
        </button>
        {detailsOpen ? (
          <div className="mt-3 space-y-2 text-sm text-muted-foreground">
            <p>
              Start: {result.startDateLabel} ({result.startWeekday})
            </p>
            {isDiff ? (
              <p>
                End: {result.endDateLabel} ({result.endWeekday})
              </p>
            ) : (
              <p>
                Result: {result.resultingDateLabel} ({result.resultingWeekday})
              </p>
            )}
            <p className="text-xs">{result.modelNote}</p>
            <p className="text-xs">{result.disclaimer}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
