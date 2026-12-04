'use client';

import {
  AGE_UNIT_OPTIONS,
  localTodayIso,
  type DateOfBirthFieldErrors,
  type DateOfBirthInput,
  type DateOfBirthResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'min-h-11 w-full rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm font-medium tabular-nums text-accent';

interface Props {
  input: DateOfBirthInput;
  errors: DateOfBirthFieldErrors;
  result: DateOfBirthResult | null;
  onChange: (next: DateOfBirthInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function DateOfBirthForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<DateOfBirthInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="dob-on">
          On
        </label>
        <input
          id="dob-on"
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

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className="size-4 rounded border-border"
          checked={input.countHoursAndMinutes}
          onChange={(e) => set({ countHoursAndMinutes: e.target.checked })}
        />
        Count hours and minutes
      </label>

      <div>
        <label className={labelClass} htmlFor="dob-age">
          Age
        </label>
        <div className="flex gap-2">
          <input
            id="dob-age"
            type="number"
            min={0}
            step="any"
            inputMode="decimal"
            className={`${inputClass} flex-1`}
            value={input.age}
            onChange={(e) => set({ age: e.target.value })}
            aria-invalid={Boolean(errors.age)}
            placeholder="e.g. 25"
          />
          <select
            id="dob-unit"
            className={`${inputClass} w-[5.5rem] shrink-0`}
            value={input.ageUnit}
            onChange={(e) =>
              set({
                ageUnit: e.target.value as DateOfBirthInput['ageUnit'],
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
        <label className={labelClass} htmlFor="dob-birth">
          Date of birth
        </label>
        <input
          id="dob-birth"
          type="date"
          className={inputClass}
          value={input.dateOfBirth}
          onChange={(e) => set({ dateOfBirth: e.target.value })}
          aria-invalid={Boolean(errors.dateOfBirth)}
        />
        <FieldError message={errors.dateOfBirth} />
        <p className="mt-1.5 text-xs text-muted-foreground">
          Enter a date of birth to calculate age, or leave blank and enter Age
          to estimate a birth date. A filled date of birth takes priority.
        </p>
      </div>

      <div>
        <p className={labelClass}>
          {result?.mode === 'birth-date-estimate'
            ? result.isEstimated
              ? 'Estimated date of birth'
              : 'Date of birth'
            : 'Your age'}
        </p>
        <div
          className={`${outClass} text-xl font-semibold text-primary`}
          aria-live="polite"
        >
          {result
            ? result.mode === 'birth-date-estimate'
              ? (result.estimatedDateOfBirthLabel ?? '—')
              : result.formattedAge
            : '—'}
        </div>
        {result ? (
          <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
            <li>On: {result.referenceDateLabel}</li>
            {result.mode === 'age' && result.dateOfBirthLabel ? (
              <li>Date of birth: {result.dateOfBirthLabel}</li>
            ) : null}
            {result.mode === 'birth-date-estimate' ? (
              <>
                <li>Age supplied: {result.ageLabel}</li>
                <li>Age implied: {result.formattedAge}</li>
                {result.isEstimated ? (
                  <li>
                    Estimate—age in years or months alone cannot fix an exact
                    birthday.
                  </li>
                ) : null}
              </>
            ) : null}
            <li>
              Total days: {result.totalDays.toLocaleString('en-US')}
            </li>
            <li>
              Total weeks: {result.totalWeeks.toLocaleString('en-US')}
              {result.weekRemainderDays
                ? ` (+ ${result.weekRemainderDays} day${result.weekRemainderDays === 1 ? '' : 's'})`
                : ''}
            </li>
            {result.countHoursAndMinutes ? (
              <>
                <li>
                  Total hours:{' '}
                  {result.totalHours?.toLocaleString('en-US') ?? '—'}
                </li>
                <li>
                  Total minutes:{' '}
                  {result.totalMinutes?.toLocaleString('en-US') ?? '—'}
                </li>
              </>
            ) : null}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
