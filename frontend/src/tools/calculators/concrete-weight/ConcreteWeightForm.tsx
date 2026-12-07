'use client';

import { CONCRETE_MATERIALS } from './calculation';
import type {
  ConcreteMaterialId,
  ConcreteWeightFieldErrors,
  ConcreteWeightInput,
  ConcreteWeightResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';

interface Props {
  input: ConcreteWeightInput;
  errors: ConcreteWeightFieldErrors;
  result: ConcreteWeightResult | null;
  onChange: (input: ConcreteWeightInput) => void;
}

export function ConcreteWeightForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const setMaterial = (materialId: ConcreteMaterialId) => {
    onChange({
      ...input,
      materialId,
      densityKgM3: String(CONCRETE_MATERIALS[materialId].densityKgM3),
      densityOverride: false,
    });
  };

  const setDensity = (densityKgM3: string) => {
    onChange({ ...input, densityKgM3, densityOverride: true });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Weight = volume × density. Changing concrete type resets density to the
        Omni catalog value.
      </p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="cw-mat">
          Concrete type
        </label>
        <select
          id="cw-mat"
          className={selectClass}
          value={input.materialId}
          onChange={(e) => setMaterial(e.target.value as ConcreteMaterialId)}
        >
          {(Object.keys(CONCRETE_MATERIALS) as ConcreteMaterialId[]).map(
            (id) => (
              <option key={id} value={id}>
                {CONCRETE_MATERIALS[id].label}
              </option>
            ),
          )}
        </select>

        <div>
          <label className={labelClass} htmlFor="cw-vol">
            Volume
          </label>
          <div className={shellClass}>
            <input
              id="cw-vol"
              className={inputClass}
              inputMode="decimal"
              value={input.volumeM3}
              onChange={(e) =>
                onChange({ ...input, volumeM3: e.target.value })
              }
              aria-invalid={Boolean(errors.volumeM3)}
              autoComplete="off"
            />
            <span className={unitClass}>m³</span>
          </div>
          {errors.volumeM3 ? (
            <p className="mt-1 text-xs text-rose-600">{errors.volumeM3}</p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="cw-dens">
            Density
            {result?.densityOverridden || input.densityOverride ? (
              <span className="ml-2 text-xs font-normal text-amber-700">
                (overridden)
              </span>
            ) : null}
          </label>
          <div className={shellClass}>
            <input
              id="cw-dens"
              className={inputClass}
              inputMode="decimal"
              value={input.densityKgM3}
              onChange={(e) => setDensity(e.target.value)}
              aria-invalid={Boolean(errors.densityKgM3)}
              autoComplete="off"
            />
            <span className={unitClass}>kg/m³</span>
          </div>
          {errors.densityKgM3 ? (
            <p className="mt-1 text-xs text-rose-600">{errors.densityKgM3}</p>
          ) : null}
        </div>

        {result ? (
          <>
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">Weight</span>
              <span className="text-sm font-semibold tabular-nums text-accent">
                {result.weightKg}
                <span className="ml-1 text-xs font-normal text-muted-foreground">
                  kg
                </span>
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              {result.interpretation}
            </p>
          </>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
