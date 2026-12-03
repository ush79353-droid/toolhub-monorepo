'use client';

import { formatExactAge } from './calculation';
import type { BirthdayResult } from './types';

interface Props {
  result: BirthdayResult | null;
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

export function BirthdayResults({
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
        Enter a date of birth and an as-of date on or after birth to see your
        age and next birthday.
      </div>
    );
  }

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-2xl border border-border bg-muted/20 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Your age
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
          {result.primaryLabel}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Calendar:{' '}
          {formatExactAge({
            years: result.years,
            months: result.months,
            days: result.days,
          })}
        </p>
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
            ? result.countdownLabel
            : `In ${result.countdownLabel} · ${result.daysUntilNextBirthday.toLocaleString('en-US')} day${result.daysUntilNextBirthday === 1 ? '' : 's'} · ${result.nextBirthdayWeekday} · turn ${result.ageTurning}`}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Metric
          label="Total months"
          value={result.totalMonths.toLocaleString('en-US')}
        />
        <Metric
          label="Total weeks"
          value={`${result.totalWeeks.toLocaleString('en-US')}${
            result.weekRemainderDays
              ? ` (+${result.weekRemainderDays}d)`
              : ''
          }`}
        />
        <Metric
          label="Total days"
          value={result.totalDays.toLocaleString('en-US')}
        />
        <Metric
          label="Total hours"
          value={result.totalHours.toLocaleString('en-US')}
        />
        {result.includeTime ? (
          <>
            <Metric
              label="Total minutes"
              value={result.totalMinutes.toLocaleString('en-US')}
            />
            <Metric
              label="Total seconds"
              value={result.totalSeconds.toLocaleString('en-US')}
            />
          </>
        ) : null}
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
            <p>
              Born {result.birthDateLabel} ({result.weekdayOfBirth})
            </p>
            <p>As of {result.referenceDateLabel}</p>
            <p>{result.timePrecisionNote}</p>
            <p className="text-xs">{result.modelNote}</p>
            <p className="text-xs">{result.disclaimer}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
