'use client';

import {
  BOILER_TYPE_LABELS,
  PROPERTY_AGE_LABELS,
} from './calculation';
import type {
  BoilerSizeFieldErrors,
  BoilerSizeInput,
  BoilerSizeResult,
  BoilerType,
  PropertyAge,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';

interface Props {
  input: BoilerSizeInput;
  errors: BoilerSizeFieldErrors;
  result: BoilerSizeResult | null;
  onChange: (input: BoilerSizeInput) => void;
}

export function BoilerSizeForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<BoilerSizeInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Preliminary minimum kW estimate from boiler type, property insulation
        age, and rooms. Not a heat-loss survey — pick a slightly larger boiler.
      </p>

      <fieldset>
        <legend className={labelClass}>Boiler type</legend>
        <div className="flex flex-col gap-2 pt-1">
          {(Object.keys(BOILER_TYPE_LABELS) as BoilerType[]).map((id) => (
            <label
              key={id}
              className="flex items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="boiler-type"
                checked={input.boilerType === id}
                onChange={() => set({ boilerType: id })}
              />
              {BOILER_TYPE_LABELS[id]}
            </label>
          ))}
        </div>
        {errors.boilerType ? (
          <p className="mt-1 text-xs text-rose-600">{errors.boilerType}</p>
        ) : null}
      </fieldset>

      <fieldset>
        <legend className={labelClass}>Age of property</legend>
        <div className="flex flex-col gap-2 pt-1">
          {(Object.keys(PROPERTY_AGE_LABELS) as PropertyAge[]).map((id) => (
            <label
              key={id}
              className="flex items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="property-age"
                checked={input.propertyAge === id}
                onChange={() => set({ propertyAge: id })}
              />
              {PROPERTY_AGE_LABELS[id]}
            </label>
          ))}
        </div>
        {errors.propertyAge ? (
          <p className="mt-1 text-xs text-rose-600">{errors.propertyAge}</p>
        ) : null}
      </fieldset>

      <div>
        <label className={labelClass} htmlFor="boiler-beds">
          Number of bedrooms
        </label>
        <div className={shellClass}>
          <input
            id="boiler-beds"
            className={inputClass}
            inputMode="numeric"
            value={input.bedrooms}
            onChange={(e) => set({ bedrooms: e.target.value })}
            aria-invalid={Boolean(errors.bedrooms)}
            autoComplete="off"
          />
        </div>
        {errors.bedrooms ? (
          <p className="mt-1 text-xs text-rose-600">{errors.bedrooms}</p>
        ) : null}
      </div>

      {input.boilerType === 'combi' ? (
        <div>
          <label className={labelClass} htmlFor="boiler-baths">
            Number of bathrooms
          </label>
          <div className={shellClass}>
            <input
              id="boiler-baths"
              className={inputClass}
              inputMode="numeric"
              value={input.bathrooms}
              onChange={(e) => set({ bathrooms: e.target.value })}
              aria-invalid={Boolean(errors.bathrooms)}
              autoComplete="off"
            />
          </div>
          {errors.bathrooms ? (
            <p className="mt-1 text-xs text-rose-600">{errors.bathrooms}</p>
          ) : null}
        </div>
      ) : null}

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      {result ? (
        <div className="rounded-xl border border-border bg-[#e8f4fa] px-4 py-4">
          <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Minimum boiler size
          </p>
          <p className="mt-1 text-center text-3xl font-semibold tabular-nums text-accent">
            {result.formattedMinimum}
          </p>
          <p className="mt-2 text-center text-sm text-accent">
            Heating load ≈ {result.heatingKw.toFixed(1)} kW
            {result.dhwKw != null
              ? ` · DHW demand ≈ ${result.dhwKw.toFixed(1)} kW`
              : ' · +3 kW cylinder allowance'}
          </p>
          <p className="mt-2 text-center text-sm text-accent">
            {result.interpretation}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            {result.disclaimer}
          </p>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">
          Select boiler type and property age, then enter rooms to estimate kW.
        </p>
      )}
    </div>
  );
}
