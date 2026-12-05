'use client';

import { AquariumDiagram } from './AquariumDiagram';
import { reexpressLength } from './calculation';
import {
  GUIDANCE_NOTE,
  LENGTH_UNITS,
  LENGTH_UNIT_LABELS,
  SHAPE_OPTIONS,
  VOLUME_UNITS,
  type AquariumFieldErrors,
  type AquariumInput,
  type AquariumResult,
  type AquariumShape,
  type LengthUnit,
  type VolumeUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const outClass =
  'min-h-11 w-full rounded-lg border border-border bg-muted/30 px-3 py-2 text-lg font-semibold tabular-nums text-accent';

interface Props {
  input: AquariumInput;
  errors: AquariumFieldErrors;
  result: AquariumResult | null;
  onChange: (next: AquariumInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function formatLen(n: number): string {
  const r = Math.round(n * 1e6) / 1e6;
  if (Number.isInteger(r)) return String(r);
  return String(r);
}

function DimField({
  id,
  label,
  value,
  unit,
  error,
  onValue,
}: {
  id: string;
  label: string;
  value: string;
  unit: LengthUnit;
  error?: string;
  onValue: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div
        className={`flex overflow-hidden rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
          error ? 'border-rose-400' : ''
        }`}
      >
        <input
          id={id}
          type="text"
          inputMode="decimal"
          className={inputClass}
          value={value}
          onChange={(e) => onValue(e.target.value)}
          aria-invalid={Boolean(error)}
        />
        <span className="flex h-11 shrink-0 items-center border-l border-border bg-muted/30 px-3 text-sm text-muted-foreground">
          {LENGTH_UNIT_LABELS[unit]}
        </span>
      </div>
      <FieldError message={error} />
    </div>
  );
}

export function AquariumForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<AquariumInput>) =>
    onChange({ ...input, ...patch });

  const setLengthUnit = (next: LengthUnit) => {
    if (next === input.lengthUnit) return;
    const keys = [
      'length',
      'width',
      'height',
      'side',
      'radius',
      'bowDepth',
      'cornerRadius',
    ] as const;
    const patch: Partial<AquariumInput> = { lengthUnit: next };
    for (const key of keys) {
      const raw = input[key].trim();
      const n = Number(raw);
      if (raw && Number.isFinite(n) && n > 0) {
        patch[key] = formatLen(reexpressLength(n, input.lengthUnit, next));
      }
    }
    set(patch);
  };

  const shape = input.shape;

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Tank shape</h3>
        <div className="mt-3">
          <AquariumDiagram shape={shape} />
        </div>
        <label className={`${labelClass} mt-3`} htmlFor="aq-shape">
          Shape
        </label>
        <select
          id="aq-shape"
          className={selectClass}
          value={shape}
          onChange={(e) => set({ shape: e.target.value as AquariumShape })}
        >
          {SHAPE_OPTIONS.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
        <p className="mt-2 text-xs text-muted-foreground">
          {SHAPE_OPTIONS.find((s) => s.id === shape)?.description}
        </p>
      </div>

      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Dimensions</h3>
        <div className="mt-3">
          <label className={labelClass} htmlFor="aq-len-unit">
            Length unit
          </label>
          <select
            id="aq-len-unit"
            className={selectClass}
            value={input.lengthUnit}
            onChange={(e) => setLengthUnit(e.target.value as LengthUnit)}
          >
            {LENGTH_UNITS.map((u) => (
              <option key={u} value={u}>
                {LENGTH_UNIT_LABELS[u]}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-3 space-y-3">
          {shape === 'rectangular' || shape === 'bow-front' ? (
            <>
              <DimField
                id="aq-length"
                label="Length"
                value={input.length}
                unit={input.lengthUnit}
                error={errors.length}
                onValue={(length) => set({ length })}
              />
              <DimField
                id="aq-width"
                label="Width (depth)"
                value={input.width}
                unit={input.lengthUnit}
                error={errors.width}
                onValue={(width) => set({ width })}
              />
              <DimField
                id="aq-height"
                label="Height"
                value={input.height}
                unit={input.lengthUnit}
                error={errors.height}
                onValue={(height) => set({ height })}
              />
              {shape === 'bow-front' ? (
                <DimField
                  id="aq-bow"
                  label="Bow depth (sagitta)"
                  value={input.bowDepth}
                  unit={input.lengthUnit}
                  error={errors.bowDepth}
                  onValue={(bowDepth) => set({ bowDepth })}
                />
              ) : null}
            </>
          ) : null}

          {shape === 'cube' ? (
            <DimField
              id="aq-side"
              label="Side length"
              value={input.side}
              unit={input.lengthUnit}
              error={errors.side}
              onValue={(side) => set({ side })}
            />
          ) : null}

          {shape === 'cylinder' ||
          shape === 'half-cylinder' ||
          shape === 'quarter-cylinder' ? (
            <>
              <DimField
                id="aq-radius"
                label="Radius"
                value={input.radius}
                unit={input.lengthUnit}
                error={errors.radius}
                onValue={(radius) => set({ radius })}
              />
              <DimField
                id="aq-cyl-h"
                label="Height"
                value={input.height}
                unit={input.lengthUnit}
                error={errors.height}
                onValue={(height) => set({ height })}
              />
            </>
          ) : null}

          {shape === 'corner-bow-front' ? (
            <>
              <DimField
                id="aq-corner-r"
                label="Corner radius"
                value={input.cornerRadius}
                unit={input.lengthUnit}
                error={errors.cornerRadius}
                onValue={(cornerRadius) => set({ cornerRadius })}
              />
              <DimField
                id="aq-corner-h"
                label="Height"
                value={input.height}
                unit={input.lengthUnit}
                error={errors.height}
                onValue={(height) => set({ height })}
              />
            </>
          ) : null}
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Volume</h3>
        <div className="mt-3">
          <label className={labelClass} htmlFor="aq-vol-unit">
            Output unit
          </label>
          <select
            id="aq-vol-unit"
            className={selectClass}
            value={input.volumeUnit}
            onChange={(e) =>
              set({ volumeUnit: e.target.value as VolumeUnit })
            }
          >
            {VOLUME_UNITS.map((v) => (
              <option key={v.id} value={v.id}>
                {v.label}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-3">
          <p className={labelClass}>Aquarium volume</p>
          <div className={outClass} aria-live="polite">
            {result ? result.displayLabel : '—'}
          </div>
        </div>

        {result ? (
          <div className="mt-3 space-y-2 text-xs text-muted-foreground">
            <p className="font-medium text-accent">
              {result.shapeLabel}
            </p>
            <ul className="list-disc space-y-0.5 pl-4">
              {result.dimensionSummary.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <p className="font-medium text-accent">Formula breakdown</p>
            <ul className="list-disc space-y-0.5 pl-4">
              {result.formulaSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
            <p className="font-medium text-accent">Equivalents</p>
            <ul className="grid grid-cols-1 gap-0.5 sm:grid-cols-2">
              {result.equivalents.map((eq) => (
                <li key={eq.unit} className="tabular-nums">
                  {eq.value.toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}{' '}
                  {eq.label}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </div>
  );
}
