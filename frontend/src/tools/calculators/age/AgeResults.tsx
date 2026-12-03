'use client';

import { formatExactAge } from './calculation';
import type { AgeCalculationResult } from './types';

interface Props {
  result: AgeCalculationResult | null;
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

export function AgeResults({ result, detailsOpen, onToggleDetails }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-sm text-muted-foreground"
        role="status"
      >
        Enter a date of birth and a calculation date on or after birth to see
        your age.
      </div>
    );
  }

  const { exactAge } = result;

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-2xl border border-border bg-muted/20 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Your exact age
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
          {result.primaryLabel}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Calendar age: {formatExactAge(exactAge)}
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
          {result.daysUntilBirthday === 0
            ? 'That’s today.'
            : `${result.daysUntilBirthday.toLocaleString('en-US')} day${result.daysUntilBirthday === 1 ? '' : 's'} remaining`}
          {' · '}
          {result.nextBirthdayWeekday}
          {' · turn '}
          {result.ageOnNextBirthday}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Metric
          label="Total days"
          value={result.totalDays.toLocaleString('en-US')}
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
          label="Completed months"
          value={result.totalMonths.toLocaleString('en-US')}
        />
        <Metric
          label="Total hours"
          value={result.totalHours.toLocaleString('en-US')}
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
            <p>
              Born {result.birthDateLabel} ({result.weekdayOfBirth})
            </p>
            <p>As of {result.calculationDateLabel}</p>
            <p>
              Minutes: {result.totalMinutes.toLocaleString('en-US')} · Seconds:{' '}
              {result.totalSeconds.toLocaleString('en-US')}
            </p>
            <p>
              Inclusive end date:{' '}
              {result.includeEndDate ? 'yes (total days +1)' : 'no'}
            </p>
            <p>Zodiac (optional): {result.zodiacSign}</p>
            <p className="text-xs">{result.modelNote}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
