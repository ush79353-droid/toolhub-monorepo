'use client';

import {
  MAX_ENTRIES,
  RESULT_UNIT_OPTIONS,
  TIME_UNIT_OPTIONS,
  type AddMinutesFieldErrors,
  type AddMinutesInput,
  type AddMinutesResult,
  type TimeUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'min-h-11 w-full rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm font-medium tabular-nums text-accent';
const cardClass =
  'space-y-4 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5';

interface Props {
  input: AddMinutesInput;
  errors: AddMinutesFieldErrors;
  result: AddMinutesResult | null;
  onChange: (next: AddMinutesInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function AddMinutesForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<AddMinutesInput>) =>
    onChange({ ...input, ...patch });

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

  const removeEntry = (id: string) => {
    if (input.entries.length <= 2) return;
    set({ entries: input.entries.filter((e) => e.id !== id) });
  };

  return (
    <div className={cardClass}>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <p className="text-xs text-muted-foreground">
        Enter up to {MAX_ENTRIES} values (new rows appear as you fill the
        last one). Default unit is minutes.
      </p>

      {input.entries.map((entry, index) => (
        <div key={entry.id}>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label
              className={labelClass + ' mb-0'}
              htmlFor={`am-val-${entry.id}`}
            >
              Time {index + 1}
            </label>
            {input.entries.length > 2 ? (
              <button
                type="button"
                className="text-xs text-muted-foreground hover:text-accent"
                onClick={() => removeEntry(entry.id)}
                aria-label={`Remove Time ${index + 1}`}
              >
                Remove
              </button>
            ) : null}
          </div>
          <div className="flex gap-2">
            <select
              className={`${inputClass} max-w-[4.5rem]`}
              value={entry.sign === -1 ? '-' : '+'}
              aria-label={`Time ${index + 1} sign`}
              onChange={(e) =>
                updateEntry(entry.id, {
                  sign: e.target.value === '-' ? -1 : 1,
                })
              }
            >
              <option value="+">+</option>
              <option value="-">−</option>
            </select>
            <input
              id={`am-val-${entry.id}`}
              type="text"
              inputMode="decimal"
              className={inputClass}
              value={entry.value}
              placeholder="0"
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
        <label className={labelClass} htmlFor="am-result-unit">
          Result&apos;s units
        </label>
        <select
          id="am-result-unit"
          className={inputClass}
          value={input.resultUnit}
          onChange={(e) =>
            set({ resultUnit: e.target.value as TimeUnit })
          }
        >
          {RESULT_UNIT_OPTIONS.map((u) => (
            <option key={u.value} value={u.value}>
              {u.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <p className={labelClass}>Result</p>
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
            <li>Base seconds: {result.totalSeconds.toLocaleString('en-US')}</li>
          </ul>
        ) : null}
      </div>
    </div>
  );
}
