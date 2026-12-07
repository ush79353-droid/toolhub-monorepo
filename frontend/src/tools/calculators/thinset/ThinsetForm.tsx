'use client';

import {
  LENGTH_UNITS,
  TILE_SIZE_OPTIONS,
  thicknessForTile,
  type LengthUnit,
  type ThinsetFieldErrors,
  type ThinsetInput,
  type ThinsetResult,
  type TileSizePreset,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'h-11 shrink-0 border-l border-border bg-transparent px-2 text-xs text-muted-foreground outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center justify-between rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: ThinsetInput;
  errors: ThinsetFieldErrors;
  result: ThinsetResult | null;
  onChange: (input: ThinsetInput) => void;
}

function Dim({
  id,
  label,
  value,
  unit,
  error,
  onValue,
  onUnit,
}: {
  id: string;
  label: string;
  value: string;
  unit: LengthUnit;
  error?: string;
  onValue: (v: string) => void;
  onUnit: (u: LengthUnit) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={`ts-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`ts-${id}`}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onValue(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
        <select
          className={unitClass}
          value={unit}
          onChange={(e) => onUnit(e.target.value as LengthUnit)}
          aria-label={`${label} unit`}
        >
          {LENGTH_UNITS.map((u) => (
            <option key={u.value} value={u.value}>
              {u.label}
            </option>
          ))}
        </select>
      </div>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

function Field({
  id,
  label,
  unit,
  value,
  error,
  onChange,
}: {
  id: string;
  label: string;
  unit: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={`ts-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`ts-${id}`}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
        <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
          {unit}
        </span>
      </div>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

export function ThinsetForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<ThinsetInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <p className="text-[13px] font-semibold text-accent">Area to be tiled</p>
        <Dim
          id="L"
          label="Length of the area"
          value={input.length}
          unit={input.lengthUnit}
          error={errors.length}
          onValue={(length) => set({ length, totalAreaM2: '' })}
          onUnit={(lengthUnit) => set({ lengthUnit })}
        />
        <Dim
          id="W"
          label="Width of the area"
          value={input.width}
          unit={input.widthUnit}
          error={errors.width}
          onValue={(width) => set({ width, totalAreaM2: '' })}
          onUnit={(widthUnit) => set({ widthUnit })}
        />
        <Field
          id="area"
          label="Total area to be tiled"
          unit="m²"
          value={
            input.totalAreaM2 !== ''
              ? input.totalAreaM2
              : result
                ? String(result.areaM2)
                : ''
          }
          error={errors.totalAreaM2}
          onChange={(totalAreaM2) =>
            set({ totalAreaM2, length: '', width: '' })
          }
        />
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-semibold text-accent">
          Tilework specifications
        </p>
        <div>
          <label className={labelClass} htmlFor="ts-tile">
            Tile size
          </label>
          <div className={shellClass}>
            <select
              id="ts-tile"
              className={`${inputClass} appearance-none`}
              value={input.tileSize}
              onChange={(e) => {
                const tileSize = e.target.value as TileSizePreset;
                set({
                  tileSize,
                  thicknessMm: String(thicknessForTile(tileSize)),
                });
              }}
            >
              {TILE_SIZE_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <Field
          id="thick"
          label="Thinset thickness"
          unit="mm"
          value={input.thicknessMm}
          error={errors.thicknessMm}
          onChange={(thicknessMm) => set({ thicknessMm })}
        />
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result?.trowelNote ??
            TILE_SIZE_OPTIONS.find((o) => o.value === input.tileSize)
              ?.trowelNote}
        </p>
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-semibold text-accent">Thinset details</p>
        <div>
          <p className={labelClass}>Volume needed</p>
          <div className={readClass}>
            <span>{result ? result.volumeM3.toFixed(6) : '—'}</span>
            <span className="text-xs text-muted-foreground">m³</span>
          </div>
        </div>
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-border"
            checked={input.modifySpecs}
            onChange={(e) => set({ modifySpecs: e.target.checked })}
          />
          Modify thinset specifications?
        </label>
        {input.modifySpecs ? (
          <>
            <Field
              id="dens"
              label="Thinset density"
              unit="kg/m³"
              value={input.densityKgM3}
              error={errors.densityKgM3}
              onChange={(densityKgM3) => set({ densityKgM3 })}
            />
            <Field
              id="dry"
              label="Dry material"
              unit="%"
              value={input.dryMaterialPercent}
              error={errors.dryMaterialPercent}
              onChange={(dryMaterialPercent) => set({ dryMaterialPercent })}
            />
          </>
        ) : null}
        <Field
          id="waste"
          label="Wastage"
          unit="%"
          value={input.wastagePercent}
          error={errors.wastagePercent}
          onChange={(wastagePercent) => set({ wastagePercent })}
        />
        <Field
          id="bag"
          label="Weight per bag"
          unit="kg"
          value={input.weightPerBagKg}
          error={errors.weightPerBagKg}
          onChange={(weightPerBagKg) => set({ weightPerBagKg })}
        />
        <div>
          <p className={labelClass}>Bags</p>
          <div className={readClass}>
            <span>{result ? String(result.bagsNeeded) : '—'}</span>
            <span className="text-xs text-muted-foreground">bags</span>
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-semibold text-accent">Cost</p>
        <Field
          id="price"
          label="Cost per bag"
          unit="PKR/bag"
          value={input.costPerBagPkr}
          error={errors.costPerBagPkr}
          onChange={(costPerBagPkr) => set({ costPerBagPkr })}
        />
        <div>
          <p className={labelClass}>Total cost</p>
          <div className={readClass}>
            <span>{result ? result.totalCostPkr.toFixed(2) : '—'}</span>
            <span className="text-xs text-muted-foreground">PKR</span>
          </div>
        </div>
      </div>

      {result ? (
        <p className="text-xs text-muted-foreground">{result.interpretation}</p>
      ) : null}
      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
