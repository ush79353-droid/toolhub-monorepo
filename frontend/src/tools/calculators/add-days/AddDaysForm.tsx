'use client';

import {
  ALL_DAYS,
  MAX_EXCLUSIONS,
  TIME_UNIT_OPTIONS,
  type DayOfWeek,
  type AddDaysFieldErrors,
  type AddDaysInput,
  type AddDaysResult,
  type TimeUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'min-h-11 w-full rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm font-medium text-accent';
const cardClass =
  'space-y-4 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5';
const sectionClass =
  'rounded-xl border border-border bg-muted/15 px-3 py-3 space-y-3';

interface Props {
  input: AddDaysInput;
  errors: AddDaysFieldErrors;
  result: AddDaysResult | null;
  onChange: (next: AddDaysInput) => void;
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

export function AddDaysForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<AddDaysInput>) =>
    onChange({ ...input, ...patch });

  const toggleWorkingDay = (day: DayOfWeek) => {
    const has = input.workingDays.includes(day);
    const workingDays = has
      ? input.workingDays.filter((d) => d !== day)
      : [...input.workingDays, day];
    const patch: Partial<AddDaysInput> = { workingDays };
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
    <div className={cardClass}>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="adc-from">
          From
        </label>
        <input
          id="adc-from"
          type="date"
          className={inputClass}
          value={
            result?.calculationMode === 'reverse'
              ? result.startDate
              : input.fromDate
          }
          onChange={(e) => {
            const both = Boolean(input.toDate.trim());
            set({
              fromDate: e.target.value,
              lastEdited: both ? 'both' : 'from',
            });
          }}
          aria-invalid={Boolean(errors.fromDate)}
        />
        <FieldError message={errors.fromDate} />
      </div>

      <div>
        <label className={labelClass} htmlFor="adc-to">
          To
        </label>
        <input
          id="adc-to"
          type="date"
          className={inputClass}
          value={
            result?.calculationMode === 'forward'
              ? result.endDate
              : input.toDate
          }
          onChange={(e) => {
            const both = Boolean(input.fromDate.trim());
            set({
              toDate: e.target.value,
              lastEdited: both ? 'both' : 'to',
            });
          }}
          aria-invalid={Boolean(errors.toDate)}
        />
        <FieldError message={errors.toDate} />
        <p className="mt-1 text-xs text-muted-foreground">
          Edit To alone to calculate backward (find From).
        </p>
      </div>

      <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className="h-4 w-4 accent-primary"
          checked={input.includeEndDate}
          onChange={(e) => set({ includeEndDate: e.target.checked })}
        />
        Include end date
      </label>
      <p className="text-xs text-muted-foreground">
        Unchecked (default): To is excluded from the count. Checked: To is
        included (exclusive days + 1).
      </p>

      <div>
        <label className={labelClass} htmlFor="adc-amount">
          Time between
        </label>
        <div className="flex gap-2">
          <input
            id="adc-amount"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.amount}
            onChange={(e) => {
              const both =
                Boolean(input.fromDate.trim()) &&
                Boolean(input.toDate.trim());
              set({
                amount: e.target.value,
                lastEdited: both ? 'both' : 'amount',
              });
            }}
            aria-invalid={Boolean(errors.amount)}
          />
          <select
            className={`${inputClass} max-w-[8rem]`}
            value={input.unit}
            aria-label="Duration unit"
            onChange={(e) => {
              const both =
                Boolean(input.fromDate.trim()) &&
                Boolean(input.toDate.trim());
              set({
                unit: e.target.value as TimeUnit,
                lastEdited: both ? 'both' : 'amount',
              });
            }}
          >
            {TIME_UNIT_OPTIONS.map((u) => (
              <option key={u.value} value={u.value}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors.amount} />
        <p className="mt-1 text-xs text-muted-foreground">
          Any whole number of days (including 0 and negatives). Weeks = 7 days;
          months/years use calendar arithmetic.
        </p>
      </div>

      <div className="rounded-xl border border-border bg-muted/10 px-3 py-3">
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          onClick={() => set({ workingOpen: !input.workingOpen })}
          aria-expanded={input.workingOpen}
        >
          Working time
          <span className="text-xs font-normal text-muted-foreground">
            {input.workingOpen ? '▴' : '▾'}
          </span>
        </button>
        {input.workingOpen ? (
          <div className="mt-3 space-y-3">
            <div className={sectionClass}>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                Working days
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
                        htmlFor={`adc-holiday-${index}`}
                      >
                        Holiday {index + 1}
                      </label>
                      <input
                        id={`adc-holiday-${index}`}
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
              Exclude additional dates (leave, shutdowns). Duplicates of
              holidays count once. Up to {MAX_EXCLUSIONS} dates.
            </p>
            {errors.customExcludedDates ? (
              <FieldError message={errors.customExcludedDates} />
            ) : null}
            {input.customExcludedDates.map((d, index) => (
              <div
                key={`custom-${index}`}
                className="flex items-end gap-2"
              >
                <div className="min-w-0 flex-1">
                  <label
                    className={labelClass}
                    htmlFor={`adc-custom-${index}`}
                  >
                    Excluded date {index + 1}
                  </label>
                  <input
                    id={`adc-custom-${index}`}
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

      <div>
        <p className={labelClass}>Result</p>
        <div className={outClass} aria-live="polite">
          {result ? (
            <>
              <div className="text-xs font-normal text-muted-foreground">
                {result.resultHeadline}
              </div>
              <div className="mt-1">
                {result.resultLong} ({result.resultDate})
              </div>
            </>
          ) : (
            '—'
          )}
        </div>
        {result ? (
          <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
            <li>
              {result.amount} {result.unit} ·{' '}
              {result.includeEndDate ? 'include end' : 'exclude end'} ·{' '}
              {result.calculationMode}
            </li>
            <li>
              From {result.startDate} → To {result.endDate}
            </li>
            <li>
              Calendar days:{' '}
              {result.totalCalendarDays.toLocaleString('en-US')}
              {result.matchesSelectedDuration === false
                ? ' (does not match selected duration)'
                : ''}
            </li>
            <li>
              Working days:{' '}
              {result.workingDaysCount.toLocaleString('en-US')}
              {result.holidayDays > 0
                ? ` · holidays −${result.holidayDays}`
                : ''}
              {result.customExcludedDays > 0
                ? ` · custom −${result.customExcludedDays}`
                : ''}
            </li>
          </ul>
        ) : null}
      </div>
    </div>
  );
}
