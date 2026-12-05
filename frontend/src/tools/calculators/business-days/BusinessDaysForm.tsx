'use client';

import {
  BUSINESS_DAY_MODE_OPTIONS,
  MAX_HOLIDAYS,
  type BusinessDayMode,
  type BusinessDaysFieldErrors,
  type BusinessDaysInput,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/15 px-3 py-3 space-y-3';

interface Props {
  input: BusinessDaysInput;
  errors: BusinessDaysFieldErrors;
  onChange: (next: BusinessDaysInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function BusinessDaysForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<BusinessDaysInput>) =>
    onChange({ ...input, ...patch });

  const setHoliday = (index: number, value: string) => {
    const holidays = [...input.holidays];
    holidays[index] = value;
    set({ holidays });
  };

  const addHoliday = () => {
    if (input.holidays.length >= MAX_HOLIDAYS) return;
    set({ holidays: [...input.holidays, ''] });
  };

  const removeHoliday = (index: number) => {
    const holidays = input.holidays.filter((_, i) => i !== index);
    set({ holidays: holidays.length > 0 ? holidays : [''] });
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Count working days between two dates. Choose weekend rules and exclude
        up to {MAX_HOLIDAYS} custom holidays (counted once when they would
        otherwise be working days).
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          Date range
        </p>
        <div>
          <label className={labelClass} htmlFor="bdays-start">
            Start date
          </label>
          <input
            id="bdays-start"
            type="date"
            className={inputClass}
            value={input.startDate}
            onChange={(e) => set({ startDate: e.target.value })}
            aria-invalid={Boolean(errors.startDate)}
          />
          <FieldError message={errors.startDate} />
        </div>
        <div>
          <label className={labelClass} htmlFor="bdays-end">
            End date
          </label>
          <input
            id="bdays-end"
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
          Include end date
        </label>
      </div>

      <div className={sectionClass}>
        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          Business days
        </p>
        <fieldset className="space-y-2">
          <legend className="sr-only">Business day mode</legend>
          {BUSINESS_DAY_MODE_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className="flex items-start gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                className="mt-0.5 size-4 border-border"
                name="business-day-mode"
                value={opt.value}
                checked={input.mode === opt.value}
                onChange={() => set({ mode: opt.value as BusinessDayMode })}
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </fieldset>
      </div>

      <div className="rounded-xl border border-border bg-muted/10 px-3 py-3">
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          onClick={() => set({ holidaysOpen: !input.holidaysOpen })}
          aria-expanded={input.holidaysOpen}
        >
          Holidays to be excluded
          <span className="text-xs font-normal text-muted-foreground">
            {input.holidaysOpen ? 'Hide' : 'Show'}
          </span>
        </button>
        {input.holidaysOpen ? (
          <div className="mt-3 space-y-3">
            <p className="text-xs text-muted-foreground">
              You may enter up to {MAX_HOLIDAYS} dates. Empty fields are
              ignored. Duplicates and days already excluded by weekend rules
              count once.
            </p>
            {errors.holidays ? <FieldError message={errors.holidays} /> : null}
            {input.holidays.map((h, index) => (
              <div key={`holiday-${index}`}>
                <div className="flex items-end gap-2">
                  <div className="min-w-0 flex-1">
                    <label
                      className={labelClass}
                      htmlFor={`bdays-holiday-${index}`}
                    >
                      Holiday {index + 1}
                    </label>
                    <input
                      id={`bdays-holiday-${index}`}
                      type="date"
                      className={inputClass}
                      value={h}
                      onChange={(e) => setHoliday(index, e.target.value)}
                    />
                  </div>
                  <button
                    type="button"
                    className="h-11 shrink-0 rounded-lg border border-border px-3 text-xs text-muted-foreground hover:bg-muted/40"
                    onClick={() => removeHoliday(index)}
                    aria-label={`Remove holiday ${index + 1}`}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
            <button
              type="button"
              className="text-sm font-medium text-accent underline-offset-2 hover:underline disabled:opacity-50"
              onClick={addHoliday}
              disabled={input.holidays.length >= MAX_HOLIDAYS}
            >
              + Add another holiday
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
