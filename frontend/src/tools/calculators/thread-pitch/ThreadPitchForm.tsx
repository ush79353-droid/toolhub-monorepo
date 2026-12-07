'use client';

import {
  LENGTH_UNITS,
  PITCH_UNITS,
  type LengthUnit,
  type PitchUnit,
  type ThreadPitchField,
  type ThreadPitchFieldErrors,
  type ThreadPitchInput,
  type ThreadPitchResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'h-11 shrink-0 border-l border-border bg-transparent px-2 text-xs text-muted-foreground outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';

interface Props {
  input: ThreadPitchInput;
  errors: ThreadPitchFieldErrors;
  result: ThreadPitchResult | null;
  onChange: (input: ThreadPitchInput, edited: ThreadPitchField) => void;
}

export function ThreadPitchForm({ input, errors, result, onChange }: Props) {
  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Linked fields: P = L / n, TPI = n / L (inches), P = 1 / TPI. Enter any
        two values to solve the rest.
      </p>

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="tp-L">
            Thread length (L)
          </label>
          <div className={shellClass}>
            <input
              id="tp-L"
              className={inputClass}
              inputMode="decimal"
              value={input.length}
              onChange={(e) =>
                onChange(
                  { ...input, length: e.target.value },
                  'length',
                )
              }
              autoComplete="off"
            />
            <select
              className={unitClass}
              value={input.lengthUnit}
              onChange={(e) =>
                onChange(
                  {
                    ...input,
                    lengthUnit: e.target.value as LengthUnit,
                  },
                  input.lastEdited,
                )
              }
              aria-label="Length unit"
            >
              {LENGTH_UNITS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          {errors.length ? (
            <p className="mt-1 text-xs text-rose-600">{errors.length}</p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="tp-n">
            Total number of threads (n)
          </label>
          <div className={shellClass}>
            <input
              id="tp-n"
              className={inputClass}
              inputMode="decimal"
              value={input.threads}
              onChange={(e) =>
                onChange(
                  { ...input, threads: e.target.value },
                  'threads',
                )
              }
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              threads
            </span>
          </div>
          {errors.threads ? (
            <p className="mt-1 text-xs text-rose-600">{errors.threads}</p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="tp-tpi">
            Threads per inch (TPI)
          </label>
          <div className={shellClass}>
            <input
              id="tp-tpi"
              className={inputClass}
              inputMode="decimal"
              value={input.tpi}
              onChange={(e) =>
                onChange({ ...input, tpi: e.target.value }, 'tpi')
              }
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              /in
            </span>
          </div>
          {errors.tpi ? (
            <p className="mt-1 text-xs text-rose-600">{errors.tpi}</p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="tp-P">
            Thread pitch (P)
          </label>
          <div className={shellClass}>
            <input
              id="tp-P"
              className={inputClass}
              inputMode="decimal"
              value={input.pitch}
              onChange={(e) =>
                onChange({ ...input, pitch: e.target.value }, 'pitch')
              }
              autoComplete="off"
            />
            <select
              className={unitClass}
              value={input.pitchUnit}
              onChange={(e) =>
                onChange(
                  {
                    ...input,
                    pitchUnit: e.target.value as PitchUnit,
                  },
                  input.lastEdited,
                )
              }
              aria-label="Pitch unit"
            >
              {PITCH_UNITS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          {errors.pitch ? (
            <p className="mt-1 text-xs text-rose-600">{errors.pitch}</p>
          ) : null}
        </div>
      </div>

      {result ? (
        <p className="text-xs text-muted-foreground">{result.interpretation}</p>
      ) : null}
      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
