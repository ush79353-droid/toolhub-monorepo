'use client';

import {
  LUMBER_WOOD_SPECIES,
  type LumberWeightFieldErrors,
  type LumberWeightInput,
  type LumberWeightResult,
  type LumberWoodSpeciesId,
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
  input: LumberWeightInput;
  errors: LumberWeightFieldErrors;
  result: LumberWeightResult | null;
  onChange: (input: LumberWeightInput) => void;
}

export function LumberWeightForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<LumberWeightInput>) =>
    onChange({ ...input, ...patch });

  const setSpecies = (speciesId: LumberWoodSpeciesId) => {
    const sp = LUMBER_WOOD_SPECIES.find((s) => s.id === speciesId);
    if (!sp || sp.densityKgM3 === null) {
      set({ speciesId });
      return;
    }
    set({ speciesId, densityKgM3: String(sp.densityKgM3) });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate beam/plank weight from species density and rectangular size.
        Default Alder red 448.5 kg/m³ (air-dry chart). Educational only.
      </p>

      <div>
        <label className={labelClass} htmlFor="lww-sp">
          Wood species
        </label>
        <select
          id="lww-sp"
          className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent"
          value={input.speciesId}
          onChange={(e) => setSpecies(e.target.value as LumberWoodSpeciesId)}
        >
          {LUMBER_WOOD_SPECIES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
              {s.densityKgM3 != null ? ` (${s.densityKgM3} kg/m³)` : ''}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className={labelClass} htmlFor="lww-dens">
          Density
        </label>
        <div className={shellClass}>
          <input
            id="lww-dens"
            className={inputClass}
            inputMode="decimal"
            value={input.densityKgM3}
            disabled={input.speciesId !== 'custom'}
            onChange={(e) => set({ densityKgM3: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>kg/m³</span>
        </div>
        {errors.densityKgM3 ? (
          <p className="mt-1 text-xs text-rose-600">{errors.densityKgM3}</p>
        ) : null}
      </div>
      <div>
        <label className={labelClass} htmlFor="lww-l">
          Length
        </label>
        <div className={shellClass}>
          <input
            id="lww-l"
            className={inputClass}
            inputMode="decimal"
            value={input.lengthM}
            onChange={(e) => set({ lengthM: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>m</span>
        </div>
        {errors.lengthM ? (
          <p className="mt-1 text-xs text-rose-600">{errors.lengthM}</p>
        ) : null}
      </div>
      <div>
        <label className={labelClass} htmlFor="lww-w">
          Width
        </label>
        <div className={shellClass}>
          <input
            id="lww-w"
            className={inputClass}
            inputMode="decimal"
            value={input.widthM}
            onChange={(e) => set({ widthM: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>m</span>
        </div>
        {errors.widthM ? (
          <p className="mt-1 text-xs text-rose-600">{errors.widthM}</p>
        ) : null}
      </div>
      <div>
        <label className={labelClass} htmlFor="lww-t">
          Thickness
        </label>
        <div className={shellClass}>
          <input
            id="lww-t"
            className={inputClass}
            inputMode="decimal"
            value={input.thicknessM}
            onChange={(e) => set({ thicknessM: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>m</span>
        </div>
        {errors.thicknessM ? (
          <p className="mt-1 text-xs text-rose-600">{errors.thicknessM}</p>
        ) : null}
      </div>
      <div>
        <label className={labelClass} htmlFor="lww-q">
          Number of beams/planks
        </label>
        <div className={shellClass}>
          <input
            id="lww-q"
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
          <span className="text-sm text-muted-foreground">Volume</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.totalVolumeM3} m³` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Weight</span>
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
