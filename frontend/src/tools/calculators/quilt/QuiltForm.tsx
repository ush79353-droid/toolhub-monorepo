'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  convertCmToLength,
  convertLength,
  formatMeasurement,
} from './calculation';
import { QuiltDiagram } from './QuiltDiagram';
import {
  BOLT_WIDTH_PRESETS_IN,
  FABRIC_TYPE_LABELS,
  INCREMENT_LABELS,
  LENGTH_UNIT_LABELS,
  LENGTH_UNITS,
  ORIENTATION_LABELS,
  QUILT_PRESETS,
  type LengthUnit,
  type PurchaseIncrement,
  type QuiltFabricOrientation,
  type QuiltFabricType,
  type QuiltFieldErrors,
  type QuiltInput,
  type QuiltResult,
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

interface QuiltFormProps {
  input: QuiltInput;
  errors: QuiltFieldErrors;
  result: QuiltResult | null;
  onChange: (next: QuiltInput) => void;
  sectionOpen: { type: boolean; dims: boolean; other: boolean };
  onSectionToggle: (key: 'type' | 'dims' | 'other') => void;
}

export function QuiltForm({
  input,
  errors,
  result,
  onChange,
  sectionOpen,
  onSectionToggle,
}: QuiltFormProps) {
  const set = (patch: Partial<QuiltInput>) =>
    onChange({ ...input, ...patch });
  const u = input.unit;
  const dash = '—';

  const switchUnit = (next: LengthUnit) => {
    if (next === input.unit) return;
    const fields: (keyof QuiltInput)[] = [
      'quiltWidth',
      'quiltLength',
      'boltWidth',
      'additionalOverhang',
      'panelSeamAllowance',
    ];
    const patch: Partial<QuiltInput> = { unit: next };
    for (const key of fields) {
      const raw = String(input[key] ?? '').trim();
      if (!raw) continue;
      const n = Number(raw.replace(/,/g, ''));
      if (!Number.isFinite(n)) continue;
      patch[key] = String(
        Number(convertLength(n, input.unit, next).toFixed(4)),
      ) as never;
    }
    set(patch);
  };

  const applyPreset = (widthIn: number, lengthIn: number) => {
    set({
      quiltWidth: String(
        Number(convertCmToLength(widthIn * 2.54, input.unit).toFixed(2)),
      ),
      quiltLength: String(
        Number(convertCmToLength(lengthIn * 2.54, input.unit).toFixed(2)),
      ),
    });
  };

  const applyBoltPresetIn = (inches: number) => {
    set({
      boltWidth: String(
        Number(convertCmToLength(inches * 2.54, input.unit).toFixed(4)),
      ),
    });
  };

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Overhang is per side (adds 2O to each dimension). Backing panels use seam
        loss T = 2S; batting strips are an abutting estimate (T = 0).
      </p>

      <div>
        <label htmlFor="qc-unit" className={labelClass}>
          Units
        </label>
        <select
          id="qc-unit"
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

      <div className="flex flex-wrap gap-1.5">
        {QUILT_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => applyPreset(p.widthIn, p.lengthIn)}
            className="rounded-md border border-border bg-white px-2 py-1 text-xs font-medium text-accent hover:bg-muted/30"
          >
            {p.label}
          </button>
        ))}
      </div>

      <QuiltDiagram
        fabricType={input.fabricType}
        panelCount={result?.panelCount ?? 1}
        quiltLabel={
          result
            ? `${formatMeasurement(result.quiltWidthCm, u)} × ${formatMeasurement(result.quiltLengthCm, u)}`
            : dash
        }
        layerLabel={
          result
            ? `${formatMeasurement(result.requiredWidthCm, u)} × ${formatMeasurement(result.requiredLengthCm, u)}`
            : dash
        }
        overhangLabel={
          result
            ? formatMeasurement(result.overhangCm, u)
            : input.additionalOverhang
              ? `${input.additionalOverhang} ${u}`
              : dash
        }
        boltLabel={
          result
            ? formatMeasurement(result.boltWidthCm, u)
            : input.boltWidth
              ? `${input.boltWidth} ${u}`
              : dash
        }
      />

      <Section
        title="Fabric Needed For"
        open={sectionOpen.type}
        onToggle={() => onSectionToggle('type')}
      >
        <fieldset>
          <legend className={labelClass}>Fabric needed for</legend>
          <div className="flex flex-wrap gap-2">
            {(['backing', 'batting'] as const).map((t) => (
              <label
                key={t}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                  input.fabricType === t
                    ? 'border-primary bg-primary/5 text-accent'
                    : 'border-border bg-white text-muted-foreground'
                }`}
              >
                <input
                  type="radio"
                  name="fabric-type"
                  checked={input.fabricType === t}
                  onChange={() => set({ fabricType: t as QuiltFabricType })}
                  className="accent-primary"
                />
                {FABRIC_TYPE_LABELS[t]}
              </label>
            ))}
          </div>
        </fieldset>
      </Section>

      <Section
        title="Quilt Top Dimensions"
        open={sectionOpen.dims}
        onToggle={() => onSectionToggle('dims')}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="qc-width" className={labelClass}>
              Width
              <InfoTooltip
                label="Width"
                text="Enter the finished width of your quilt top."
              />
            </label>
            <FieldShell error={errors.quiltWidth}>
              <input
                id="qc-width"
                className={inputClass}
                inputMode="decimal"
                value={input.quiltWidth}
                aria-invalid={Boolean(errors.quiltWidth)}
                onChange={(e) => set({ quiltWidth: e.target.value })}
              />
              <span className="pr-3 text-xs text-muted-foreground">{u}</span>
            </FieldShell>
            {errors.quiltWidth ? (
              <p className="mt-1 text-xs text-rose-600">{errors.quiltWidth}</p>
            ) : (
              <p className="mt-1 text-xs text-muted-foreground">
                Finished quilt top width.
              </p>
            )}
          </div>
          <div>
            <label htmlFor="qc-length" className={labelClass}>
              Length
              <InfoTooltip
                label="Length"
                text="Enter the finished length of your quilt top."
              />
            </label>
            <FieldShell error={errors.quiltLength}>
              <input
                id="qc-length"
                className={inputClass}
                inputMode="decimal"
                value={input.quiltLength}
                aria-invalid={Boolean(errors.quiltLength)}
                onChange={(e) => set({ quiltLength: e.target.value })}
              />
              <span className="pr-3 text-xs text-muted-foreground">{u}</span>
            </FieldShell>
            {errors.quiltLength ? (
              <p className="mt-1 text-xs text-rose-600">{errors.quiltLength}</p>
            ) : (
              <p className="mt-1 text-xs text-muted-foreground">
                Finished quilt top length.
              </p>
            )}
          </div>
        </div>
      </Section>

      <Section
        title="Other Details"
        open={sectionOpen.other}
        onToggle={() => onSectionToggle('other')}
      >
        <div>
          <label htmlFor="qc-bolt" className={labelClass}>
            Bolt of fabric width
            <InfoTooltip
              label="Bolt width"
              text="Usable width of backing fabric or batting roll — not always the nominal label width."
            />
          </label>
          <div className="mb-2 flex flex-wrap gap-1.5">
            {BOLT_WIDTH_PRESETS_IN.map((inches) => (
              <button
                key={inches}
                type="button"
                onClick={() => applyBoltPresetIn(inches)}
                className="rounded-md border border-border bg-white px-2 py-1 text-xs font-medium text-accent hover:bg-muted/30"
              >
                {inches}&quot;
              </button>
            ))}
          </div>
          <FieldShell error={errors.boltWidth}>
            <input
              id="qc-bolt"
              className={inputClass}
              inputMode="decimal"
              value={input.boltWidth}
              aria-invalid={Boolean(errors.boltWidth)}
              onChange={(e) => set({ boltWidth: e.target.value })}
            />
            <span className="pr-3 text-xs text-muted-foreground">{u}</span>
          </FieldShell>
          {errors.boltWidth ? (
            <p className="mt-1 text-xs text-rose-600">{errors.boltWidth}</p>
          ) : (
            <p className="mt-1 text-xs text-muted-foreground">
              Usable width of backing or batting roll.
            </p>
          )}
        </div>

        <fieldset>
          <legend className={labelClass}>Fabric orientation</legend>
          <div className="flex flex-wrap gap-2">
            {(
              ['non-directional', 'directional'] as const
            ).map((o) => (
              <label
                key={o}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                  input.fabricOrientation === o
                    ? 'border-primary bg-primary/5 text-accent'
                    : 'border-border bg-white text-muted-foreground'
                }`}
              >
                <input
                  type="radio"
                  name="orientation"
                  checked={input.fabricOrientation === o}
                  onChange={() =>
                    set({ fabricOrientation: o as QuiltFabricOrientation })
                  }
                  className="accent-primary"
                />
                {ORIENTATION_LABELS[o]}
              </label>
            ))}
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Non-directional may rotate panels 90° to reduce yardage. Directional
            keeps print/grain along the quilt length.
          </p>
        </fieldset>

        <div>
          <label htmlFor="qc-overhang" className={labelClass}>
            Additional overhang
            <InfoTooltip
              label="Overhang"
              text="Extra fabric beyond each edge of the quilt (per side). 10 cm → +20 cm on width and length."
            />
          </label>
          <FieldShell error={errors.additionalOverhang}>
            <input
              id="qc-overhang"
              className={inputClass}
              inputMode="decimal"
              value={input.additionalOverhang}
              aria-invalid={Boolean(errors.additionalOverhang)}
              onChange={(e) => set({ additionalOverhang: e.target.value })}
            />
            <span className="pr-3 text-xs text-muted-foreground">{u}</span>
          </FieldShell>
          {errors.additionalOverhang ? (
            <p className="mt-1 text-xs text-rose-600">
              {errors.additionalOverhang}
            </p>
          ) : (
            <p className="mt-1 text-xs text-muted-foreground">
              Per side beyond the quilt top.
            </p>
          )}
        </div>

        <label className="inline-flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.showAdvanced}
            onChange={(e) => set({ showAdvanced: e.target.checked })}
          />
          Advanced (seam allowance &amp; purchase rounding)
        </label>

        {input.showAdvanced ? (
          <>
            <div>
              <label htmlFor="qc-seam" className={labelClass}>
                Panel seam allowance
              </label>
              <FieldShell error={errors.panelSeamAllowance}>
                <input
                  id="qc-seam"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.panelSeamAllowance}
                  aria-invalid={Boolean(errors.panelSeamAllowance)}
                  onChange={(e) =>
                    set({ panelSeamAllowance: e.target.value })
                  }
                />
                <span className="pr-3 text-xs text-muted-foreground">{u}</span>
              </FieldShell>
              {errors.panelSeamAllowance ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.panelSeamAllowance}
                </p>
              ) : (
                <p className="mt-1 text-xs text-muted-foreground">
                  Per joined edge for backing (T = 2S). Ignored for batting
                  take-up.
                </p>
              )}
            </div>
            <div>
              <label htmlFor="qc-inc" className={labelClass}>
                Purchase increment
              </label>
              <select
                id="qc-inc"
                className={selectClass}
                value={input.purchaseIncrement}
                onChange={(e) =>
                  set({
                    purchaseIncrement: e.target.value as PurchaseIncrement,
                  })
                }
              >
                {(Object.keys(INCREMENT_LABELS) as PurchaseIncrement[]).map(
                  (k) => (
                    <option key={k} value={k}>
                      {INCREMENT_LABELS[k]}
                    </option>
                  ),
                )}
              </select>
            </div>
          </>
        ) : null}
      </Section>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </form>
  );
}
