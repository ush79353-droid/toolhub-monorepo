'use client';

import type { AgeDifferenceResult, PersonKey } from './types';

interface Props {
  result: AgeDifferenceResult | null;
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

function personName(key: PersonKey): string {
  if (key === 'same') return 'Same';
  return key === 'person1' ? 'Person 1' : 'Person 2';
}

export function AgeDifferenceResults({
  result,
  detailsOpen,
  onToggleDetails,
}: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-sm text-muted-foreground"
        role="status"
      >
        Enter ages, dates of birth, or birth years for both people to see the
        gap.
      </div>
    );
  }

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-2xl border border-border bg-muted/20 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Age difference
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
          {result.method === 'birth-year' ? 'Approximate: ' : ''}
          {result.primaryLabel}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {result.isExact
            ? 'Calendar-exact from dates of birth'
            : `Precision: ${result.precision} (not DOB-exact)`}
        </p>
      </div>

      <p className="text-sm text-muted-foreground">{result.explanation}</p>

      <div className="grid gap-3 sm:grid-cols-2">
        <Metric label="Older" value={personName(result.olderPerson)} />
        <Metric label="Younger" value={personName(result.youngerPerson)} />
        <Metric
          label="Completed months"
          value={result.totalMonths.toLocaleString('en-US')}
        />
        <Metric
          label="Total days"
          value={
            result.totalDays != null
              ? result.totalDays.toLocaleString('en-US')
              : 'n/a'
          }
        />
      </div>

      <div className="rounded-xl border border-border bg-muted/10 px-3 py-3">
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          onClick={onToggleDetails}
          aria-expanded={detailsOpen}
        >
          More details
          <span className="text-xs font-normal text-muted-foreground">
            {detailsOpen ? 'Hide' : 'Show'}
          </span>
        </button>
        {detailsOpen ? (
          <div className="mt-3 space-y-2 text-sm text-muted-foreground">
            <p>Person 1: {result.person1Summary}</p>
            <p>Person 2: {result.person2Summary}</p>
            {result.totalWeeks != null ? (
              <p>
                Weeks: {result.totalWeeks.toLocaleString('en-US')}
                {result.weekRemainderDays
                  ? ` (+${result.weekRemainderDays}d)`
                  : ''}
              </p>
            ) : (
              <p>Weeks/hours: unavailable without dates of birth.</p>
            )}
            {result.totalHours != null ? (
              <p>
                Hours: {result.totalHours.toLocaleString('en-US')} · Minutes:{' '}
                {result.totalMinutes!.toLocaleString('en-US')} · Seconds:{' '}
                {result.totalSeconds!.toLocaleString('en-US')}
              </p>
            ) : null}
            <p className="text-xs">{result.modelNote}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
