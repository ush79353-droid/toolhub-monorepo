'use client';

import {
  MAX_ENTRIES,
  MIN_ENTRIES,
  resizeEntries,
  type TimeAdderFieldErrors,
  type TimeAdderInput,
  type TimeAdderResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const unitHintClass =
  'mt-1 text-center text-[11px] font-medium uppercase tracking-wide text-muted-foreground';
const outClass =
  'min-h-11 w-full rounded-lg border border-border bg-muted/30 px-3 py-2.5 text-sm font-medium tabular-nums text-accent';
const cardClass =
  'space-y-4 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5';

interface Props {
  input: TimeAdderInput;
  errors: TimeAdderFieldErrors;
  result: TimeAdderResult | null;
  onChange: (next: TimeAdderInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function TimeAdderForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<TimeAdderInput>) =>
    onChange({ ...input, ...patch });

  const setCount = (raw: string) => {
    const n = Number(raw.trim());
    if (Number.isInteger(n) && n >= MIN_ENTRIES && n <= MAX_ENTRIES) {
      set({
        numberOfEntries: raw,
        entries: resizeEntries(input.entries, n),
      });
      return;
    }
    set({ numberOfEntries: raw });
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
      <div>
        <h3 className="text-[15px] font-semibold text-accent">
          Add up to 20 time values
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">
          Choose the number of time values you want to add together, enter the
          hours, minutes, and seconds, and get the total.
        </p>
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="ta-count">
          Number of time entries
        </label>
        <select
          id="ta-count"
          className={inputClass}
          value={input.numberOfEntries}
          onChange={(e) => setCount(e.target.value)}
          aria-invalid={Boolean(errors.numberOfEntries)}
        >
          {Array.from({ length: MAX_ENTRIES - MIN_ENTRIES + 1 }, (_, i) => {
            const n = MIN_ENTRIES + i;
            return (
              <option key={n} value={String(n)}>
                {n}
              </option>
            );
          })}
        </select>
        <FieldError message={errors.numberOfEntries} />
      </div>

      {input.entries.map((entry, index) => (
        <div key={entry.id}>
          <p className={labelClass}>Time {index + 1}</p>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="sr-only" htmlFor={`ta-h-${entry.id}`}>
                Time {index + 1} hours
              </label>
              <input
                id={`ta-h-${entry.id}`}
                type="text"
                inputMode="numeric"
                className={inputClass}
                value={entry.hours}
                placeholder="0"
                onChange={(e) =>
                  updateEntry(entry.id, { hours: e.target.value })
                }
                aria-invalid={Boolean(errors[`entry-${entry.id}`])}
              />
              <p className={unitHintClass}>hrs</p>
            </div>
            <div>
              <label className="sr-only" htmlFor={`ta-m-${entry.id}`}>
                Time {index + 1} minutes
              </label>
              <input
                id={`ta-m-${entry.id}`}
                type="text"
                inputMode="numeric"
                className={inputClass}
                value={entry.minutes}
                placeholder="0"
                onChange={(e) =>
                  updateEntry(entry.id, { minutes: e.target.value })
                }
                aria-invalid={Boolean(errors[`entry-${entry.id}`])}
              />
              <p className={unitHintClass}>min</p>
            </div>
            <div>
              <label className="sr-only" htmlFor={`ta-s-${entry.id}`}>
                Time {index + 1} seconds
              </label>
              <input
                id={`ta-s-${entry.id}`}
                type="text"
                inputMode="numeric"
                className={inputClass}
                value={entry.seconds}
                placeholder="0"
                onChange={(e) =>
                  updateEntry(entry.id, { seconds: e.target.value })
                }
                aria-invalid={Boolean(errors[`entry-${entry.id}`])}
              />
              <p className={unitHintClass}>sec</p>
            </div>
          </div>
          <FieldError message={errors[`entry-${entry.id}`]} />
        </div>
      ))}

      <div>
        <p className={labelClass} id="ta-total-label">
          Total time
        </p>
        <div
          className={outClass}
          role="status"
          aria-labelledby="ta-total-label"
          aria-live="polite"
        >
          {result ? result.formattedResult : '0 hrs | 0 min | 0 sec'}
        </div>
      </div>
    </div>
  );
}
