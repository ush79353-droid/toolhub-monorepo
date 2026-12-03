'use client';

import type { ReactNode } from 'react';
import type {
  LeapYearFieldErrors,
  LeapYearInput,
  LeapYearRangeResult,
  LeapYearSingleResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';

interface Props {
  input: LeapYearInput;
  errors: LeapYearFieldErrors;
  single: LeapYearSingleResult | null;
  range: LeapYearRangeResult | null;
  onChange: (next: LeapYearInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Section({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className={sectionClass}>
      <button
        type="button"
        className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
        onClick={onToggle}
        aria-expanded={open}
      >
        {title}
        <span className="text-xs font-normal text-muted-foreground">
          {open ? 'Hide' : 'Show'}
        </span>
      </button>
      {open ? <div className="mt-3 space-y-3">{children}</div> : null}
    </div>
  );
}

export function LeapYearForm({
  input,
  errors,
  single,
  range,
  onChange,
}: Props) {
  const set = (patch: Partial<LeapYearInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Check any Gregorian year, or count leap years between two inclusive
        endpoints. Century years leap only when divisible by 400.
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <Section
        title="Is it a leap year?"
        open={input.checkOpen}
        onToggle={() => set({ checkOpen: !input.checkOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="ly-year">
            Your year
          </label>
          <input
            id="ly-year"
            className={inputClass}
            inputMode="numeric"
            placeholder="Enter year"
            value={input.year}
            onChange={(e) => set({ year: e.target.value })}
            aria-invalid={Boolean(errors.year)}
          />
          <FieldError message={errors.year} />
        </div>

        <div
          className="rounded-xl border border-border bg-white px-3 py-3"
          aria-live="polite"
        >
          <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
            Status
          </p>
          <p className="mt-1 text-lg font-semibold text-accent">
            {single ? single.statusLabel : '—'}
          </p>
          {single ? (
            <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
              <li>Days in year: {single.daysInYear}</li>
              <li>February days: {single.februaryDays}</li>
              <li>Next leap year: {single.nextLeapYear}</li>
            </ul>
          ) : (
            <p className="mt-1 text-xs text-muted-foreground">
              Enter a year to see leap-year status.
            </p>
          )}
        </div>
      </Section>

      <Section
        title="Range"
        open={input.rangeOpen}
        onToggle={() => set({ rangeOpen: !input.rangeOpen })}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="ly-start">
              Start year
            </label>
            <input
              id="ly-start"
              className={inputClass}
              inputMode="numeric"
              placeholder="Enter start year"
              value={input.startYear}
              onChange={(e) => set({ startYear: e.target.value })}
              aria-invalid={Boolean(errors.startYear)}
            />
            <FieldError message={errors.startYear} />
          </div>
          <div>
            <label className={labelClass} htmlFor="ly-end">
              End year
            </label>
            <input
              id="ly-end"
              className={inputClass}
              inputMode="numeric"
              placeholder="Enter end year"
              value={input.endYear}
              onChange={(e) => set({ endYear: e.target.value })}
              aria-invalid={Boolean(errors.endYear)}
            />
            <FieldError message={errors.endYear} />
          </div>
        </div>
        <FieldError message={errors.range} />

        <div
          className="rounded-xl border border-border bg-white px-3 py-3"
          aria-live="polite"
        >
          {range ? (
            <>
              <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                Range {range.startYear}–{range.endYear}
              </p>
              <p className="mt-1 text-lg font-semibold text-accent">
                {range.totalLeapYears} leap year
                {range.totalLeapYears === 1 ? '' : 's'}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Common years: {range.commonYears}
              </p>
              <p className="mt-2 text-sm text-accent break-words">
                {range.leapYears.length
                  ? range.leapYears.join(', ')
                  : 'No leap years in this range.'}
                {range.listTruncated
                  ? ` … (list capped; total count ${range.totalLeapYears} is exact)`
                  : ''}
              </p>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              Enter start and end years to list leap years in the range.
            </p>
          )}
        </div>
      </Section>
    </div>
  );
}
