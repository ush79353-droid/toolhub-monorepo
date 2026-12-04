'use client';

import {
  AGE_UNIT_OPTIONS,
  localTodayIso,
  type BirthFromDeathFieldErrors,
  type BirthFromDeathInput,
  type BirthFromDeathResult,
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
  input: BirthFromDeathInput;
  errors: BirthFromDeathFieldErrors;
  result: BirthFromDeathResult | null;
  onChange: (next: BirthFromDeathInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function BirthFromDeathDateForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<BirthFromDeathInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className={cardClass}>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="bfd-death">
          Death date
        </label>
        <input
          id="bfd-death"
          type="date"
          className={inputClass}
          value={input.deathDate}
          onChange={(e) => set({ deathDate: e.target.value })}
          aria-invalid={Boolean(errors.deathDate)}
        />
        <FieldError message={errors.deathDate} />
        <button
          type="button"
          className="mt-2 text-sm font-medium text-primary underline-offset-2 hover:underline"
          onClick={() => set({ deathDate: localTodayIso() })}
        >
          Today
        </button>
      </div>

      <div>
        <label className={labelClass} htmlFor="bfd-age">
          Age
        </label>
        <div className="flex gap-2">
          <input
            id="bfd-age"
            type="number"
            min={0}
            step="any"
            inputMode="decimal"
            className={`${inputClass} flex-1`}
            value={input.age}
            onChange={(e) => set({ age: e.target.value })}
            aria-invalid={Boolean(errors.age)}
            placeholder="e.g. 80"
          />
          <select
            id="bfd-unit"
            className={`${inputClass} w-[7.5rem] shrink-0`}
            value={input.ageUnit}
            onChange={(e) =>
              set({
                ageUnit: e.target.value as BirthFromDeathInput['ageUnit'],
              })
            }
            aria-label="Age unit"
          >
            {AGE_UNIT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors.age} />
      </div>

      <div>
        <p className={labelClass}>
          {result?.isEstimated
            ? 'Estimated date of birth'
            : 'Date of birth'}
        </p>
        <div
          className={`${outClass} text-lg font-semibold text-primary`}
          aria-live="polite"
        >
          {result ? result.birthDateLabel : '—'}
        </div>
        {result ? (
          <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
            <li>Death date: {result.deathDateLabel}</li>
            <li>Age at death: {result.ageLabel}</li>
            <li>Calculation: {result.calculationLabel}</li>
            <li>
              Elapsed days: {result.ageInDays.toLocaleString('en-US')}
            </li>
            {result.isEstimated ? (
              <li>
                Completed years/months alone cannot recover an exact historical
                birth date—this result is estimated.
              </li>
            ) : null}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
