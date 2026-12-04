'use client';

import {
  AGE_UNIT_OPTIONS,
  localTodayIso,
  type BirthYearFieldErrors,
  type BirthYearInput,
  type BirthYearResult,
  type BirthdateRelation,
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
  input: BirthYearInput;
  errors: BirthYearFieldErrors;
  result: BirthYearResult | null;
  onChange: (next: BirthYearInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function BirthYearForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<BirthYearInput>) =>
    onChange({ ...input, ...patch });

  const showRelation = input.ageUnit !== 'days';

  return (
    <div className={cardClass}>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="by-on">
          On…
        </label>
        <input
          id="by-on"
          type="date"
          className={inputClass}
          value={input.referenceDate}
          onChange={(e) => set({ referenceDate: e.target.value })}
          aria-invalid={Boolean(errors.referenceDate)}
        />
        <FieldError message={errors.referenceDate} />
        <button
          type="button"
          className="mt-2 text-sm font-medium text-primary underline-offset-2 hover:underline"
          onClick={() => set({ referenceDate: localTodayIso() })}
        >
          Today
        </button>
      </div>

      <div>
        <label className={labelClass} htmlFor="by-age">
          their age is…
        </label>
        <div className="flex gap-2">
          <input
            id="by-age"
            type="number"
            min={0}
            step="any"
            inputMode="decimal"
            className={`${inputClass} flex-1`}
            value={input.age}
            onChange={(e) => set({ age: e.target.value })}
            aria-invalid={Boolean(errors.age)}
            placeholder="e.g. 52"
          />
          <select
            id="by-unit"
            className={`${inputClass} w-[7.5rem] shrink-0`}
            value={input.ageUnit}
            onChange={(e) =>
              set({
                ageUnit: e.target.value as BirthYearInput['ageUnit'],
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

      {showRelation ? (
        <fieldset>
          <legend className={labelClass}>The chosen date is…</legend>
          <div
            className="space-y-2"
            role="radiogroup"
            aria-label="Birthday relation to the chosen date"
          >
            {(
              [
                {
                  value: 'before-birthday' as BirthdateRelation,
                  label: 'before their birthday',
                },
                {
                  value: 'on-or-after-birthday' as BirthdateRelation,
                  label: 'on or after their birthday',
                },
              ] as const
            ).map((opt) => (
              <label
                key={opt.value}
                className="flex cursor-pointer items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="by-relation"
                  className="h-4 w-4 border-border text-primary focus:ring-ring"
                  checked={input.birthdayRelation === opt.value}
                  onChange={() => set({ birthdayRelation: opt.value })}
                />
                {opt.label}
              </label>
            ))}
          </div>
        </fieldset>
      ) : (
        <p className="text-xs text-muted-foreground">
          Days mode subtracts elapsed calendar days from the reference date;
          birthday radios do not apply.
        </p>
      )}

      <div>
        <p className={labelClass}>Birth year</p>
        <div
          className={`${outClass} text-2xl font-semibold text-primary`}
          aria-live="polite"
        >
          {result ? result.birthYear : '—'}
        </div>
        {result ? (
          <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
            <li>On: {result.referenceDateLabel}</li>
            <li>Age: {result.ageLabel}</li>
            {showRelation ? (
              <li>Chosen date is: {result.relationLabel}</li>
            ) : null}
            <li>Method: {result.methodLabel}</li>
            {result.estimatedBirthDateIso ? (
              <li>
                Estimated birth date:{' '}
                {result.estimatedBirthDateIso} (year extracted)
              </li>
            ) : null}
            {result.isApproximate ? (
              <li>
                Approximate—age and a reference date alone cannot recover an
                exact birth date.
              </li>
            ) : null}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
