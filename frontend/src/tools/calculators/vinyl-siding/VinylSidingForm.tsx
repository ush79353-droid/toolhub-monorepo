'use client';

import type {
  VinylSidingFieldErrors,
  VinylSidingInput,
  VinylSidingResult,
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
  input: VinylSidingInput;
  errors: VinylSidingFieldErrors;
  result: VinylSidingResult | null;
  onChange: (input: VinylSidingInput) => void;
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
      <label className={labelClass} htmlFor={`vs-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`vs-${id}`}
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

export function VinylSidingForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<VinylSidingInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Vinyl panels and trim for a rectangular wall. Openings use Omni default
        door/window sizes unless you set dimensions.
      </p>

      <Field
        id="h"
        label="Wall height"
        unit="m"
        value={input.wallHeightM}
        error={errors.wallHeightM}
        onChange={(wallHeightM) => set({ wallHeightM })}
      />
      <Field
        id="w"
        label="Wall width"
        unit="m"
        value={input.wallWidthM}
        error={errors.wallWidthM}
        onChange={(wallWidthM) => set({ wallWidthM })}
      />
      <Field
        id="doors"
        label="Number of doors"
        unit="—"
        value={input.doorCount}
        error={errors.doorCount}
        onChange={(doorCount) => set({ doorCount })}
      />
      <Field
        id="windows"
        label="Number of windows"
        unit="—"
        value={input.windowCount}
        error={errors.windowCount}
        onChange={(windowCount) => set({ windowCount })}
      />

      <label className="flex items-center gap-2 text-[13px] text-accent">
        <input
          type="checkbox"
          checked={input.setOpeningDims}
          onChange={(e) => set({ setOpeningDims: e.target.checked })}
        />
        Set door and window dimensions
      </label>

      {input.setOpeningDims ? (
        <>
          <Field
            id="dw"
            label="Door width"
            unit="m"
            value={input.doorWidthM}
            error={errors.doorWidthM}
            onChange={(doorWidthM) => set({ doorWidthM })}
          />
          <Field
            id="dh"
            label="Door height"
            unit="m"
            value={input.doorHeightM}
            error={errors.doorHeightM}
            onChange={(doorHeightM) => set({ doorHeightM })}
          />
          <Field
            id="ww"
            label="Window width"
            unit="m"
            value={input.windowWidthM}
            error={errors.windowWidthM}
            onChange={(windowWidthM) => set({ windowWidthM })}
          />
          <Field
            id="wh"
            label="Window height"
            unit="m"
            value={input.windowHeightM}
            error={errors.windowHeightM}
            onChange={(windowHeightM) => set({ windowHeightM })}
          />
        </>
      ) : null}

      <Field
        id="pl"
        label="Panel length"
        unit="cm"
        value={input.panelLengthCm}
        error={errors.panelLengthCm}
        onChange={(panelLengthCm) => set({ panelLengthCm })}
      />
      <Field
        id="ph"
        label="Panel height"
        unit="cm"
        value={input.panelHeightCm}
        error={errors.panelHeightCm}
        onChange={(panelHeightCm) => set({ panelHeightCm })}
      />
      <Field
        id="price"
        label="Vinyl price"
        unit="PKR/m²"
        value={input.pricePerM2Pkr}
        error={errors.pricePerM2Pkr}
        onChange={(pricePerM2Pkr) => set({ pricePerM2Pkr })}
      />
      <Field
        id="waste"
        label="Waste factor"
        unit="%"
        value={input.wastePct}
        error={errors.wastePct}
        onChange={(wastePct) => set({ wastePct })}
      />
      <Field
        id="j"
        label="J-channel price"
        unit="PKR/m"
        value={input.jChannelPricePerM}
        error={errors.jChannelPricePerM}
        onChange={(jChannelPricePerM) => set({ jChannelPricePerM })}
      />
      <Field
        id="u"
        label="Undersill price"
        unit="PKR/m"
        value={input.undersillPricePerM}
        error={errors.undersillPricePerM}
        onChange={(undersillPricePerM) => set({ undersillPricePerM })}
      />
      <Field
        id="s"
        label="Starter strip price"
        unit="PKR/m"
        value={input.starterPricePerM}
        error={errors.starterPricePerM}
        onChange={(starterPricePerM) => set({ starterPricePerM })}
      />

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <ResultRow
          label="Net area"
          value={result ? result.netAreaM2.toFixed(2) : '—'}
          unit="m²"
        />
        <ResultRow
          label="Area with waste"
          value={result ? result.areaWithWasteM2.toFixed(2) : '—'}
          unit="m²"
        />
        <ResultRow
          label="Vinyl pieces"
          value={result ? String(result.pieces) : '—'}
        />
        <ResultRow
          label="Vinyl cost"
          value={result ? result.vinylCost.toFixed(2) : '—'}
          unit="PKR"
        />
        <ResultRow
          label="J-channel length"
          value={result ? result.jChannelLengthM.toFixed(2) : '—'}
          unit="m"
        />
        <ResultRow
          label="Undersill length"
          value={result ? result.undersillLengthM.toFixed(2) : '—'}
          unit="m"
        />
        <ResultRow
          label="Starter strip length"
          value={result ? result.starterLengthM.toFixed(2) : '—'}
          unit="m"
        />
        <ResultRow
          label="Total cost"
          value={result ? result.totalCost.toFixed(2) : '—'}
          unit="PKR"
        />
      </div>
    </div>
  );
}
