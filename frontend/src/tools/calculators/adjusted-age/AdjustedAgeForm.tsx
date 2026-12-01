'use client';

import { InfoTooltip } from '../auto-loan/InfoTooltip';
import type {
  AdjustedAgeFieldErrors,
  AdjustedAgeInput,
  AdjustedAgeResult,
  Method,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const inputClass =
  'h-11 w-full min-w-0 rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const unitClass =
  'shrink-0 border-l border-border px-3 text-sm font-medium text-muted-foreground';
const resultBox =
  'flex h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 text-sm tabular-nums text-accent';

interface FormProps {
  input: AdjustedAgeInput;
  errors: AdjustedAgeFieldErrors;
  result: AdjustedAgeResult | null;
  onChange: (input: AdjustedAgeInput) => void;
}

function parseOptionalInt(raw: string): number | null {
  const t = raw.trim();
  if (t === '') return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

export function AdjustedAgeForm({
  input,
  errors,
  result,
  onChange,
}: FormProps) {
  const set = (patch: Partial<AdjustedAgeInput>) =>
    onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Educational corrected age for preterm babies. Dates stay on this device
        only.
      </p>

      <section className={sectionClass} aria-label="Inputs">
        <div>
          <label className={labelClass} htmlFor="adj-current">
            Current date
          </label>
          <input
            id="adj-current"
            type="date"
            className={inputClass}
            value={input.currentDate}
            onChange={(e) => set({ currentDate: e.target.value })}
          />
          {errors.currentDate ? (
            <p className="mt-1 text-xs text-destructive">{errors.currentDate}</p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="adj-birth">
            Birth date
          </label>
          <input
            id="adj-birth"
            type="date"
            className={inputClass}
            value={input.birthDate}
            onChange={(e) => set({ birthDate: e.target.value })}
          />
          {errors.birthDate ? (
            <p className="mt-1 text-xs text-destructive">{errors.birthDate}</p>
          ) : null}
        </div>

        <fieldset>
          <legend className={labelClass}>
            Method
            <InfoTooltip text="Gestational age at birth (weeks + days) or the estimated due date." />
          </legend>
          <div className="flex flex-wrap gap-4" role="radiogroup" aria-label="Method">
            {(
              [
                ['gestational', 'Gestational age'],
                ['dueDate', 'Due date'],
              ] as const
            ).map(([value, label]) => (
              <label
                key={value}
                className="flex cursor-pointer items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="adj-method"
                  className="h-4 w-4 accent-primary"
                  checked={input.method === value}
                  onChange={() => set({ method: value as Method })}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        {input.method === 'gestational' ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="adj-ga-w">
                Gestational age
              </label>
              <div
                className={`relative flex h-11 items-center rounded-lg border bg-white focus-within:ring-2 focus-within:ring-ring ${
                  errors.gestationalWeeks ? 'border-rose-400' : 'border-border'
                }`}
              >
                <input
                  id="adj-ga-w"
                  className="h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none"
                  inputMode="numeric"
                  value={input.gestationalWeeks ?? ''}
                  onChange={(e) =>
                    set({ gestationalWeeks: parseOptionalInt(e.target.value) })
                  }
                />
                <span className={unitClass}>weeks</span>
              </div>
              {errors.gestationalWeeks ? (
                <p className="mt-1 text-xs text-destructive">
                  {errors.gestationalWeeks}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="adj-ga-d">
                Gestational age
              </label>
              <div
                className={`relative flex h-11 items-center rounded-lg border bg-white focus-within:ring-2 focus-within:ring-ring ${
                  errors.gestationalDays ? 'border-rose-400' : 'border-border'
                }`}
              >
                <input
                  id="adj-ga-d"
                  className="h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none"
                  inputMode="numeric"
                  value={input.gestationalDays ?? ''}
                  onChange={(e) =>
                    set({ gestationalDays: parseOptionalInt(e.target.value) })
                  }
                />
                <span className={unitClass}>days</span>
              </div>
              {errors.gestationalDays ? (
                <p className="mt-1 text-xs text-destructive">
                  {errors.gestationalDays}
                </p>
              ) : null}
            </div>
          </div>
        ) : (
          <div>
            <label className={labelClass} htmlFor="adj-due">
              Due date
            </label>
            <input
              id="adj-due"
              type="date"
              className={inputClass}
              value={input.dueDate}
              onChange={(e) => set({ dueDate: e.target.value })}
            />
            {errors.dueDate ? (
              <p className="mt-1 text-xs text-destructive">{errors.dueDate}</p>
            ) : null}
          </div>
        )}
      </section>

      <section className={sectionClass} aria-label="Results">
        <h3 className="text-sm font-semibold text-accent">Results</h3>
        {result ? (
          <div className="space-y-3">
            <div>
              <p className={labelClass}>Chronological age</p>
              <div className="grid grid-cols-2 gap-2">
                <div className={resultBox}>
                  {result.chronologicalMonths}
                  <span className="ml-2 text-muted-foreground">mos</span>
                </div>
                <div className={resultBox}>
                  {result.chronologicalDaysRemainder}
                  <span className="ml-2 text-muted-foreground">days</span>
                </div>
              </div>
            </div>
            <div>
              <p className={labelClass}>Adjusted age</p>
              <div className={resultBox}>{result.formattedAdjusted}</div>
            </div>
            <div>
              <p className={labelClass}>Adjusted 18 months date</p>
              <div className={resultBox}>{result.formatted18}</div>
            </div>
            <div>
              <p className={labelClass}>Adjusted 22 months date</p>
              <div className={resultBox}>{result.formatted22}</div>
            </div>
            <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
          </div>
        ) : (
          <div className="space-y-3">
            <div>
              <p className={labelClass}>Chronological age</p>
              <div className="grid grid-cols-2 gap-2">
                <div className={resultBox}>
                  <span className="text-muted-foreground">mos</span>
                </div>
                <div className={resultBox}>
                  <span className="text-muted-foreground">days</span>
                </div>
              </div>
            </div>
            <div>
              <p className={labelClass}>Adjusted 18 months date</p>
              <div className={resultBox}>
                <span className="text-muted-foreground">MM/DD/YYYY</span>
              </div>
            </div>
            <div>
              <p className={labelClass}>Adjusted 22 months date</p>
              <div className={resultBox}>
                <span className="text-muted-foreground">MM/DD/YYYY</span>
              </div>
            </div>
          </div>
        )}
      </section>
    </form>
  );
}
