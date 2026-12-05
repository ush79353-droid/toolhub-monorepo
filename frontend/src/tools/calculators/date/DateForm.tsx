'use client';

import {
  MODE_OPTIONS,
  OPERATION_OPTIONS,
  type DateCalcMode,
  type DateCalculatorInput,
  type DateFieldErrors,
  type DateOperation,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: DateCalculatorInput;
  errors: DateFieldErrors;
  onChange: (next: DateCalculatorInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function DateForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<DateCalculatorInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Add or subtract calendar time, compute duration between two dates, or
        offset by days only. Months clamp to month-end when needed.
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <fieldset className="space-y-2">
        <legend className={`${labelClass} mb-2`}>Calculation mode</legend>
        {MODE_OPTIONS.map((opt) => (
          <label
            key={opt.value}
            className="flex items-center gap-2 text-sm text-accent"
          >
            <input
              type="radio"
              className="size-4 border-border"
              name="date-calc-mode"
              value={opt.value}
              checked={input.mode === opt.value}
              onChange={() => set({ mode: opt.value as DateCalcMode })}
            />
            {opt.label}
          </label>
        ))}
      </fieldset>

      <div>
        <label className={labelClass} htmlFor="date-start">
          Start date
        </label>
        <input
          id="date-start"
          type="date"
          className={inputClass}
          value={input.startDate}
          onChange={(e) => set({ startDate: e.target.value })}
          aria-invalid={Boolean(errors.startDate)}
        />
        <FieldError message={errors.startDate} />
      </div>

      {input.mode === 'difference' ? (
        <>
          <div>
            <label className={labelClass} htmlFor="date-end">
              End date
            </label>
            <input
              id="date-end"
              type="date"
              className={inputClass}
              value={input.endDate}
              onChange={(e) => set({ endDate: e.target.value })}
              aria-invalid={Boolean(errors.endDate)}
            />
            <FieldError message={errors.endDate} />
          </div>
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              className="size-4 rounded border-border"
              checked={input.includeEndDate}
              onChange={(e) => set({ includeEndDate: e.target.checked })}
            />
            Include end date in total days
          </label>
        </>
      ) : null}

      {input.mode !== 'difference' ? (
        <fieldset className="space-y-2">
          <legend className={`${labelClass} mb-2`}>Add or subtract</legend>
          {OPERATION_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className="flex items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                className="size-4 border-border"
                name="date-operation"
                value={opt.value}
                checked={input.operation === opt.value}
                onChange={() =>
                  set({ operation: opt.value as DateOperation })
                }
              />
              {opt.label}
            </label>
          ))}
        </fieldset>
      ) : null}

      {input.mode === 'add-subtract' ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {(
            [
              ['years', 'Years', input.years, errors.years],
              ['months', 'Months', input.months, errors.months],
              ['weeks', 'Weeks', input.weeks, errors.weeks],
              ['days', 'Days', input.days, errors.days],
            ] as const
          ).map(([key, label, value, err]) => (
            <div key={key}>
              <label className={labelClass} htmlFor={`date-${key}`}>
                {label}
              </label>
              <input
                id={`date-${key}`}
                type="text"
                inputMode="numeric"
                className={inputClass}
                value={value}
                onChange={(e) => set({ [key]: e.target.value })}
                aria-invalid={Boolean(err)}
              />
              <FieldError message={err} />
            </div>
          ))}
        </div>
      ) : null}

      {input.mode === 'days' ? (
        <div>
          <label className={labelClass} htmlFor="date-days-only">
            Days
          </label>
          <input
            id="date-days-only"
            type="text"
            inputMode="numeric"
            className={inputClass}
            value={input.daysOnly}
            onChange={(e) => set({ daysOnly: e.target.value })}
            aria-invalid={Boolean(errors.daysOnly)}
          />
          <FieldError message={errors.daysOnly} />
        </div>
      ) : null}
    </div>
  );
}
