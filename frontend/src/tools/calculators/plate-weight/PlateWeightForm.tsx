'use client';

import {
  PLATE_DENSITY_KG_M3,
  PLATE_MATERIAL_LABELS,
  type PlateMaterialId,
  type PlateShapeId,
  type PlateWeightFieldErrors,
  type PlateWeightInput,
  type PlateWeightResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';

interface Props {
  input: PlateWeightInput;
  errors: PlateWeightFieldErrors;
  result: PlateWeightResult | null;
  onChange: (input: PlateWeightInput) => void;
}

export function PlateWeightForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<PlateWeightInput>) =>
    onChange({ ...input, ...patch });

  const setMaterial = (material: PlateMaterialId) => {
    if (material === 'custom') {
      set({ material });
      return;
    }
    set({ material, densityKgM3: String(PLATE_DENSITY_KG_M3[material]) });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate plate weight from area × thickness × density. Silver default
        10,500 kg/m³. Educational only.
      </p>

      <div>
        <label className={labelClass} htmlFor="pw-mat">
          Material
        </label>
        <select
          id="pw-mat"
          className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent"
          value={input.material}
          onChange={(e) => setMaterial(e.target.value as PlateMaterialId)}
        >
          {(Object.keys(PLATE_MATERIAL_LABELS) as PlateMaterialId[]).map(
            (id) => (
              <option key={id} value={id}>
                {PLATE_MATERIAL_LABELS[id]}
              </option>
            ),
          )}
        </select>
      </div>
      <div>
        <label className={labelClass} htmlFor="pw-dens">
          Density of material
        </label>
        <div className={shellClass}>
          <input
            id="pw-dens"
            className={inputClass}
            inputMode="decimal"
            value={input.densityKgM3}
            disabled={input.material !== 'custom'}
            onChange={(e) => set({ densityKgM3: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>kg/m³</span>
        </div>
        {errors.densityKgM3 ? (
          <p className="mt-1 text-xs text-rose-600">{errors.densityKgM3}</p>
        ) : null}
      </div>

      <fieldset className="space-y-2">
        <legend className={labelClass}>Shape of the plate</legend>
        {(
          [
            ['rectangular', 'Rectangular'],
            ['circular', 'Circular'],
          ] as const
        ).map(([value, label]) => (
          <label
            key={value}
            className="flex items-center gap-2 text-sm text-accent"
          >
            <input
              type="radio"
              name="pw-shape"
              checked={input.shape === value}
              onChange={() => set({ shape: value as PlateShapeId })}
            />
            {label}
          </label>
        ))}
      </fieldset>

      {input.shape === 'rectangular' ? (
        <>
          <div>
            <label className={labelClass} htmlFor="pw-l">
              Length (L)
            </label>
            <div className={shellClass}>
              <input
                id="pw-l"
                className={inputClass}
                inputMode="decimal"
                value={input.lengthCm}
                onChange={(e) => set({ lengthCm: e.target.value })}
                autoComplete="off"
              />
              <span className={unitClass}>cm</span>
            </div>
            {errors.lengthCm ? (
              <p className="mt-1 text-xs text-rose-600">{errors.lengthCm}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="pw-w">
              Width (W)
            </label>
            <div className={shellClass}>
              <input
                id="pw-w"
                className={inputClass}
                inputMode="decimal"
                value={input.widthCm}
                onChange={(e) => set({ widthCm: e.target.value })}
                autoComplete="off"
              />
              <span className={unitClass}>cm</span>
            </div>
            {errors.widthCm ? (
              <p className="mt-1 text-xs text-rose-600">{errors.widthCm}</p>
            ) : null}
          </div>
        </>
      ) : (
        <div>
          <label className={labelClass} htmlFor="pw-d">
            Diameter
          </label>
          <div className={shellClass}>
            <input
              id="pw-d"
              className={inputClass}
              inputMode="decimal"
              value={input.diameterCm}
              onChange={(e) => set({ diameterCm: e.target.value })}
              autoComplete="off"
            />
            <span className={unitClass}>cm</span>
          </div>
          {errors.diameterCm ? (
            <p className="mt-1 text-xs text-rose-600">{errors.diameterCm}</p>
          ) : null}
        </div>
      )}

      <div>
        <label className={labelClass} htmlFor="pw-t">
          Thickness (t)
        </label>
        <div className={shellClass}>
          <input
            id="pw-t"
            className={inputClass}
            inputMode="decimal"
            value={input.thicknessCm}
            onChange={(e) => set({ thicknessCm: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>cm</span>
        </div>
        {errors.thicknessCm ? (
          <p className="mt-1 text-xs text-rose-600">{errors.thicknessCm}</p>
        ) : null}
      </div>
      <div>
        <label className={labelClass} htmlFor="pw-q">
          Quantity of plates
        </label>
        <div className={shellClass}>
          <input
            id="pw-q"
            className={inputClass}
            inputMode="decimal"
            value={input.quantity}
            onChange={(e) => set({ quantity: e.target.value })}
            autoComplete="off"
          />
        </div>
        {errors.quantity ? (
          <p className="mt-1 text-xs text-rose-600">{errors.quantity}</p>
        ) : null}
      </div>

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Area</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.areaCm2} cm²` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Volume</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.volumeCm3} cm³` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Total weight</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? `${result.totalWeightKg} kg` : '—'}
          </span>
        </div>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}
      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
