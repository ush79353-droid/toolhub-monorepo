'use client';

import { localTodayIso } from './types';
import type {
  AgeInYearsMonthsAndDaysFieldErrors,
  AgeInYearsMonthsAndDaysInput,
  AgeInYearsMonthsAndDaysResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm font-semibold tabular-nums text-accent';
const unitClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const cardClass =
  'space-y-4 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5';

interface Props {
  input: AgeInYearsMonthsAndDaysInput;
  errors: AgeInYearsMonthsAndDaysFieldErrors;
  result: AgeInYearsMonthsAndDaysResult | null;
  onChange: (next: AgeInYearsMonthsAndDaysInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function AgePart({
  id,
  value,
  unit,
}: {
  id: string;
  value: string;
  unit: 'years' | 'months' | 'days';
}) {
  return (
    <div className="grid grid-cols-[1fr_minmax(5.5rem,auto)] gap-2">
      <input
        id={id}
        className={outClass}
        value={value}
        readOnly
        aria-readonly="true"
        tabIndex={0}
      />
      <select
        className={`${unitClass} disabled:cursor-default disabled:opacity-100`}
        value={unit}
        aria-label={`${unit} unit`}
        disabled
      >
        <option value={unit}>{unit}</option>
      </select>
    </div>
  );
}

export function AgeInYearsMonthsAndDaysForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<AgeInYearsMonthsAndDaysInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className={cardClass}>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="aymd-dob">
          Date of birth
        </label>
        <input
          id="aymd-dob"
          type="date"
          className={inputClass}
          value={input.dateOfBirth}
          onChange={(e) => set({ dateOfBirth: e.target.value })}
          aria-invalid={Boolean(errors.dateOfBirth)}
        />
        <FieldError message={errors.dateOfBirth} />
      </div>

      <div>
        <label className={labelClass} htmlFor="aymd-current">
          Current date
        </label>
        <input
          id="aymd-current"
          type="date"
          className={inputClass}
          value={input.currentDate}
          onChange={(e) => set({ currentDate: e.target.value })}
          aria-invalid={Boolean(errors.currentDate)}
        />
        <FieldError message={errors.currentDate} />
        <button
          type="button"
          className="mt-2 text-sm font-medium text-primary underline-offset-2 hover:underline"
          onClick={() => set({ currentDate: localTodayIso() })}
        >
          Today
        </button>
      </div>

      <div aria-live="polite">
        <p className={labelClass}>Your age</p>
        <div className="space-y-2">
          <AgePart
            id="aymd-years"
            value={
              result ? result.years.toLocaleString('en-US') : '—'
            }
            unit="years"
          />
          <AgePart
            id="aymd-months"
            value={
              result ? result.months.toLocaleString('en-US') : '—'
            }
            unit="months"
          />
          <AgePart
            id="aymd-days"
            value={result ? result.days.toLocaleString('en-US') : '—'}
            unit="days"
          />
        </div>
        {result ? (
          <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
            <li>
              From {result.birthDateLabel} to {result.currentDateLabel}
            </li>
            <li>{result.formattedAge}</li>
            <li>
              Elapsed days: {result.totalDays.toLocaleString('en-US')}
            </li>
            <li>
              Completed calendar months:{' '}
              {result.totalMonths.toLocaleString('en-US')}
            </li>
            <li>
              Approx. decimal years: {result.decimalYears.toFixed(4)}{' '}
              (days÷365.2425)
            </li>
          </ul>
        ) : null}
      </div>
    </div>
  );
}
