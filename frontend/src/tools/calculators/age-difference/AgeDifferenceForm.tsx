'use client';

import type {
  AgeDifferenceFieldErrors,
  AgeDifferenceInput,
  AgeDifferenceMethod,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';

interface Props {
  input: AgeDifferenceInput;
  errors: AgeDifferenceFieldErrors;
  onChange: (next: AgeDifferenceInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

const METHODS: { value: AgeDifferenceMethod; label: string }[] = [
  { value: 'age', label: 'From age' },
  { value: 'date-of-birth', label: 'From dates of birth' },
  { value: 'birth-year', label: 'From years of birth' },
];

export function AgeDifferenceForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<AgeDifferenceInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Compare two people by entered ages, dates of birth, or birth years.
        Only date-of-birth mode is calendar-exact for months and days.
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <fieldset className={sectionClass}>
        <legend className="text-sm font-semibold text-accent">Method</legend>
        <div className="mt-2 space-y-2">
          {METHODS.map((m) => (
            <label
              key={m.value}
              className="flex items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="age-diff-method"
                className="size-4"
                checked={input.method === m.value}
                onChange={() => set({ method: m.value })}
              />
              {m.label}
            </label>
          ))}
        </div>
      </fieldset>

      {input.method === 'age' ? (
        <>
          <div className={sectionClass}>
            <p className="mb-3 text-sm font-semibold text-accent">Person 1</p>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className={labelClass} htmlFor="ad-p1y">
                  Years
                </label>
                <input
                  id="ad-p1y"
                  className={inputClass}
                  inputMode="numeric"
                  value={input.p1Years}
                  onChange={(e) => set({ p1Years: e.target.value })}
                />
                <FieldError message={errors.p1Years} />
              </div>
              <div>
                <label className={labelClass} htmlFor="ad-p1m">
                  Months
                </label>
                <input
                  id="ad-p1m"
                  className={inputClass}
                  inputMode="numeric"
                  value={input.p1Months}
                  onChange={(e) => set({ p1Months: e.target.value })}
                />
                <FieldError message={errors.p1Months} />
              </div>
              <div>
                <label className={labelClass} htmlFor="ad-p1d">
                  Days
                </label>
                <input
                  id="ad-p1d"
                  className={inputClass}
                  inputMode="numeric"
                  value={input.p1Days}
                  onChange={(e) => set({ p1Days: e.target.value })}
                />
                <FieldError message={errors.p1Days} />
              </div>
            </div>
          </div>
          <div className={sectionClass}>
            <p className="mb-3 text-sm font-semibold text-accent">Person 2</p>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className={labelClass} htmlFor="ad-p2y">
                  Years
                </label>
                <input
                  id="ad-p2y"
                  className={inputClass}
                  inputMode="numeric"
                  value={input.p2Years}
                  onChange={(e) => set({ p2Years: e.target.value })}
                />
                <FieldError message={errors.p2Years} />
              </div>
              <div>
                <label className={labelClass} htmlFor="ad-p2m">
                  Months
                </label>
                <input
                  id="ad-p2m"
                  className={inputClass}
                  inputMode="numeric"
                  value={input.p2Months}
                  onChange={(e) => set({ p2Months: e.target.value })}
                />
                <FieldError message={errors.p2Months} />
              </div>
              <div>
                <label className={labelClass} htmlFor="ad-p2d">
                  Days
                </label>
                <input
                  id="ad-p2d"
                  className={inputClass}
                  inputMode="numeric"
                  value={input.p2Days}
                  onChange={(e) => set({ p2Days: e.target.value })}
                />
                <FieldError message={errors.p2Days} />
              </div>
            </div>
          </div>
        </>
      ) : null}

      {input.method === 'date-of-birth' ? (
        <>
          <div>
            <label className={labelClass} htmlFor="ad-p1dob">
              Person 1 date of birth
            </label>
            <input
              id="ad-p1dob"
              type="date"
              className={inputClass}
              value={input.p1BirthDate}
              onChange={(e) => set({ p1BirthDate: e.target.value })}
            />
            <FieldError message={errors.p1BirthDate} />
          </div>
          <div>
            <label className={labelClass} htmlFor="ad-p2dob">
              Person 2 date of birth
            </label>
            <input
              id="ad-p2dob"
              type="date"
              className={inputClass}
              value={input.p2BirthDate}
              onChange={(e) => set({ p2BirthDate: e.target.value })}
            />
            <FieldError message={errors.p2BirthDate} />
          </div>
        </>
      ) : null}

      {input.method === 'birth-year' ? (
        <>
          <div>
            <label className={labelClass} htmlFor="ad-p1by">
              Person 1 birth year
            </label>
            <input
              id="ad-p1by"
              className={inputClass}
              inputMode="numeric"
              value={input.p1BirthYear}
              onChange={(e) => set({ p1BirthYear: e.target.value })}
            />
            <FieldError message={errors.p1BirthYear} />
          </div>
          <div>
            <label className={labelClass} htmlFor="ad-p2by">
              Person 2 birth year
            </label>
            <input
              id="ad-p2by"
              className={inputClass}
              inputMode="numeric"
              value={input.p2BirthYear}
              onChange={(e) => set({ p2BirthYear: e.target.value })}
            />
            <FieldError message={errors.p2BirthYear} />
          </div>
        </>
      ) : null}
    </div>
  );
}
