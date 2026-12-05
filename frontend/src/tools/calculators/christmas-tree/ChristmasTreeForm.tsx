'use client';

import type { ReactNode } from 'react';
import { formatNumber, fromMeters, toMeters } from './calculation';
import { ChristmasTreePreview } from './ChristmasTreePreview';
import {
  BAUBLE_DENSITY_PRESETS,
  GUIDANCE_NOTE,
  LENGTH_UNITS,
  type BaubleDensityPreset,
  type ChristmasTreeFieldErrors,
  type ChristmasTreeInput,
  type ChristmasTreeResult,
  type LengthUnit,
  type StrandMode,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'rounded-lg border border-border bg-muted/30 px-3 py-2.5 text-sm text-accent';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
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
        <div className="space-y-3 border-t border-border px-3 py-3">
          {children}
        </div>
      ) : null}
    </div>
  );
}

interface Props {
  input: ChristmasTreeInput;
  errors: ChristmasTreeFieldErrors;
  result: ChristmasTreeResult | null;
  sectionOpen: {
    dimensions: boolean;
    strands: boolean;
    baubles: boolean;
    preview: boolean;
    results: boolean;
  };
  onChange: (next: ChristmasTreeInput) => void;
  onSectionToggle: (
    key: 'dimensions' | 'strands' | 'baubles' | 'preview' | 'results'
  ) => void;
}

