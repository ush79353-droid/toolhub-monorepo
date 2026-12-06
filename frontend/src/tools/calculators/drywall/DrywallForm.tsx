'use client';

import {
  PANEL_OPTIONS,
  type CeilingOption,
  type DrywallFieldErrors,
  type DrywallInput,
  type DrywallPanelKey,
  type DrywallResult,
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
  input: DrywallInput;
  errors: DrywallFieldErrors;
  result: DrywallResult | null;
  onChange: (input: DrywallInput) => void;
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
      <label className={labelClass} htmlFor={`dw-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`dw-${id}`}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
        {unit ? <span className={unitClass}>{unit}</span> : null}
      </div>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

export function DrywallForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<DrywallInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate drywall panels from room size, openings, panel size, and waste.
        Educational only.
      </p>

      <p className="text-[13px] font-semibold text-accent">Room dimensions</p>
      <Field
        id="lengthM"
        label="Room length"
        unit="m"
        value={input.lengthM}
        error={errors.lengthM}
        onChange={(lengthM) => set({ lengthM })}
      />
      <Field
        id="widthM"
        label="Room width"
        unit="m"
        value={input.widthM}
        error={errors.widthM}
        onChange={(widthM) => set({ widthM })}
      />
      <Field
        id="heightM"
        label="Room height"
        unit="m"
        value={input.heightM}
        error={errors.heightM}
        onChange={(heightM) => set({ heightM })}
      />

      <div>
        <label className={labelClass} htmlFor="dw-ceiling">
          Include ceiling
        </label>
        <div className={shellClass}>
          <select
            id="dw-ceiling"
            className={`${inputClass} appearance-none`}
            value={input.includeCeiling}
            onChange={(e) =>
              set({ includeCeiling: e.target.value as CeilingOption })
            }
          >
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </div>
      </div>

      <label className="flex items-center gap-2 text-[13px] text-accent">
        <input
          type="checkbox"
          checked={input.showSloped}
          onChange={(e) => set({ showSloped: e.target.checked })}
        />
        Sloped-wall triangles
      </label>
      {input.showSloped ? (
        <>
          <Field
            id="slopeBaseM"
            label="Triangle base (b)"
            unit="m"
            value={input.slopeBaseM}
            error={errors.slopeBaseM}
            onChange={(slopeBaseM) => set({ slopeBaseM })}
          />
          <Field
            id="slopeHeightM"
            label="Triangle height (h)"
            unit="m"
            value={input.slopeHeightM}
            error={errors.slopeHeightM}
            onChange={(slopeHeightM) => set({ slopeHeightM })}
          />
          <Field
            id="slopeCount"
            label="Number of triangles"
            unit="—"
            value={input.slopeCount}
            error={errors.slopeCount}
            onChange={(slopeCount) => set({ slopeCount })}
          />
        </>
      ) : null}

      <label className="flex items-center gap-2 text-[13px] text-accent">
        <input
          type="checkbox"
          checked={input.showOpenings}
          onChange={(e) => set({ showOpenings: e.target.checked })}
        />
        Doors and windows
      </label>
      {input.showOpenings ? (
        <>
          <Field
            id="doorCount"
            label="Number of doors"
            unit="—"
            value={input.doorCount}
            error={errors.doorCount}
            onChange={(doorCount) => set({ doorCount })}
          />
          <Field
            id="doorHeightCm"
            label="Door height"
            unit="cm"
            value={input.doorHeightCm}
            error={errors.doorHeightCm}
            onChange={(doorHeightCm) => set({ doorHeightCm })}
          />
          <Field
            id="doorWidthCm"
            label="Door width"
            unit="cm"
            value={input.doorWidthCm}
            error={errors.doorWidthCm}
            onChange={(doorWidthCm) => set({ doorWidthCm })}
          />
          <Field
            id="windowCount"
            label="Number of windows"
            unit="—"
            value={input.windowCount}
            error={errors.windowCount}
            onChange={(windowCount) => set({ windowCount })}
          />
          <Field
            id="windowHeightCm"
            label="Window height"
            unit="cm"
            value={input.windowHeightCm}
            error={errors.windowHeightCm}
            onChange={(windowHeightCm) => set({ windowHeightCm })}
          />
          <Field
            id="windowWidthCm"
            label="Window width"
            unit="cm"
            value={input.windowWidthCm}
            error={errors.windowWidthCm}
            onChange={(windowWidthCm) => set({ windowWidthCm })}
          />
        </>
      ) : null}

      <div>
        <label className={labelClass} htmlFor="dw-panel">
          Drywall panel size
        </label>
        <div className={shellClass}>
          <select
            id="dw-panel"
            className={`${inputClass} appearance-none`}
            value={input.panelKey}
            onChange={(e) =>
              set({ panelKey: e.target.value as DrywallPanelKey })
            }
          >
            <option value="">Select</option>
            {PANEL_OPTIONS.map((p) => (
              <option key={p.key} value={p.key}>
                {p.label}
              </option>
            ))}
            <option value="custom">Custom</option>
          </select>
        </div>
        {errors.panelKey ? (
          <p className="mt-1 text-xs text-rose-600">{errors.panelKey}</p>
        ) : null}
      </div>
      {input.panelKey === 'custom' ? (
        <>
          <Field
            id="customPanelLengthM"
            label="Panel length"
            unit="m"
            value={input.customPanelLengthM}
            error={errors.customPanelLengthM}
            onChange={(customPanelLengthM) => set({ customPanelLengthM })}
          />
          <Field
            id="customPanelWidthM"
            label="Panel width"
            unit="m"
            value={input.customPanelWidthM}
            error={errors.customPanelWidthM}
            onChange={(customPanelWidthM) => set({ customPanelWidthM })}
          />
        </>
      ) : null}

      <Field
        id="wastePercent"
        label="Waste"
        unit="%"
        value={input.wastePercent}
        error={errors.wastePercent}
        onChange={(wastePercent) => set({ wastePercent })}
      />
      <Field
        id="costPerPanel"
        label="Cost per panel"
        unit="PKR"
        value={input.costPerPanel}
        error={errors.costPerPanel}
        onChange={(costPerPanel) => set({ costPerPanel })}
      />

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Gross area</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.grossAreaM2} m²` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Net area</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.netAreaM2} m²` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Panels</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? result.panels : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Total cost</span>
          <span className="tabular-nums text-accent">
            {result?.totalCost != null ? `${result.totalCost} PKR` : '—'}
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
