'use client';

import * as React from 'react';
import {
  STONE_MATERIALS,
  type StoneMaterialId,
  type StoneShape,
  type StoneWeightFieldErrors,
  type StoneWeightInput,
  type StoneWeightResult,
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
  input: StoneWeightInput;
  errors: StoneWeightFieldErrors;
  result: StoneWeightResult | null;
  onChange: (input: StoneWeightInput) => void;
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
      <label className={labelClass} htmlFor={`stone-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`stone-${id}`}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
        <span className={unitClass}>{unit}</span>
      </div>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

function ResultRow({
  label,
  value,
  unit,
}: {
  label: string;
  value: string;
  unit?: string;
}) {
  return (
    <div className={resultRowClass}>
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-semibold tabular-nums text-accent">
        {value}
        {unit ? (
          <span className="ml-1 text-xs font-normal text-muted-foreground">
            {unit}
          </span>
        ) : null}
      </span>
    </div>
  );
}

export function StoneWeightForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<StoneWeightInput>) =>
    onChange({ ...input, ...patch });
  const [showCost, setShowCost] = React.useState(false);

  const setMaterial = (material: StoneMaterialId) => {
    if (material === '' || material === 'custom') {
      set({ material, densityKgM3: material === 'custom' ? input.densityKgM3 : '' });
      return;
    }
    const preset = STONE_MATERIALS.find((m) => m.id === material);
    set({
      material,
      densityKgM3: preset ? String(preset.densityKgM3) : '',
    });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Circular or rectangular stone volume and weight. Select a material
        density before results appear. Weight shown in tonnes.
      </p>

      <fieldset>
        <legend className={labelClass}>Stone shape</legend>
        <div className="flex gap-4 text-[13px] text-accent">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="stone-shape"
              checked={input.shape === 'circular'}
              onChange={() => set({ shape: 'circular' as StoneShape })}
            />
            Circular
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="stone-shape"
              checked={input.shape === 'rectangular'}
              onChange={() => set({ shape: 'rectangular' as StoneShape })}
            />
            Rectangular
          </label>
        </div>
      </fieldset>

      {input.shape === 'circular' ? (
        <Field
          id="radius"
          label="Radius"
          unit="cm"
          value={input.radiusCm}
          error={errors.radiusCm}
          onChange={(radiusCm) => set({ radiusCm })}
        />
      ) : (
        <>
          <Field
            id="length"
            label="Length"
            unit="cm"
            value={input.lengthCm}
            error={errors.lengthCm}
            onChange={(lengthCm) => set({ lengthCm })}
          />
          <Field
            id="width"
            label="Width"
            unit="cm"
            value={input.widthCm}
            error={errors.widthCm}
            onChange={(widthCm) => set({ widthCm })}
          />
        </>
      )}

      <Field
        id="thickness"
        label={input.shape === 'circular' ? 'Thickness' : 'Height'}
        unit="cm"
        value={input.thicknessCm}
        error={errors.thicknessCm}
        onChange={(thicknessCm) => set({ thicknessCm })}
      />
      <Field
        id="qty"
        label="Quantity"
        unit="—"
        value={input.quantity}
        error={errors.quantity}
        onChange={(quantity) => set({ quantity })}
      />

      <div>
        <label className={labelClass} htmlFor="stone-mat">
          Material
        </label>
        <select
          id="stone-mat"
          className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent"
          value={input.material}
          onChange={(e) => setMaterial(e.target.value as StoneMaterialId)}
        >
          <option value="">Select</option>
          {STONE_MATERIALS.map((m) => (
            <option key={m.id} value={m.id}>
              {m.label} ({m.densityKgM3.toLocaleString('en-US')} kg/m³)
            </option>
          ))}
          <option value="custom">Custom density</option>
        </select>
        {errors.material ? (
          <p className="mt-1 text-xs text-rose-600">{errors.material}</p>
        ) : null}
      </div>

      <Field
        id="density"
        label="Density"
        unit="kg/m³"
        value={input.densityKgM3}
        error={errors.densityKgM3}
        onChange={(densityKgM3) =>
          set({
            densityKgM3,
            material: input.material === '' ? 'custom' : input.material,
          })
        }
      />

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <ResultRow
          label="Area"
          value={result ? result.areaM2.toFixed(4) : '—'}
          unit="m²"
        />
        <ResultRow
          label="Volume"
          value={result ? result.volumeM3.toFixed(6) : '—'}
          unit="m³"
        />
        <ResultRow
          label="Total weight"
          value={result ? result.totalWeightT.toFixed(4) : '—'}
          unit="t"
        />
      </div>

      <div className="rounded-xl border border-border bg-white">
        <button
          type="button"
          className="flex w-full items-center justify-between px-3 py-2.5 text-left text-[13px] font-medium text-accent"
          onClick={() => setShowCost((v) => !v)}
          aria-expanded={showCost}
        >
          Cost of stone
          <span className="text-xs text-muted-foreground">
            {showCost ? 'Hide' : 'Show'}
          </span>
        </button>
        {showCost ? (
          <div className="space-y-3 border-t border-border px-3 py-3">
            <Field
              id="price"
              label="Price per tonne"
              unit="PKR/t"
              value={input.pricePerTonne}
              error={errors.pricePerTonne}
              onChange={(pricePerTonne) => set({ pricePerTonne })}
            />
            <ResultRow
              label="Total cost"
              value={
                result?.totalCost != null ? result.totalCost.toFixed(2) : '—'
              }
              unit="PKR"
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}
