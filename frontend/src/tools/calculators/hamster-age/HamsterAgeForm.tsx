'use client';

import type {
  HamsterAgeFieldErrors,
  HamsterAgeInput,
  HamsterAgeResult,
  HamsterAgeUnit,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: HamsterAgeInput;
  errors: HamsterAgeFieldErrors;
  result: HamsterAgeResult | null;
  onChange: (input: HamsterAgeInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function HamsterAgeForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<HamsterAgeInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="ha-age">
            My hamster is
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="ha-age"
                className={inputClass}
                inputMode="decimal"
                value={input.hamsterAge}
                onChange={(e) => set({ hamsterAge: e.target.value })}
                aria-invalid={Boolean(errors.hamsterAge)}
                autoComplete="off"
              />
            </div>
            <select
              className={`${selectClass} w-28 shrink-0`}
              value={input.unit}
              onChange={(e) =>
                set({ unit: e.target.value as HamsterAgeUnit })
              }
              aria-label="Age unit"
            >
              <option value="months">mos</option>
              <option value="years">yrs</option>
              <option value="days">days</option>
            </select>
          </div>
          <FieldError message={errors.hamsterAge} />
        </div>
        <div>
          <p className={labelClass}>In human years it&apos;s</p>
          <div className={readClass}>
            {result ? `${result.humanAgeYears} yrs` : '—'}
          </div>
        </div>
      </div>
      {result ? (
        <div className="rounded-xl border border-border bg-white p-3 text-sm text-muted-foreground sm:p-4">
          <p className="font-medium text-accent">{result.interpretation}</p>
          <p className="mt-2 text-xs">{result.disclaimer}</p>
        </div>
      ) : null}
    </div>
  );
}
