'use client';

import type {
  DogMetacamFieldErrors,
  DogMetacamInput,
  DogMetacamResult,
  MetacamForm,
  MetacamSolutionStrength,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';
const radioRowClass = 'flex flex-wrap gap-3 text-sm text-accent';

interface Props {
  input: DogMetacamInput;
  errors: DogMetacamFieldErrors;
  result: DogMetacamResult | null;
  onChange: (input: DogMetacamInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function DogMetacamForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<DogMetacamInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p
        className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs leading-relaxed text-amber-950"
        role="note"
      >
        Educational Metacam (meloxicam) estimate only — veterinarian direction
        required. Not a prescription.
      </p>

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="dog-metacam-weight">
            Dog&apos;s weight
          </label>
          <div className={shellClass}>
            <input
              id="dog-metacam-weight"
              className={inputClass}
              inputMode="decimal"
              value={input.weightKg}
              onChange={(e) => set({ weightKg: e.target.value })}
              aria-invalid={Boolean(errors.weightKg)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              kg
            </span>
          </div>
          <FieldError message={errors.weightKg} />
        </div>

        <fieldset>
          <legend className={labelClass}>Metacam form</legend>
          <div className={radioRowClass}>
            {(
              [
                ['solution', 'Solution'],
                ['tablets', 'Tablets'],
              ] as const
            ).map(([value, label]) => (
              <label key={value} className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="dog-metacam-form"
                  checked={input.form === value}
                  onChange={() => set({ form: value as MetacamForm })}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        {input.form === 'solution' ? (
          <fieldset>
            <legend className={labelClass}>Solution strength</legend>
            <div className={radioRowClass}>
              {(
                [
                  [0.5, '0.5 mg/mL'],
                  [1.5, '1.5 mg/mL'],
                ] as const
              ).map(([value, label]) => (
                <label key={value} className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="dog-metacam-strength"
                    checked={input.solutionStrength === value}
                    onChange={() =>
                      set({
                        solutionStrength: value as MetacamSolutionStrength,
                      })
                    }
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}

        {!result ? (
          <p className="text-sm text-muted-foreground">
            Enter weight to get results…
          </p>
        ) : result.kind === 'solution' ? (
          <>
            <div>
              <p className={labelClass}>Day 1 dose</p>
              <div className={readClass}>
                {result.firstDayMg.toFixed(2)} mg ({result.firstDayMl.toFixed(2)}{' '}
                mL)
              </div>
            </div>
            <div>
              <p className={labelClass}>Maintenance dose</p>
              <div className={readClass}>
                {result.maintenanceMg.toFixed(2)} mg (
                {result.maintenanceMl.toFixed(2)} mL)
              </div>
            </div>
          </>
        ) : (
          <>
            <div>
              <p className={labelClass}>Day 1 tablets</p>
              <div className={readClass}>
                {result.use1mgBand
                  ? `${result.firstDayTablets1mg} × 1 mg`
                  : `${result.firstDayTablets25mg} × 2.5 mg`}
              </div>
            </div>
            <div>
              <p className={labelClass}>Maintenance tablets</p>
              <div className={readClass}>
                {result.use1mgBand
                  ? `${result.maintainTablets1mg} × 1 mg`
                  : `${result.maintainTablets25mg} × 2.5 mg`}
              </div>
            </div>
            <div>
              <p className={labelClass}>Dose mass (day 1 / maintain)</p>
              <div className={readClass}>
                {result.firstDayMg.toFixed(2)} mg /{' '}
                {result.maintenanceMg.toFixed(2)} mg
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
