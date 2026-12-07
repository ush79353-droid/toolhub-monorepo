'use client';

import * as React from 'react';
import {
  TONNAGE_MATERIALS,
  type TonnageFieldErrors,
  type TonnageInput,
  type TonnageMaterialId,
  type TonnageResult,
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
  input: TonnageInput;
  errors: TonnageFieldErrors;
  result: TonnageResult | null;
  onChange: (input: TonnageInput) => void;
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
      <label className={labelClass} htmlFor={`ton-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`ton-${id}`}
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

export function TonnageForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<TonnageInput>) =>
    onChange({ ...input, ...patch });
  const [showCost, setShowCost] = React.useState(false);

  const setMaterial = (material: TonnageMaterialId) => {
    if (material === 'custom') {
      set({ material });
      return;
    }
    const preset = TONNAGE_MATERIALS.find((m) => m.id === material);
    set({
      material,
      densityKgM3: preset ? String(preset.densityKgM3) : input.densityKgM3,
    });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Aggregate tonnage from area × depth × unit weight. Default aggregate
        base course is 2,242.6 kg/m³. Metric tonnes.
      </p>

      <div>
        <label className={labelClass} htmlFor="ton-mat">
          Material
        </label>
        <select
          id="ton-mat"
          className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent"
          value={input.material}
          onChange={(e) => setMaterial(e.target.value as TonnageMaterialId)}
        >
          {TONNAGE_MATERIALS.map((m) => (
            <option key={m.id} value={m.id}>
              {m.label} ({m.densityKgM3.toLocaleString('en-US')} kg/m³)
            </option>
          ))}
          <option value="custom">Custom unit weight</option>
        </select>
      </div>

      <Field
        id="density"
        label="Unit weight"
        unit="kg/m³"
        value={input.densityKgM3}
        error={errors.densityKgM3}
        onChange={(densityKgM3) =>
          set({ densityKgM3, material: 'custom' })
        }
      />

      <label className="flex items-center gap-2 text-[13px] text-accent">
        <input
          type="checkbox"
          checked={input.useArea}
          onChange={(e) => set({ useArea: e.target.checked })}
        />
        Enter area directly
      </label>

      {input.useArea ? (
        <Field
          id="area"
          label="Area"
          unit="m²"
          value={input.areaM2}
          error={errors.areaM2}
          onChange={(areaM2) => set({ areaM2 })}
        />
      ) : (
        <>
          <Field
            id="length"
            label="Length"
            unit="m"
            value={input.lengthM}
            error={errors.lengthM}
            onChange={(lengthM) => set({ lengthM })}
          />
          <Field
            id="width"
            label="Width"
            unit="m"
            value={input.widthM}
            error={errors.widthM}
            onChange={(widthM) => set({ widthM })}
          />
        </>
      )}

      <Field
        id="depth"
        label="Depth"
        unit="cm"
        value={input.depthCm}
        error={errors.depthCm}
        onChange={(depthCm) => set({ depthCm })}
      />

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <ResultRow
          label="Volume"
          value={result ? result.volumeM3.toFixed(4) : '—'}
          unit="m³"
        />
        <ResultRow
          label="Tonnage"
          value={result ? result.tonnageT.toFixed(3) : '—'}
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
          Material cost
          <span className="text-xs text-muted-foreground">
            {showCost ? 'Hide' : 'Show'}
          </span>
        </button>
        {showCost ? (
          <div className="space-y-3 border-t border-border px-3 py-3">
            <Field
              id="waste"
              label="Waste"
              unit="%"
              value={input.wastePct}
              error={errors.wastePct}
              onChange={(wastePct) => set({ wastePct })}
            />
            <Field
              id="price"
              label="Price per tonne"
              unit="PKR/t"
              value={input.pricePerTonne}
              error={errors.pricePerTonne}
              onChange={(pricePerTonne) => set({ pricePerTonne })}
            />
            <ResultRow
              label="Tonnage with waste"
              value={result ? result.tonnageWithWasteT.toFixed(3) : '—'}
              unit="t"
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