export function ChristmasTreeForm({
  input,
  errors,
  result,
  sectionOpen,
  onChange,
  onSectionToggle,
}: Props) {
  const set = (patch: Partial<ChristmasTreeInput>) =>
    onChange({ ...input, ...patch });

  const changeLengthUnit = (next: LengthUnit) => {
    if (next === input.lengthUnit) return;
    const convertField = (raw: string) => {
      const n = Number(raw.trim().replace(/,/g, ''));
      if (!Number.isFinite(n) || raw.trim() === '') return raw;
      return String(
        Number(fromMeters(toMeters(n, input.lengthUnit), next).toFixed(2))
      );
    };
    set({
      lengthUnit: next,
      height: convertField(input.height),
      diameter: convertField(input.diameter),
    });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <Section
        title="Tree dimensions"
        open={sectionOpen.dimensions}
        onToggle={() => onSectionToggle('dimensions')}
      >
        <div>
          <label className={labelClass} htmlFor="ct-unit">
            Measurement unit
          </label>
          <select
            id="ct-unit"
            className={selectClass}
            value={input.lengthUnit}
            onChange={(e) => changeLengthUnit(e.target.value as LengthUnit)}
          >
            {LENGTH_UNITS.map((u) => (
              <option key={u.value} value={u.value}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="ct-height">
            Height of foliage
            <span
              className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-border text-[10px] text-muted-foreground"
              title="Vertical distance from the tip to the bottom of the foliage (not including the stand/trunk below branches)."
            >
              i
            </span>
          </label>
          <input
            id="ct-height"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.height}
            onChange={(e) => set({ height: e.target.value })}
            aria-invalid={Boolean(errors.height)}
          />
          <FieldError message={errors.height} />
        </div>
        <div>
          <label className={labelClass} htmlFor="ct-diameter">
            Bottom diameter of foliage
            <span
              className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-border text-[10px] text-muted-foreground"
              title="Width across the lowest part of the foliage (full diameter)."
            >
              i
            </span>
          </label>
          <input
            id="ct-diameter"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.diameter}
            onChange={(e) => set({ diameter: e.target.value })}
            aria-invalid={Boolean(errors.diameter)}
          />
          <FieldError message={errors.diameter} />
        </div>
      </Section>

      <Section
        title="Lights / ribbons (strand)"
        open={sectionOpen.strands}
        onToggle={() => onSectionToggle('strands')}
      >
        <fieldset>
          <legend className={labelClass}>What do you want to calculate?</legend>
          <div className="flex flex-wrap gap-4 text-sm text-accent">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="ct-strand-mode"
                checked={input.strandMode === 'rotations'}
                onChange={() =>
                  set({ strandMode: 'rotations' satisfies StrandMode })
                }
              />
              Rotations around the tree
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="ct-strand-mode"
                checked={input.strandMode === 'spacing'}
                onChange={() => set({ strandMode: 'spacing' })}
              />
              Strand spacing
            </label>
          </div>
        </fieldset>
        {input.strandMode === 'rotations' ? (
          <div>
            <label className={labelClass} htmlFor="ct-rotations">
              Rotations around the tree
            </label>
            <input
              id="ct-rotations"
              type="text"
              inputMode="decimal"
              className={inputClass}
              value={input.rotations}
              onChange={(e) => set({ rotations: e.target.value })}
              aria-invalid={Boolean(errors.rotations)}
            />
            <p className="mt-1 text-xs text-muted-foreground">
              How many times lights or ribbon wrap from base toward the tip
              (conical helix).
            </p>
            <FieldError message={errors.rotations} />
          </div>
        ) : (
          <div>
            <label className={labelClass} htmlFor="ct-spacing">
              Strand spacing
            </label>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_5.5rem]">
              <input
                id="ct-spacing"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={input.strandSpacing}
                onChange={(e) => set({ strandSpacing: e.target.value })}
                aria-invalid={Boolean(errors.strandSpacing)}
              />
              <select
                className={selectClass}
                value={input.spacingUnit}
                aria-label="Spacing unit"
                onChange={(e) =>
                  set({ spacingUnit: e.target.value as LengthUnit })
                }
              >
                {LENGTH_UNITS.map((u) => (
                  <option key={u.value} value={u.value}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Approximate vertical distance between consecutive wraps.
            </p>
            <FieldError message={errors.strandSpacing} />
          </div>
        )}
      </Section>

      <Section
        title="Baubles / ornaments"
        open={sectionOpen.baubles}
        onToggle={() => onSectionToggle('baubles')}
      >
        <div>
          <label className={labelClass} htmlFor="ct-bauble-d">
            Bauble diameter
          </label>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_5.5rem]">
            <input
              id="ct-bauble-d"
              type="text"
              inputMode="decimal"
              className={inputClass}
              value={input.baubleDiameter}
              onChange={(e) => set({ baubleDiameter: e.target.value })}
              aria-invalid={Boolean(errors.baubleDiameter)}
            />
            <select
              className={selectClass}
              value={input.baubleDiameterUnit}
              aria-label="Bauble diameter unit"
              onChange={(e) =>
                set({ baubleDiameterUnit: e.target.value as LengthUnit })
              }
            >
              {LENGTH_UNITS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.baubleDiameter} />
        </div>
        <div>
          <label className={labelClass} htmlFor="ct-density">
            Bauble density
          </label>
          <select
            id="ct-density"
            className={selectClass}
            value={input.baubleDensity}
            onChange={(e) =>
              set({
                baubleDensity: e.target.value as BaubleDensityPreset,
              })
            }
          >
            {BAUBLE_DENSITY_PRESETS.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
                {p.perM2 != null ? ` (~${p.perM2}/m²)` : ''}
              </option>
            ))}
          </select>
        </div>
        {input.baubleDensity === 'custom' ? (
          <div>
            <label className={labelClass} htmlFor="ct-bauble-n">
              Number of baubles
            </label>
            <input
              id="ct-bauble-n"
              type="text"
              inputMode="decimal"
              className={inputClass}
              value={input.customBaubleCount}
              onChange={(e) => set({ customBaubleCount: e.target.value })}
              aria-invalid={Boolean(errors.customBaubleCount)}
            />
            <FieldError message={errors.customBaubleCount} />
          </div>
        ) : null}
      </Section>

      <Section
        title="Tree preview"
        open={sectionOpen.preview}
        onToggle={() => onSectionToggle('preview')}
      >
        <ChristmasTreePreview result={result} />
        <p className="text-xs text-muted-foreground">
          Illustrative only—does not replace the numerical estimates below.
        </p>
      </Section>

      <Section
        title="Decoration estimates"
        open={sectionOpen.results}
        onToggle={() => onSectionToggle('results')}
      >
        {result ? (
          <div className="space-y-3">
            <div className={outClass}>
              <p className="text-xs text-muted-foreground">
                Strand length (lights or ribbons)
              </p>
              <p className="mt-0.5 text-lg font-semibold tabular-nums text-primary">
                {result.strandLengthFormatted}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {formatNumber(result.rotations)} rotations · spacing ≈{' '}
                {result.strandSpacingFormatted}
              </p>
            </div>
            <div className={outClass}>
              <p className="text-xs text-muted-foreground">Baubles / ornaments</p>
              <p className="mt-0.5 text-lg font-semibold tabular-nums text-primary">
                ≈ {result.baubleCount}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {result.baubleSummary}
              </p>
            </div>
            <div className={outClass}>
              <p className="text-xs text-muted-foreground">Tree model</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Height {result.heightFormatted} · diameter{' '}
                {result.diameterFormatted}
              </p>
              <p className="text-xs text-muted-foreground">
                Lateral area ≈ {result.lateralAreaFormatted} · cone volume ≈{' '}
                {result.coneVolumeFormatted}
              </p>
            </div>
          </div>
        ) : (
          <div className={outClass}>
            <p className="text-sm text-muted-foreground">
              Enter tree dimensions and decoration preferences to see estimates.
            </p>
          </div>
        )}
      </Section>
    </div>
  );
}
