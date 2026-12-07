'use client';

import type {
  MetalRoofCostFieldErrors,
  MetalRoofCostInput,
  MetalRoofCostResult,
  RoofAccess,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center justify-between rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: MetalRoofCostInput;
  errors: MetalRoofCostFieldErrors;
  result: MetalRoofCostResult | null;
  onChange: (input: MetalRoofCostInput) => void;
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
      <label className={labelClass} htmlFor={`mrc-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`mrc-${id}`}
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

export function MetalRoofCostForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<MetalRoofCostInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Omni metal panel takeoff: roof area ÷ panel area (rounded up), with
        optional waste. Total expense = panels × PKR price per panel.
      </p>

      <fieldset className={sectionClass}>
        <legend className="text-sm font-semibold text-accent">
          Can you access your roof and measure it precisely?
        </legend>
        <div className="flex gap-4">
          {(
            [
              ['yes', 'Yes'],
              ['no', 'No'],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="mrc-access"
                checked={input.access === value}
                onChange={() => set({ access: value as RoofAccess })}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">
          {input.access === 'yes' ? 'Roof measurements' : 'Footprint measurements'}
        </p>
        <Field
          id="L"
          label="Length"
          unit="m"
          value={input.lengthM}
          error={errors.lengthM}
          onChange={(lengthM) => set({ lengthM })}
        />
        <Field
          id="W"
          label="Width"
          unit="m"
          value={input.widthM}
          error={errors.widthM}
          onChange={(widthM) => set({ widthM })}
        />
        {input.access === 'no' ? (
          <Field
            id="pitch"
            label="Roof pitch multiplier"
            unit="—"
            value={input.pitchMultiplier}
            error={errors.pitchMultiplier}
            onChange={(pitchMultiplier) => set({ pitchMultiplier })}
          />
        ) : null}
        <div>
          <p className={labelClass}>Area</p>
          <div className={readClass}>
            <span>
              {result ? result.roofAreaM2.toFixed(4) : '—'}
            </span>
            <span className="text-xs text-muted-foreground">m²</span>
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Panel measurements</p>
        <Field
          id="pL"
          label="Length"
          unit="cm"
          value={input.panelLengthCm}
          error={errors.panelLengthCm}
          onChange={(panelLengthCm) => set({ panelLengthCm })}
        />
        <Field
          id="pW"
          label="Width"
          unit="cm"
          value={input.panelWidthCm}
          error={errors.panelWidthCm}
          onChange={(panelWidthCm) => set({ panelWidthCm })}
        />
        <div>
          <p className={labelClass}>Area</p>
          <div className={readClass}>
            <span>
              {result ? result.panelAreaCm2.toFixed(2) : '—'}
            </span>
            <span className="text-xs text-muted-foreground">cm²</span>
          </div>
        </div>
        <Field
          id="waste"
          label="Extra materials (waste)"
          unit="%"
          value={input.wastePct}
          error={errors.wastePct}
          onChange={(wastePct) => set({ wastePct })}
        />
        <div>
          <p className={labelClass}>Number of panels needed</p>
          <div className={readClass}>
            <span>{result ? String(result.panelsNeeded) : '—'}</span>
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Expenses</p>
        <Field
          id="price"
          label="Cost of one panel"
          unit="PKR"
          value={input.costPerPanelPkr}
          error={errors.costPerPanelPkr}
          onChange={(costPerPanelPkr) => set({ costPerPanelPkr })}
        />
        <div>
          <p className={labelClass}>Total expense</p>
          <div className={readClass}>
            <span>
              {result?.totalExpensePkr == null
                ? '—'
                : result.totalExpensePkr.toFixed(2)}
            </span>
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
