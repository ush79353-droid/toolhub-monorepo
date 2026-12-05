'use client';

import { defaultsForRecipe } from './calculation';
import { RECIPE_OPTIONS, type DryUnit, type LiquidUnit, type RecipeId } from './recipes';
import {
  DRY_UNIT_OPTIONS,
  GUIDANCE_NOTE,
  LIQUID_UNIT_OPTIONS,
  type EditedField,
  type SaltDoughFieldErrors,
  type SaltDoughInput,
  type SaltDoughResult,
} from './types';
import { convertDryDisplay, convertLiquidDisplay } from './validation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'rounded-lg border border-border bg-muted/30 px-3 py-2.5 text-sm text-accent';
const calloutClass =
  'rounded-lg border border-sky-200 bg-sky-50 px-3 py-2.5 text-xs leading-relaxed text-sky-950';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

interface Props {
  input: SaltDoughInput;
  errors: SaltDoughFieldErrors;
  result: SaltDoughResult | null;
  onChange: (next: SaltDoughInput) => void;
}

export function SaltDoughForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<SaltDoughInput>) =>
    onChange({ ...input, ...patch });

  const setAmount = (field: EditedField, value: string) => {
    set({ [field]: value, lastEdited: field } as Partial<SaltDoughInput>);
  };

  const onRecipe = (recipeId: RecipeId) => {
    const d = defaultsForRecipe(recipeId);
    onChange({
      ...input,
      recipeId,
      ...d,
      lastEdited: 'flour',
    });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="sd-recipe">
          Recipe for…
        </label>
        <select
          id="sd-recipe"
          className={inputClass}
          value={input.recipeId}
          onChange={(e) => onRecipe(e.target.value as RecipeId)}
        >
          {RECIPE_OPTIONS.map((r) => (
            <option key={r.id} value={r.id}>
              {r.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="sd-flour">
          Flour
        </label>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_6.5rem]">
          <input
            id="sd-flour"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.flour}
            onChange={(e) => setAmount('flour', e.target.value)}
            aria-invalid={Boolean(errors.flour)}
          />
          <select
            className={inputClass}
            value={input.flourUnit}
            aria-label="Flour unit"
            onChange={(e) => {
              const next = e.target.value as DryUnit;
              set({
                flour: convertDryDisplay(
                  input.flour,
                  input.flourUnit,
                  next,
                  'flour'
                ),
                flourUnit: next,
                lastEdited: 'flour',
              });
            }}
          >
            {DRY_UNIT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors.flour ?? errors.flourUnit} />
      </div>

      <div>
        <label className={labelClass} htmlFor="sd-salt">
          Salt
        </label>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_6.5rem]">
          <input
            id="sd-salt"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.salt}
            onChange={(e) => setAmount('salt', e.target.value)}
            aria-invalid={Boolean(errors.salt)}
          />
          <select
            className={inputClass}
            value={input.saltUnit}
            aria-label="Salt unit"
            onChange={(e) => {
              const next = e.target.value as DryUnit;
              set({
                salt: convertDryDisplay(
                  input.salt,
                  input.saltUnit,
                  next,
                  'salt'
                ),
                saltUnit: next,
                lastEdited: 'salt',
              });
            }}
          >
            {DRY_UNIT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors.salt ?? errors.saltUnit} />
      </div>

      <div>
        <label className={labelClass} htmlFor="sd-water">
          Water
        </label>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_6.5rem]">
          <input
            id="sd-water"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.water}
            onChange={(e) => setAmount('water', e.target.value)}
            aria-invalid={Boolean(errors.water)}
          />
          <select
            className={inputClass}
            value={input.waterUnit}
            aria-label="Water unit"
            onChange={(e) => {
              const next = e.target.value as LiquidUnit;
              set({
                water: convertLiquidDisplay(
                  input.water,
                  input.waterUnit,
                  next
                ),
                waterUnit: next,
                lastEdited: 'water',
              });
            }}
          >
            {LIQUID_UNIT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors.water ?? errors.waterUnit} />
      </div>

      <div className={calloutClass}>
        {result?.recipeBlurb ??
          RECIPE_OPTIONS.find((r) => r.id === input.recipeId)?.blurb}
      </div>

      {result ? (
        <div className={outClass}>
          <p className="text-xs font-medium text-muted-foreground">
            {result.recipeLabel} summary
          </p>
          <ul className="mt-1.5 space-y-1 text-sm tabular-nums">
            <li>
              Flour: {result.flourDisplay} {result.flourUnit}
            </li>
            <li>
              Salt: {result.saltDisplay} {result.saltUnit}
            </li>
            <li>
              Water: {result.waterDisplay} {result.waterUnit}
            </li>
          </ul>
        </div>
      ) : (
        <div className={outClass}>
          <p className="text-sm text-muted-foreground">
            Enter a positive ingredient amount to scale the recipe.
          </p>
        </div>
      )}
    </div>
  );
}
