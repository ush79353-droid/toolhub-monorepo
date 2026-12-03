'use client';

import type { ChronologicalAgeResult } from './types';

interface Props {
  result: ChronologicalAgeResult | null;
  detailsOpen: boolean;
  onToggleDetails: () => void;
}

function AgeUnit({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl border border-border bg-white px-3 py-3 text-center">
      <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="mt-1 text-3xl font-semibold tabular-nums text-accent">
        {value.toLocaleString('en-US')}
      </p>
    </div>
  );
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

export function ChronologicalAgeResults({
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
        Enter a date of birth and a comparison date on or after birth to see
        chronological age.
      </div>
    );
  }

  return (
    <div className="space-y-4" aria-live="polite">
      <div>
        <p className="mb-2 text-[13px] font-medium text-accent">Your age</p>
        <div className="grid grid-cols-3 gap-2">
          <AgeUnit label="Years" value={result.years} />
          <AgeUnit label="Months" value={result.months} />
          <AgeUnit label="Days" value={result.days} />
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          {result.statusMessage}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Metric
          label="Total months"
          value={result.totalMonths.toLocaleString('en-US')}
        />
        <Metric
          label="Total days"
          value={result.totalDays.toLocaleString('en-US')}
        />
        <Metric
          label="Total weeks"
          value={`${result.totalWeeks.toLocaleString('en-US')} (+${result.weekRemainderDays}d)`}
        />
        <Metric
          label="Days until birthday"
          value={result.daysUntilBirthday.toLocaleString('en-US')}
        />
      </div>

      <div className="rounded-2xl border border-border bg-white p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Next birthday
        </p>
        <p className="mt-1 text-lg font-semibold text-accent">
          {result.nextBirthdayLabel}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {result.isBirthdayToday
            ? 'Today'
            : `Turning ${result.ageTurning}`}
        </p>
      </div>

      <div className="rounded-xl border border-border bg-muted/10 px-3 py-3">
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          onClick={onToggleDetails}
          aria-expanded={detailsOpen}
        >
          Additional information
          <span className="text-xs font-normal text-muted-foreground">
            {detailsOpen ? 'Hide' : 'Show'}
          </span>
        </button>
        {detailsOpen ? (
          <div className="mt-3 space-y-2 text-sm text-muted-foreground">
            <p>
              Born {result.dateOfBirthLabel} ({result.birthDayOfWeek})
            </p>
            <p>
              As of {result.comparisonDateLabel} ({result.comparisonDayOfWeek})
            </p>
            <p className="text-xs">{result.modelNote}</p>
            <p className="text-xs">{result.disclaimer}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
