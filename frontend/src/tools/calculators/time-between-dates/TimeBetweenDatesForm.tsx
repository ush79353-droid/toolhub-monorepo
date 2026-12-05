'use client';

import {
  ALL_DAYS,
  MAX_EXCLUSIONS,
  UNIT_OPTIONS,
  WORKING_UNIT_OPTIONS,
  type DayOfWeek,
  type TimeBetweenDatesFieldErrors,
  type TimeBetweenDatesInput,
  type TimeBetweenUnit,
  type WorkingTimeUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/15 px-3 py-3 space-y-3';

interface Props {
  input: TimeBetweenDatesInput;
  errors: TimeBetweenDatesFieldErrors;
  onChange: (next: TimeBetweenDatesInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function dayLabel(day: DayOfWeek): string {
  return day.charAt(0).toUpperCase() + day.slice(1);
}

export function TimeBetweenDatesForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<TimeBetweenDatesInput>) =>
    onChange({ ...input, ...patch });

  const toggleWorkingDay = (day: DayOfWeek) => {
    const has = input.workingDays.includes(day);
    const workingDays = has
      ? input.workingDays.filter((d) => d !== day)
      : [...input.workingDays, day];
    const patch: Partial<TimeBetweenDatesInput> = { workingDays };
    if (
      !has &&
      (day === 'saturday' || day === 'sunday') &&
      input.excludeWeekends
    ) {
      patch.excludeWeekends = false;
    }
    set(patch);
  };

  const setListItem = (
    key: 'holidays' | 'customExcludedDates',
    index: number,
    value: string
  ) => {
    const list = [...input[key]];
    list[index] = value;
    set({ [key]: list });
  };

  const addListItem = (key: 'holidays' | 'customExcludedDates') => {
    if (input[key].length >= MAX_EXCLUSIONS) return;
    set({ [key]: [...input[key], ''] });
  };

  const removeListItem = (
    key: 'holidays' | 'customExcludedDates',
    index: number
  ) => {
    const list = input[key].filter((_, i) => i !== index);
    set({ [key]: list.length > 0 ? list : [''] });
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Calculate the time between two dates. Expand Working Time for weekday
        rules and Custom time to exclude extra dates.
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="tbd-from">
          From
        </label>
        <input
          id="tbd-from"
          type="date"
          className={inputClass}
          value={input.fromDate}
          onChange={(e) => set({ fromDate: e.target.value })}
          aria-invalid={Boolean(errors.fromDate)}
        />
        <FieldError message={errors.fromDate} />
      </div>

      <div>
        <label className={labelClass} htmlFor="tbd-to">
          To
        </label>
        <input
          id="tbd-to"
          type="date"
          className={inputClass}
          value={input.toDate}
          onChange={(e) => set({ toDate: e.target.value })}
          aria-invalid={Boolean(errors.toDate)}
        />
        <FieldError message={errors.toDate} />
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
      <p className="text-xs text-muted-foreground">
        Off = exclusive (To − From). On = count the ending calendar day too.
      </p>

      <fieldset className="space-y-2">
        <legend className={`${labelClass} mb-2`}>Time between</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {UNIT_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className={`flex h-11 cursor-pointer items-center justify-center rounded-lg border text-sm ${
                input.unit === opt.value
                  ? 'border-primary bg-primary/10 font-medium text-accent'
                  : 'border-border bg-white text-accent'
              }`}
            >
              <input
                type="radio"
                className="sr-only"
                name="time-between-dates-unit"
                value={opt.value}
                checked={input.unit === opt.value}
                onChange={() =>
                  set({ unit: opt.value as TimeBetweenUnit })
                }
              />
              {opt.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="rounded-xl border border-border bg-muted/10 px-3 py-3">
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          onClick={() => set({ workingOpen: !input.workingOpen })}
          aria-expanded={input.workingOpen}
        >
          Working Time
          <span className="text-xs font-normal text-muted-foreground">
            {input.workingOpen ? '▴' : '▾'}
          </span>
        </button>
        {input.workingOpen ? (
          <div className="mt-3 space-y-3">
            <div>
              <label className={labelClass} htmlFor="tbd-working-unit">
                Working time unit
              </label>
              <select
                id="tbd-working-unit"
                className={inputClass}
                value={input.workingUnit}
                onChange={(e) =>
                  set({
                    workingUnit: e.target.value as WorkingTimeUnit,
                  })
                }
              >
                {WORKING_UNIT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <div className={sectionClass}>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                Working weekdays
              </p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {ALL_DAYS.map((day) => (
                  <label
                    key={day}
                    className="flex items-center gap-2 text-sm text-accent"
                  >
                    <input
                      type="checkbox"
                      className="size-4 rounded border-border"
                      checked={input.workingDays.includes(day)}
                      onChange={() => toggleWorkingDay(day)}
                    />
                    {dayLabel(day)}
                  </label>
                ))}
              </div>
              <label className="flex items-center gap-2 text-sm text-accent">
                <input
                  type="checkbox"
                  className="size-4 rounded border-border"
                  checked={input.excludeWeekends}
                  onChange={(e) => {
                    const excludeWeekends = e.target.checked;
                    set({
                      excludeWeekends,
                      workingDays: excludeWeekends
                        ? input.workingDays.filter(
                            (d) => d !== 'saturday' && d !== 'sunday'
                          )
                        : input.workingDays,
                    });
                  }}
                />
                Exclude weekends
              </label>
              <label className="flex items-center gap-2 text-sm text-accent">
                <input
                  type="checkbox"
                  className="size-4 rounded border-border"
                  checked={input.excludeHolidays}
                  onChange={(e) =>
                    set({ excludeHolidays: e.target.checked })
                  }
                />
                Exclude holidays (manual list)
              </label>
            </div>

            {input.excludeHolidays ? (
              <div className="space-y-3">
                <p className="text-xs text-muted-foreground">
                  No regional holiday dataset is loaded. Enter up to{' '}
                  {MAX_EXCLUSIONS} dates.
                </p>
                {errors.holidays ? (
                  <FieldError message={errors.holidays} />
                ) : null}
                {input.holidays.map((h, index) => (
                  <div
                    key={`holiday-${index}`}
                    className="flex items-end gap-2"
                  >
                    <div className="min-w-0 flex-1">
                      <label
                        className={labelClass}
                        htmlFor={`tbd-holiday-${index}`}
                      >
                        Holiday {index + 1}
                      </label>
                      <input
                        id={`tbd-holiday-${index}`}
                        type="date"
                        className={inputClass}
                        value={h}
                        onChange={(e) =>
                          setListItem('holidays', index, e.target.value)
                        }
                      />
                    </div>
                    <button
                      type="button"
                      className="h-11 shrink-0 rounded-lg border border-border px-3 text-xs text-muted-foreground hover:bg-muted/40"
                      onClick={() => removeListItem('holidays', index)}
                      aria-label={`Remove holiday ${index + 1}`}
                    >
                      Remove
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  className="text-sm font-medium text-accent underline-offset-2 hover:underline disabled:opacity-50"
                  onClick={() => addListItem('holidays')}
                  disabled={input.holidays.length >= MAX_EXCLUSIONS}
                >
                  + Add another holiday
                </button>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="rounded-xl border border-border bg-muted/10 px-3 py-3">
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          onClick={() => set({ customOpen: !input.customOpen })}
          aria-expanded={input.customOpen}
        >
          Custom time
          <span className="text-xs font-normal text-muted-foreground">
            {input.customOpen ? '▴' : '▾'}
          </span>
        </button>
        {input.customOpen ? (
          <div className="mt-3 space-y-3">
            <p className="text-xs text-muted-foreground">
              Exclude additional calendar dates from the working-day tally
              (leave, shutdowns). This does not change the standard calendar-day
              result. Up to {MAX_EXCLUSIONS} dates.
            </p>
            {errors.customExcludedDates ? (
              <FieldError message={errors.customExcludedDates} />
            ) : null}
            {input.customExcludedDates.map((d, index) => (
              <div key={`custom-${index}`} className="flex items-end gap-2">
                <div className="min-w-0 flex-1">
                  <label
                    className={labelClass}
                    htmlFor={`tbd-custom-${index}`}
                  >
                    Excluded date {index + 1}
                  </label>
                  <input
                    id={`tbd-custom-${index}`}
                    type="date"
                    className={inputClass}
                    value={d}
                    onChange={(e) =>
                      setListItem(
                        'customExcludedDates',
                        index,
                        e.target.value
                      )
                    }
                  />
                </div>
                <button
                  type="button"
                  className="h-11 shrink-0 rounded-lg border border-border px-3 text-xs text-muted-foreground hover:bg-muted/40"
                  onClick={() =>
                    removeListItem('customExcludedDates', index)
                  }
                  aria-label={`Remove excluded date ${index + 1}`}
                >
                  Remove
                </button>
              </div>
            ))}
            <button
              type="button"
              className="text-sm font-medium text-accent underline-offset-2 hover:underline disabled:opacity-50"
              onClick={() => addListItem('customExcludedDates')}
              disabled={
                input.customExcludedDates.length >= MAX_EXCLUSIONS
              }
            >
              + Add another date
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
