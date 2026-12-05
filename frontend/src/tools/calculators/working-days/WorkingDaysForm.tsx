'use client';

import {
  MAX_HOLIDAYS,
  WORKING_DAY_MODE_OPTIONS,
  type WorkingDayMode,
  type WorkingDaysFieldErrors,
  type WorkingDaysInput,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/15 px-3 py-3 space-y-3';

interface Props {
  input: WorkingDaysInput;
  errors: WorkingDaysFieldErrors;
  onChange: (next: WorkingDaysInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function WorkingDaysForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<WorkingDaysInput>) =>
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

      <div>
        <label className={labelClass} htmlFor="wdays-start">
          Start date
        </label>
        <input
          id="wdays-start"
          type="date"
          className={inputClass}
          value={input.startDate}
          onChange={(e) => set({ startDate: e.target.value })}
          aria-invalid={Boolean(errors.startDate)}
        />
        <FieldError message={errors.startDate} />
      </div>

      <div>
        <label className={labelClass} htmlFor="wdays-end">
          End date
        </label>
        <input
          id="wdays-end"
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
        Include the end date
      </label>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Working days</p>
        <fieldset className="space-y-2">
          <legend className="sr-only">Working day mode</legend>
          {WORKING_DAY_MODE_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className={`flex items-start gap-2 rounded-lg border px-3 py-2 text-sm ${
                input.mode === opt.value
                  ? 'border-primary bg-primary/5 text-accent'
                  : 'border-border bg-white text-accent'
              }`}
            >
              <input
                type="radio"
                className="mt-0.5 size-4 border-border accent-primary"
                name="working-day-mode"
                value={opt.value}
                checked={input.mode === opt.value}
                onChange={() => set({ mode: opt.value as WorkingDayMode })}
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
          Holidays that you want to exclude
          <span className="text-xs font-normal text-muted-foreground">
            {input.holidaysOpen ? '−' : '+'}
          </span>
        </button>
        {input.holidaysOpen ? (
          <div className="mt-3 space-y-3">
            <p className="text-xs text-muted-foreground">
              You may enter up to {MAX_HOLIDAYS} dates; new empty dates will
              appear as needed.
            </p>
            {errors.holidays ? <FieldError message={errors.holidays} /> : null}
            {input.holidays.map((h, index) => (
              <div key={`holiday-${index}`}>
                <div className="flex items-end gap-2">
                  <div className="min-w-0 flex-1">
                    <label
                      className={labelClass}
                      htmlFor={`wdays-holiday-${index}`}
                    >
                      Holiday {index + 1}
                    </label>
                    <input
                      id={`wdays-holiday-${index}`}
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
