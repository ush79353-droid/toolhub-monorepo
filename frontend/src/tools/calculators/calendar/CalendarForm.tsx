'use client';

import {
  OPERATION_OPTIONS,
  type CalendarCalculatorInput,
  type CalendarFieldErrors,
  type CalendarOperation,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: CalendarCalculatorInput;
  errors: CalendarFieldErrors;
  onChange: (next: CalendarCalculatorInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function CalendarForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<CalendarCalculatorInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Add or subtract years, months, weeks, and days from a start date.
        Months and years clamp to the last valid day when needed (Jan 31 + 1
        month → Feb 28/29).
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="cal-start">
          Start date
        </label>
        <input
          id="cal-start"
          type="date"
          className={inputClass}
          value={input.startDate}
          onChange={(e) => set({ startDate: e.target.value })}
          aria-invalid={Boolean(errors.startDate)}
        />
        <FieldError message={errors.startDate} />
      </div>

      <fieldset className="space-y-2">
        <legend className={`${labelClass} mb-2`}>Add or subtract time</legend>
        {OPERATION_OPTIONS.map((opt) => (
          <label
            key={opt.value}
            className="flex items-center gap-2 text-sm text-accent"
          >
            <input
              type="radio"
              className="size-4 border-border"
              name="calendar-operation"
              value={opt.value}
              checked={input.operation === opt.value}
              onChange={() =>
                set({ operation: opt.value as CalendarOperation })
              }
            />
            {opt.label}
          </label>
        ))}
      </fieldset>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="cal-years">
            Years
          </label>
          <input
            id="cal-years"
            type="text"
            inputMode="numeric"
            className={inputClass}
            value={input.years}
            onChange={(e) => set({ years: e.target.value })}
            aria-invalid={Boolean(errors.years)}
          />
          <FieldError message={errors.years} />
        </div>
        <div>
          <label className={labelClass} htmlFor="cal-months">
            Months
          </label>
          <input
            id="cal-months"
            type="text"
            inputMode="numeric"
            className={inputClass}
            value={input.months}
            onChange={(e) => set({ months: e.target.value })}
            aria-invalid={Boolean(errors.months)}
          />
          <FieldError message={errors.months} />
        </div>
        <div>
          <label className={labelClass} htmlFor="cal-weeks">
            Weeks
          </label>
          <input
            id="cal-weeks"
            type="text"
            inputMode="numeric"
            className={inputClass}
            value={input.weeks}
            onChange={(e) => set({ weeks: e.target.value })}
            aria-invalid={Boolean(errors.weeks)}
          />
          <FieldError message={errors.weeks} />
        </div>
        <div>
          <label className={labelClass} htmlFor="cal-days">
            Days
          </label>
          <input
            id="cal-days"
            type="text"
            inputMode="numeric"
            className={inputClass}
            value={input.days}
            onChange={(e) => set({ days: e.target.value })}
            aria-invalid={Boolean(errors.days)}
          />
          <FieldError message={errors.days} />
        </div>
      </div>
    </div>
  );
}
