'use client';

import {
  MAX_ENTRIES,
  MIN_ENTRIES,
  TIME_UNIT_OPTIONS,
  resizeEntries,
  type ThirtyMinFieldErrors,
  type ThirtyMinInput,
  type ThirtyMinResult,
  type TimeUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm font-medium tabular-nums text-accent';
const cardClass =
  'space-y-4 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5';

interface Props {
  input: ThirtyMinInput;
  errors: ThirtyMinFieldErrors;
  result: ThirtyMinResult | null;
  onChange: (next: ThirtyMinInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function ThirtyMinForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<ThirtyMinInput>) =>
    onChange({ ...input, ...patch });

  const setCount = (raw: string) => {
    const n = Number(raw.trim());
    if (
      Number.isInteger(n) &&
      n >= MIN_ENTRIES &&
      n <= MAX_ENTRIES
    ) {
      set({
        numberOfTimes: raw,
        entries: resizeEntries(input.entries, n),
      });
      return;
    }
    set({ numberOfTimes: raw });
  };

  const updateEntry = (
    id: string,
    patch: Partial<(typeof input.entries)[number]>
  ) => {
    set({
      entries: input.entries.map((e) =>
        e.id === id ? { ...e, ...patch } : e
      ),
    });
  };

  return (
    <div className={cardClass}>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="tm-count">
          Number of times to add together
        </label>
        <input
          id="tm-count"
          type="number"
          min={MIN_ENTRIES}
          max={MAX_ENTRIES}
          step={1}
          className={inputClass}
          value={input.numberOfTimes}
          onChange={(e) => setCount(e.target.value)}
          aria-invalid={Boolean(errors.numberOfTimes)}
        />
        <FieldError message={errors.numberOfTimes} />
        <p className="mt-1 text-xs text-muted-foreground">
          Between {MIN_ENTRIES} and {MAX_ENTRIES} entries.
        </p>
      </div>

      {input.entries.map((entry, index) => (
        <div key={entry.id}>
          <label className={labelClass} htmlFor={`tm-val-${entry.id}`}>
            Time {index + 1}
          </label>
          <div className="flex gap-2">
            <input
              id={`tm-val-${entry.id}`}
              type="text"
              inputMode="decimal"
              className={inputClass}
              value={entry.value}
              onChange={(e) =>
                updateEntry(entry.id, { value: e.target.value })
              }
              aria-invalid={Boolean(errors[`entry-${entry.id}`])}
            />
            <select
              className={`${inputClass} max-w-[6.5rem]`}
              value={entry.unit}
              aria-label={`Time ${index + 1} unit`}
              onChange={(e) =>
                updateEntry(entry.id, {
                  unit: e.target.value as TimeUnit,
                })
              }
            >
              {TIME_UNIT_OPTIONS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors[`entry-${entry.id}`]} />
        </div>
      ))}

      <div>
        <p className={labelClass}>Total time</p>
        <div className={outClass} aria-live="polite">
          {result ? result.formattedResult : '—'}
        </div>
        {result ? (
          <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
            {result.entryLabels.map((label, i) => (
              <li key={`e-${i}`}>
                Time {i + 1}: {label}
              </li>
            ))}
            <li>
              Total minutes: {result.totalMinutes.toLocaleString('en-US', {
                maximumFractionDigits: 6,
              })}
            </li>
            <li>
              Total hours: {result.totalHours.toLocaleString('en-US', {
                maximumFractionDigits: 6,
              })}
            </li>
            <li>
              Total seconds:{' '}
              {result.totalSeconds.toLocaleString('en-US')}
            </li>
          </ul>
        ) : null}
      </div>
    </div>
  );
}
