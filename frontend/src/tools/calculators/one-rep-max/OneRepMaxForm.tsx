'use client';

import { OneRepMaxResults } from './OneRepMaxResults';
import type {
  DisplayMode,
  LiftKind,
  OneRepMaxFieldErrors,
  OneRepMaxInput,
  OneRepMaxResult,
  WeightUnit,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'h-11 shrink-0 border-l border-border bg-muted/40 px-2 text-xs text-accent outline-none';
const optionClass =
  'flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent';

const LIFT_OPTIONS: { value: LiftKind; label: string }[] = [
  { value: 'notSpecified', label: 'Not specified' },
  { value: 'squat', label: 'Squat' },
  { value: 'bench', label: 'Bench press' },
  { value: 'deadlift', label: 'Deadlift' },
];

interface Props {
  input: OneRepMaxInput;
  errors: OneRepMaxFieldErrors;
  result: OneRepMaxResult | null;
  onChange: (input: OneRepMaxInput) => void;
}

export function OneRepMaxForm({ input, errors, result, onChange }: Props) {
  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Unspecified lift uses the Epley formula. Squat, bench, and deadlift use
        NSCA exercise-specific coefficients for 1–10 reps. Estimates are for
        programming — not a cue to attempt a true max.
      </p>

      <fieldset>
        <legend className={labelClass}>Lift</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {LIFT_OPTIONS.map((opt) => (
            <label key={opt.value} className={optionClass}>
              <input
                type="radio"
                name="one-rm-lift"
                checked={input.lift === opt.value}
                onChange={() => onChange({ ...input, lift: opt.value })}
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label className={labelClass} htmlFor="one-rm-weight">
          Weight lifted
        </label>
        <div className={shellClass}>
          <input
            id="one-rm-weight"
            className={inputClass}
            inputMode="decimal"
            value={input.weight}
            onChange={(e) => onChange({ ...input, weight: e.target.value })}
            aria-invalid={Boolean(errors.weight)}
            autoComplete="off"
          />
          <select
            className={unitClass}
            value={input.unit}
            aria-label="Weight unit"
            onChange={(e) =>
              onChange({ ...input, unit: e.target.value as WeightUnit })
            }
          >
            <option value="kg">kg</option>
            <option value="lb">lb</option>
          </select>
        </div>
        {errors.weight ? (
          <p className="mt-1 text-xs text-destructive" role="alert">
            {errors.weight}
          </p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="one-rm-reps">
          Repetitions
        </label>
        <div className={shellClass}>
          <input
            id="one-rm-reps"
            className={inputClass}
            inputMode="numeric"
            value={input.reps}
            onChange={(e) => onChange({ ...input, reps: e.target.value })}
            aria-invalid={Boolean(errors.reps)}
            autoComplete="off"
          />
        </div>
        {errors.reps ? (
          <p className="mt-1 text-xs text-destructive" role="alert">
            {errors.reps}
          </p>
        ) : null}
      </div>

      <fieldset>
        <legend className={labelClass}>Display results as</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {(
            [
              { value: 'percentages', label: 'Percentages of 1RM' },
              { value: 'repetitions', label: 'Repetitions' },
            ] as const
          ).map((opt) => (
            <label key={opt.value} className={optionClass}>
              <input
                type="radio"
                name="one-rm-display"
                checked={input.displayMode === opt.value}
                onChange={() =>
                  onChange({
                    ...input,
                    displayMode: opt.value as DisplayMode,
                  })
                }
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {errors.form ? (
        <p className="text-xs text-destructive" role="alert">
          {errors.form}
        </p>
      ) : null}

      <div>
        <h3 className="mb-3 border-b border-border pb-1 text-sm font-semibold text-accent">
          Results
        </h3>
        <OneRepMaxResults result={result} displayMode={input.displayMode} />
      </div>
    </div>
  );
}
