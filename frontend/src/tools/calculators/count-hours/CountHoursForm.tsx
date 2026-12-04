'use client';

import {
  MAX_ENTRIES,
  MIN_ENTRIES,
  TIME_UNIT_OPTIONS,
  resizeTimeValues,
  type CountHoursFieldErrors,
  type CountHoursInput,
  type CountHoursResult,
  type TimeUnit,
} from './types';
import { roundN } from './calculation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'min-h-11 w-full rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm font-medium tabular-nums text-accent';
const cardClass =
  'space-y-4 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5';

interface Props {
  input: CountHoursInput;
  errors: CountHoursFieldErrors;
  result: CountHoursResult | null;
  onChange: (next: CountHoursInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function CountHoursForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<CountHoursInput>) =>
    onChange({ ...input, ...patch });

  const setCount = (raw: string) => {
    const n = Number(raw.trim());
    if (Number.isInteger(n) && n >= MIN_ENTRIES && n <= MAX_ENTRIES) {
      set({
        numberOfEntries: raw,
        timeValues: resizeTimeValues(input.timeValues, n),
      });
      return;
    }
    set({ numberOfEntries: raw });
  };

  const updateEntry = (
    id: string,
    patch: Partial<(typeof input.timeValues)[number]>
  ) => {
    set({
      timeValues: input.timeValues.map((e) =>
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
          Choose the number of time values you want to add together, then get
          the total.
        </p>
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="ch-count">
          Number of time entries
        </label>
        <select
          id="ch-count"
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

      {input.timeValues.map((entry, index) => (
        <div key={entry.id}>
          <label className={labelClass} htmlFor={`ch-val-${entry.id}`}>
            Time {index + 1}
          </label>
          <div className="flex gap-2">
            <input
              id={`ch-val-${entry.id}`}
              type="number"
              step="any"
              min={0}
              className={inputClass}
              value={entry.value}
              placeholder="0"
              onChange={(e) =>
                updateEntry(entry.id, { value: e.target.value })
              }
              aria-invalid={Boolean(errors[`entry-${entry.id}`])}
            />
            <select
              className={`${selectClass} w-[4.75rem]`}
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
        <label className={labelClass} htmlFor="ch-additional">
          Total Time
        </label>
        <div className="flex gap-2">
          <input
            id="ch-additional"
            type="number"
            step="any"
            min={0}
            className={inputClass}
            value={input.additionalTime.value}
            placeholder="0"
            onChange={(e) =>
              set({
                additionalTime: {
                  ...input.additionalTime,
                  value: e.target.value,
                },
              })
            }
            aria-invalid={Boolean(errors.additionalTime)}
          />
          <select
            className={`${selectClass} w-[4.75rem]`}
            value={input.additionalTime.unit}
            aria-label="Total Time unit"
            onChange={(e) =>
              set({
                additionalTime: {
                  ...input.additionalTime,
                  unit: e.target.value as TimeUnit,
                },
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
        <FieldError message={errors.additionalTime} />
        <p className="mt-1 text-xs text-muted-foreground">
          Optional extra duration added to the sum (empty = 0).
        </p>
      </div>

      <div>
        <p className={labelClass}>Result</p>
        <div className={outClass} aria-live="polite">
          {result ? (
            <>
              <div>{result.formattedResult}</div>
              <div className="mt-1 text-xs font-normal text-muted-foreground">
                {result.formattedCompact}
              </div>
              <dl className="mt-2 grid gap-0.5 text-xs font-normal text-muted-foreground sm:grid-cols-3">
                <div>
                  Hours:{' '}
                  <span className="tabular-nums text-accent">
                    {roundN(result.totalHours, 6)}
                  </span>
                </div>
                <div>
                  Minutes:{' '}
                  <span className="tabular-nums text-accent">
                    {roundN(result.totalMinutes, 6)}
                  </span>
                </div>
                <div>
                  Seconds:{' '}
                  <span className="tabular-nums text-accent">
                    {roundN(result.totalSeconds, 6)}
                  </span>
                </div>
              </dl>
            </>
          ) : (
            <span className="font-normal text-muted-foreground">
              Enter time values to see the total.
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
