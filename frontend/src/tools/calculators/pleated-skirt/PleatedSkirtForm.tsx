'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  convertCmToLength,
  convertLength,
  formatMeasurement,
} from './calculation';
import { PleatedSkirtDiagram } from './PleatedSkirtDiagram';
import {
  FABRIC_WIDTH_PRESETS_CM,
  LENGTH_UNIT_LABELS,
  LENGTH_UNITS,
  PLEAT_TYPE_LABELS,
  WAISTBAND_LABELS,
  type LengthUnit,
  type PleatType,
  type PleatedSkirtFieldErrors,
  type PleatedSkirtInput,
  type PleatedSkirtResult,
  type WaistbandConstruction,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

function FieldShell({
  error,
  children,
}: {
  error?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
        error ? 'border-rose-400' : ''
      }`}
    >
      {children}
    </div>
  );
}

function Section({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-muted/10">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-sm font-semibold text-accent"
        aria-expanded={open}
      >
        <span>{title}</span>
        <span className="text-muted-foreground" aria-hidden>
          {open ? '−' : '+'}
        </span>
      </button>
      {open ? (
        <div className="space-y-3 border-t border-border px-3 py-3">{children}</div>
      ) : null}
    </div>
  );
}

interface PleatedSkirtFormProps {
  input: PleatedSkirtInput;
  errors: PleatedSkirtFieldErrors;
  result: PleatedSkirtResult | null;
  onChange: (next: PleatedSkirtInput) => void;
  sectionOpen: { measures: boolean; skirt: boolean; waistband: boolean };
  onSectionToggle: (key: 'measures' | 'skirt' | 'waistband') => void;
}

export function PleatedSkirtForm({
  input,
  errors,
  result,
  onChange,
  sectionOpen,
  onSectionToggle,
}: PleatedSkirtFormProps) {
  const set = (patch: Partial<PleatedSkirtInput>) =>
    onChange({ ...input, ...patch });

  const switchUnit = (next: LengthUnit) => {
    if (next === input.unit) return;
    const fields: (keyof PleatedSkirtInput)[] = [
      'waist',
      'skirtLength',
      'seamAllowance',
      'hemAllowance',
      'pleatWidth',
      'foldDepth',
      'waistbandThickness',
      'closureOverlap',
      'availableFabricWidth',
    ];
    const patch: Partial<PleatedSkirtInput> = { unit: next };
    for (const key of fields) {
      const raw = String(input[key] ?? '').trim();
      if (!raw) continue;
      const n = Number(raw.replace(/,/g, ''));
      if (!Number.isFinite(n)) continue;
      patch[key] = String(
        Number(convertLength(n, input.unit, next).toFixed(4)),
      ) as never;
    }
    // Preset fabric width stored as display value — convert if not custom path
    if (!input.useCustomFabricWidth && input.availableFabricWidth) {
      const cm = Number(input.availableFabricWidth);
      // presets are entered in current unit after conversion above
      if (Number.isFinite(cm)) {
        // already converted in loop
      }
    }
    set(patch);
  };

  const setFabricPresetCm = (cm: number) => {
    set({
      useCustomFabricWidth: false,
      availableFabricWidth: String(
        Number(convertCmToLength(cm, input.unit).toFixed(4)),
      ),
    });
  };

  const dash = '—';
  const u = input.unit;

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Cutting dimensions for knife or box pleats. Flat width = W + 2ND (full
        depth when D = visible width → classic 3:1). Seam allowance Sa applies
        per edge — skirt width adds 2Sa for one joining seam.
      </p>

      <div>
        <label htmlFor="ps-unit" className={labelClass}>
          Units
        </label>
        <select
          id="ps-unit"
          className={`${selectClass} max-w-[140px]`}
          value={input.unit}
          onChange={(e) => switchUnit(e.target.value as LengthUnit)}
        >
          {LENGTH_UNITS.map((unit) => (
            <option key={unit} value={unit}>
              {LENGTH_UNIT_LABELS[unit]}
            </option>
          ))}
        </select>
      </div>

      <PleatedSkirtDiagram
        pleatType={input.pleatType}
        waistLabel={
          result
            ? formatMeasurement(
                result.adjustedPleatWidthCm * result.numberOfPleats,
                u,
              )
            : input.waist
              ? `${input.waist} ${u}`
              : dash
        }
        lengthLabel={
          input.skirtLength ? `${input.skirtLength} ${u}` : dash
        }
        pleatWidthLabel={
          result
            ? formatMeasurement(result.adjustedPleatWidthCm, u)
            : input.pleatWidth
              ? `${input.pleatWidth} ${u}`
              : dash
        }
        fabricWidthLabel={
          result ? formatMeasurement(result.skirtFabricWidthCm, u) : dash
        }
        wbLengthLabel={
          result ? formatMeasurement(result.waistbandFabricLengthCm, u) : dash
        }
        wbWidthLabel={
          result ? formatMeasurement(result.waistbandFabricWidthCm, u) : dash
        }
      />

      <Section
        title="Skirt Measurements"
        open={sectionOpen.measures}
        onToggle={() => onSectionToggle('measures')}
      >
        <div>
          <label htmlFor="ps-waist" className={labelClass}>
            Waist
            <InfoTooltip
              label="Waist"
              text="Measure around the waist where the finished skirt waistband will sit."
            />
          </label>
          <FieldShell error={errors.waist}>
            <input
              id="ps-waist"
              className={inputClass}
              inputMode="decimal"
              value={input.waist}
              aria-invalid={Boolean(errors.waist)}
              onChange={(e) => set({ waist: e.target.value })}
            />
            <span className="pr-3 text-xs text-muted-foreground">{u}</span>
          </FieldShell>
          {errors.waist ? (
            <p className="mt-1 text-xs text-rose-600">{errors.waist}</p>
          ) : (
            <p className="mt-1 text-xs text-muted-foreground">
              Measure where the finished waistband will sit.
            </p>
          )}
        </div>

        <div>
          <label htmlFor="ps-length" className={labelClass}>
            Skirt length
            <InfoTooltip
              label="Skirt length"
              text="From desired waistband position to finished hem."
            />
          </label>
          <FieldShell error={errors.skirtLength}>
            <input
              id="ps-length"
              className={inputClass}
              inputMode="decimal"
              value={input.skirtLength}
              aria-invalid={Boolean(errors.skirtLength)}
              onChange={(e) => set({ skirtLength: e.target.value })}
            />
            <span className="pr-3 text-xs text-muted-foreground">{u}</span>
          </FieldShell>
          {errors.skirtLength ? (
            <p className="mt-1 text-xs text-rose-600">{errors.skirtLength}</p>
          ) : (
            <p className="mt-1 text-xs text-muted-foreground">
              Waistband position to finished hem.
            </p>
          )}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="ps-seam" className={labelClass}>
              Seam allowance
              <InfoTooltip
                label="Seam allowance"
                text="Per edge (Sa). Skirt cutting width adds 2Sa for one joining seam. Waistband ends and long edges each use Sa."
              />
            </label>
            <FieldShell error={errors.seamAllowance}>
              <input
                id="ps-seam"
                className={inputClass}
                inputMode="decimal"
                value={input.seamAllowance}
                aria-invalid={Boolean(errors.seamAllowance)}
                onChange={(e) => set({ seamAllowance: e.target.value })}
              />
              <span className="pr-3 text-xs text-muted-foreground">{u}</span>
            </FieldShell>
            {errors.seamAllowance ? (
              <p className="mt-1 text-xs text-rose-600">{errors.seamAllowance}</p>
            ) : (
              <p className="mt-1 text-xs text-muted-foreground">Per edge (Sa).</p>
            )}
          </div>
          <div>
            <label htmlFor="ps-hem" className={labelClass}>
              Hem allowance
            </label>
            <FieldShell error={errors.hemAllowance}>
              <input
                id="ps-hem"
                className={inputClass}
                inputMode="decimal"
                value={input.hemAllowance}
                aria-invalid={Boolean(errors.hemAllowance)}
                onChange={(e) => set({ hemAllowance: e.target.value })}
              />
              <span className="pr-3 text-xs text-muted-foreground">{u}</span>
            </FieldShell>
            {errors.hemAllowance ? (
              <p className="mt-1 text-xs text-rose-600">{errors.hemAllowance}</p>
            ) : null}
          </div>
        </div>
      </Section>

      <Section
        title="Fabric for the Skirt"
        open={sectionOpen.skirt}
        onToggle={() => onSectionToggle('skirt')}
      >
        <fieldset>
          <legend className={labelClass}>Pleat type</legend>
          <div className="flex flex-wrap gap-2">
            {(['knife', 'box'] as const).map((t) => (
              <label
                key={t}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                  input.pleatType === t
                    ? 'border-primary bg-primary/5 text-accent'
                    : 'border-border bg-white text-muted-foreground'
                }`}
              >
                <input
                  type="radio"
                  name="pleat-type"
                  checked={input.pleatType === t}
                  onChange={() => set({ pleatType: t as PleatType })}
                  className="accent-primary"
                />
                {PLEAT_TYPE_LABELS[t]}
              </label>
            ))}
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Knife folds one way; box folds symmetrically. Both use U = 2D take-up
            in this model.
          </p>
        </fieldset>

        <div>
          <label htmlFor="ps-pleat-w" className={labelClass}>
            Pleat width
            <InfoTooltip
              label="Pleat width"
              text="Visible width of each finished pleat at the waist."
            />
          </label>
          <FieldShell error={errors.pleatWidth}>
            <input
              id="ps-pleat-w"
              className={inputClass}
              inputMode="decimal"
              value={input.pleatWidth}
              aria-invalid={Boolean(errors.pleatWidth)}
              onChange={(e) => set({ pleatWidth: e.target.value })}
            />
            <span className="pr-3 text-xs text-muted-foreground">{u}</span>
          </FieldShell>
          {errors.pleatWidth ? (
            <p className="mt-1 text-xs text-rose-600">{errors.pleatWidth}</p>
          ) : (
            <p className="mt-1 text-xs text-muted-foreground">
              Visible width at the waist. Count N = round(W/P); width adjusts to
              W/N.
            </p>
          )}
        </div>

        <div>
          <label htmlFor="ps-fold" className={labelClass}>
            Fold depth (optional)
            <InfoTooltip
              label="Fold depth"
              text="Depth of each fold face. Empty = full-depth (D = adjusted pleat width)."
            />
          </label>
          <FieldShell error={errors.foldDepth}>
            <input
              id="ps-fold"
              className={inputClass}
              inputMode="decimal"
              value={input.foldDepth}
              placeholder="= pleat width"
              aria-invalid={Boolean(errors.foldDepth)}
              onChange={(e) => set({ foldDepth: e.target.value })}
            />
            <span className="pr-3 text-xs text-muted-foreground">{u}</span>
          </FieldShell>
          {errors.foldDepth ? (
            <p className="mt-1 text-xs text-rose-600">{errors.foldDepth}</p>
          ) : (
            <p className="mt-1 text-xs text-muted-foreground">
              Leave blank for full-depth folds (3:1 fabric when D = P′).
            </p>
          )}
        </div>

        <label className="inline-flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.showPanels}
            onChange={(e) => set({ showPanels: e.target.checked })}
          />
          Estimate panels from available fabric width
        </label>

        {input.showPanels ? (
          <div className="space-y-2">
            <div className="flex flex-wrap gap-1.5">
              {FABRIC_WIDTH_PRESETS_CM.map((cm) => (
                <button
                  key={cm}
                  type="button"
                  onClick={() => setFabricPresetCm(cm)}
                  className="rounded-md border border-border bg-white px-2 py-1 text-xs font-medium text-accent hover:bg-muted/30"
                >
                  {cm} cm
                </button>
              ))}
              <button
                type="button"
                onClick={() => set({ useCustomFabricWidth: true })}
                className="rounded-md border border-border bg-white px-2 py-1 text-xs font-medium text-accent hover:bg-muted/30"
              >
                Custom
              </button>
            </div>
            <div>
              <label htmlFor="ps-fabric-w" className={labelClass}>
                Available fabric width
              </label>
              <FieldShell error={errors.availableFabricWidth}>
                <input
                  id="ps-fabric-w"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.availableFabricWidth}
                  aria-invalid={Boolean(errors.availableFabricWidth)}
                  onChange={(e) =>
                    set({
                      availableFabricWidth: e.target.value,
                      useCustomFabricWidth: true,
                    })
                  }
                />
                <span className="pr-3 text-xs text-muted-foreground">{u}</span>
              </FieldShell>
              {errors.availableFabricWidth ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.availableFabricWidth}
                </p>
              ) : (
                <p className="mt-1 text-xs text-muted-foreground">
                  Basic panel estimate only — not a full pattern layout.
                </p>
              )}
            </div>
          </div>
        ) : null}
      </Section>

      <Section
        title="Fabric for the Waistband"
        open={sectionOpen.waistband}
        onToggle={() => onSectionToggle('waistband')}
      >
        <div>
          <label htmlFor="ps-wb-thick" className={labelClass}>
            Waistband thickness
            <InfoTooltip
              label="Waistband thickness"
              text="Finished vertical height of the waistband."
            />
          </label>
          <FieldShell error={errors.waistbandThickness}>
            <input
              id="ps-wb-thick"
              className={inputClass}
              inputMode="decimal"
              value={input.waistbandThickness}
              aria-invalid={Boolean(errors.waistbandThickness)}
              onChange={(e) => set({ waistbandThickness: e.target.value })}
            />
            <span className="pr-3 text-xs text-muted-foreground">{u}</span>
          </FieldShell>
          {errors.waistbandThickness ? (
            <p className="mt-1 text-xs text-rose-600">
              {errors.waistbandThickness}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="ps-wb-const" className={labelClass}>
            Construction
          </label>
          <select
            id="ps-wb-const"
            className={selectClass}
            value={input.waistbandConstruction}
            onChange={(e) =>
              set({
                waistbandConstruction: e.target
                  .value as WaistbandConstruction,
              })
            }
          >
            {(Object.keys(WAISTBAND_LABELS) as WaistbandConstruction[]).map(
              (k) => (
                <option key={k} value={k}>
                  {WAISTBAND_LABELS[k]}
                </option>
              ),
            )}
          </select>
        </div>

        <div>
          <label htmlFor="ps-overlap" className={labelClass}>
            Closure overlap
          </label>
          <FieldShell error={errors.closureOverlap}>
            <input
              id="ps-overlap"
              className={inputClass}
              inputMode="decimal"
              value={input.closureOverlap}
              aria-invalid={Boolean(errors.closureOverlap)}
              onChange={(e) => set({ closureOverlap: e.target.value })}
            />
            <span className="pr-3 text-xs text-muted-foreground">{u}</span>
          </FieldShell>
          {errors.closureOverlap ? (
            <p className="mt-1 text-xs text-rose-600">{errors.closureOverlap}</p>
          ) : (
            <p className="mt-1 text-xs text-muted-foreground">
              Extra length for buttons/hooks; 0 if none.
            </p>
          )}
        </div>
      </Section>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </form>
  );
}
