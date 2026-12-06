'use client';

import {
  WOOD_SPECIES,
  type LogQuantityMode,
  type LogWeightFieldErrors,
  type LogWeightInput,
  type LogWeightResult,
  type LogWoodShape,
  type WoodSpeciesId,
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
  input: LogWeightInput;
  errors: LogWeightFieldErrors;
  result: LogWeightResult | null;
  onChange: (input: LogWeightInput) => void;
}

export function LogWeightForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<LogWeightInput>) =>
    onChange({ ...input, ...patch });

  const setSpecies = (speciesId: WoodSpeciesId) => {
    const sp = WOOD_SPECIES.find((s) => s.id === speciesId);
    if (!sp || sp.densityKgM3 === null) {
      set({ speciesId });
      return;
    }
    set({ speciesId, densityKgM3: String(sp.densityKgM3) });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate green log or board weight with Huber volume. Default Alder red
        736.8 kg/m³. Educational only.
      </p>

      <div>
        <label className={labelClass} htmlFor="lw-sp">
          Wood species
        </label>
        <select
          id="lw-sp"
          className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent"
          value={input.speciesId}
          onChange={(e) => setSpecies(e.target.value as WoodSpeciesId)}
        >
          {WOOD_SPECIES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
              {s.densityKgM3 != null ? ` (${s.densityKgM3} kg/m³)` : ''}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className={labelClass} htmlFor="lw-dens">
          Density
        </label>
        <div className={shellClass}>
          <input
            id="lw-dens"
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

      <fieldset className="space-y-2">
        <legend className={labelClass}>Shape</legend>
        {(
          [
            ['log', 'Log'],
            ['board', 'Board'],
          ] as const
        ).map(([value, label]) => (
          <label
            key={value}
            className="flex items-center gap-2 text-sm text-accent"
          >
            <input
              type="radio"
              name="lw-shape"
              checked={input.shape === value}
              onChange={() => set({ shape: value as LogWoodShape })}
            />
            {label}
          </label>
        ))}
      </fieldset>

      {input.shape === 'log' ? (
        <>
          <div>
            <label className={labelClass} htmlFor="lw-ds">
              Diameter small end (ds)
            </label>
            <div className={shellClass}>
              <input
                id="lw-ds"
                className={inputClass}
                inputMode="decimal"
                value={input.diameterSmallCm}
                onChange={(e) => set({ diameterSmallCm: e.target.value })}
                autoComplete="off"
              />
              <span className={unitClass}>cm</span>
            </div>
            {errors.diameterSmallCm ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.diameterSmallCm}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="lw-dl">
              Diameter large end (dl)
            </label>
            <div className={shellClass}>
              <input
                id="lw-dl"
                className={inputClass}
                inputMode="decimal"
                value={input.diameterLargeCm}
                onChange={(e) => set({ diameterLargeCm: e.target.value })}
                autoComplete="off"
              />
              <span className={unitClass}>cm</span>
            </div>
            {errors.diameterLargeCm ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.diameterLargeCm}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="lw-dm">
              Diameter mid-section (dm, optional)
            </label>
            <div className={shellClass}>
              <input
                id="lw-dm"
                className={inputClass}
                inputMode="decimal"
                value={input.diameterMidCm}
                onChange={(e) => set({ diameterMidCm: e.target.value })}
                autoComplete="off"
              />
              <span className={unitClass}>cm</span>
            </div>
            {errors.diameterMidCm ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.diameterMidCm}
              </p>
            ) : null}
          </div>
        </>
      ) : (
        <>
          <div>
            <label className={labelClass} htmlFor="lw-bt">
              Board thickness
            </label>
            <div className={shellClass}>
              <input
                id="lw-bt"
                className={inputClass}
                inputMode="decimal"
                value={input.boardThicknessCm}
                onChange={(e) => set({ boardThicknessCm: e.target.value })}
                autoComplete="off"
              />
              <span className={unitClass}>cm</span>
            </div>
            {errors.boardThicknessCm ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.boardThicknessCm}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="lw-bw">
              Board width
            </label>
            <div className={shellClass}>
              <input
                id="lw-bw"
                className={inputClass}
                inputMode="decimal"
                value={input.boardWidthCm}
                onChange={(e) => set({ boardWidthCm: e.target.value })}
                autoComplete="off"
              />
              <span className={unitClass}>cm</span>
            </div>
            {errors.boardWidthCm ? (
              <p className="mt-1 text-xs text-rose-600">{errors.boardWidthCm}</p>
            ) : null}
          </div>
        </>
      )}

      <div>
        <label className={labelClass} htmlFor="lw-l">
          Length
        </label>
        <div className={shellClass}>
          <input
            id="lw-l"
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

      <fieldset className="space-y-2">
        <legend className={labelClass}>Quantity</legend>
        {(
          [
            ['count', 'Number of pieces'],
            ['stack', 'Stack dimensions'],
          ] as const
        ).map(([value, label]) => (
          <label
            key={value}
            className="flex items-center gap-2 text-sm text-accent"
          >
            <input
              type="radio"
              name="lw-qty"
              checked={input.quantityMode === value}
              onChange={() => set({ quantityMode: value as LogQuantityMode })}
            />
            {label}
          </label>
        ))}
      </fieldset>

      {input.quantityMode === 'count' ? (
        <div>
          <label className={labelClass} htmlFor="lw-q">
            Pieces
          </label>
          <div className={shellClass}>
            <input
              id="lw-q"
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
      ) : (
        <>
          <div>
            <label className={labelClass} htmlFor="lw-sw">
              Stack width
            </label>
            <div className={shellClass}>
              <input
                id="lw-sw"
                className={inputClass}
                inputMode="decimal"
                value={input.stackWidthM}
                onChange={(e) => set({ stackWidthM: e.target.value })}
                autoComplete="off"
              />
              <span className={unitClass}>m</span>
            </div>
            {errors.stackWidthM ? (
              <p className="mt-1 text-xs text-rose-600">{errors.stackWidthM}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="lw-sh">
              Stack height
            </label>
            <div className={shellClass}>
              <input
                id="lw-sh"
                className={inputClass}
                inputMode="decimal"
                value={input.stackHeightM}
                onChange={(e) => set({ stackHeightM: e.target.value })}
                autoComplete="off"
              />
              <span className={unitClass}>m</span>
            </div>
            {errors.stackHeightM ? (
              <p className="mt-1 text-xs text-rose-600">{errors.stackHeightM}</p>
            ) : null}
          </div>
        </>
      )}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Volume / piece</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.volumePerPieceM3} m³` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Weight / piece</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.weightPerPieceKg} kg` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Pieces</span>
          <span className="tabular-nums text-accent">
            {result ? result.pieceCount : '—'}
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
