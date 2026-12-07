'use client';

import { CAT_CONDITIONS } from './conditions';
import type {
  CatCalorieFieldErrors,
  CatCalorieInput,
  CatCalorieResult,
  CatConditionId,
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
  input: CatCalorieInput;
  errors: CatCalorieFieldErrors;
  result: CatCalorieResult | null;
  onChange: (input: CatCalorieInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function CatCalorieForm({ input, errors, result, onChange }: Props) {
  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Daily kcal estimate from resting energy × a life-stage coefficient.
        Educational only — confirm with a veterinarian.
      </p>

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="cat-cal-weight">
            Weight
          </label>
          <div className={shellClass}>
            <input
              id="cat-cal-weight"
              className={inputClass}
              inputMode="decimal"
              value={input.weightKg}
              onChange={(e) =>
                onChange({ ...input, weightKg: e.target.value })
              }
              aria-invalid={Boolean(errors.weightKg)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              kg
            </span>
          </div>
          <FieldError message={errors.weightKg} />
        </div>

        <div>
          <label className={labelClass} htmlFor="cat-cal-condition">
            Condition
          </label>
          <select
            id="cat-cal-condition"
            className={selectClass}
            value={input.conditionId}
            onChange={(e) =>
              onChange({
                ...input,
                conditionId: e.target.value as CatConditionId,
              })
            }
          >
            {CAT_CONDITIONS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <p className={labelClass}>Resting energy</p>
          <div className={readClass}>
            {result ? `${result.restingEnergyKcal.toFixed(2)} kcal` : '—'}
          </div>
        </div>

        <div>
          <p className={labelClass}>Maintenance energy</p>
          <div className={readClass}>
            {result
              ? `${result.maintenanceEnergyKcal.toFixed(2)} kcal`
              : '—'}
          </div>
        </div>

        <details
          className="rounded-lg border border-border bg-white px-3 py-2"
          open={input.showCoefficients}
          onToggle={(e) =>
            onChange({
              ...input,
              showCoefficients: (e.target as HTMLDetailsElement).open,
            })
          }
        >
          <summary className="cursor-pointer text-[13px] font-medium text-accent">
            Maintenance coefficient
            {result ? ` (${result.coefficient})` : ''}
          </summary>
          <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
            {CAT_CONDITIONS.map((c) => (
              <li key={c.id}>
                {c.label}: ×{c.coefficient}
              </li>
            ))}
          </ul>
        </details>
      </div>

      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
