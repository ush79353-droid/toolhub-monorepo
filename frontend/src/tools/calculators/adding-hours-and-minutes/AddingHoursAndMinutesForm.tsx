'use client';

import {
  MAX_ENTRIES,
  MIN_ENTRIES,
  resizeEntries,
  type AddingHoursMinutesFieldErrors,
  type AddingHoursMinutesInput,
  type AddingHoursMinutesResult,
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
  input: AddingHoursMinutesInput;
  errors: AddingHoursMinutesFieldErrors;
  result: AddingHoursMinutesResult | null;
  onChange: (next: AddingHoursMinutesInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function AddingHoursAndMinutesForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<AddingHoursMinutesInput>) =>
    onChange({ ...input, ...patch });

  const setCount = (raw: string) => {
    const n = Number(raw.trim());
    if (Number.isInteger(n) && n >= MIN_ENTRIES && n <= MAX_ENTRIES) {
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
        <label className={labelClass} htmlFor="ahm-count">
          Number of time entries
        </label>
        <select
          id="ahm-count"
          className={inputClass}
          value={input.numberOfTimes}
          onChange={(e) => setCount(e.target.value)}
          aria-invalid={Boolean(errors.numberOfTimes)}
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
        <FieldError message={errors.numberOfTimes} />
        <p className="mt-1 text-xs text-muted-foreground">
          Between {MIN_ENTRIES} and {MAX_ENTRIES} entries (default 2).
        </p>
      </div>

      {input.entries.map((entry, index) => (
        <div key={entry.id} className="space-y-2">
          <p className={labelClass}>Time {index + 1}</p>
          <div className="grid grid-cols-[4.5rem_1fr_1fr] gap-2">
            <div>
              <label
                className="mb-1 block text-[11px] text-muted-foreground"
                htmlFor={`ahm-sign-${entry.id}`}
              >
                Sign
              </label>
              <select
                id={`ahm-sign-${entry.id}`}
                className={inputClass}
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
            </div>
            <div>
              <label
                className="mb-1 block text-[11px] text-muted-foreground"
                htmlFor={`ahm-h-${entry.id}`}
              >
                Hours
              </label>
              <input
                id={`ahm-h-${entry.id}`}
                type="text"
                inputMode="numeric"
                placeholder="0"
                className={inputClass}
                value={entry.hours}
                onChange={(e) =>
                  updateEntry(entry.id, { hours: e.target.value })
                }
                aria-invalid={Boolean(errors[`entry-${entry.id}-hours`])}
              />
              <FieldError message={errors[`entry-${entry.id}-hours`]} />
            </div>
            <div>
              <label
                className="mb-1 block text-[11px] text-muted-foreground"
                htmlFor={`ahm-m-${entry.id}`}
              >
                Minutes
              </label>
              <input
                id={`ahm-m-${entry.id}`}
                type="text"
                inputMode="numeric"
                placeholder="0"
                className={inputClass}
                value={entry.minutes}
                onChange={(e) =>
                  updateEntry(entry.id, { minutes: e.target.value })
                }
                aria-invalid={Boolean(
                  errors[`entry-${entry.id}-minutes`]
                )}
              />
              <FieldError message={errors[`entry-${entry.id}-minutes`]} />
            </div>
          </div>
        </div>
      ))}

      <div>
        <p className={labelClass}>Total time</p>
        <div className={outClass} aria-live="polite">
          {result ? (
            <>
              <div>{result.formattedTotal}</div>
              <div className="mt-0.5 text-xs font-normal text-muted-foreground">
                {result.formattedCompact}
              </div>
            </>
          ) : (
            '—'
          )}
        </div>
        {result ? (
          <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
            {result.entryLabels.map((label, i) => (
              <li key={`e-${i}`}>
                Time {i + 1}: {label}
              </li>
            ))}
            <li>
              Total minutes:{' '}
              {result.totalMinutes.toLocaleString('en-US')}
            </li>
          </ul>
        ) : null}
      </div>
    </div>
  );
}
