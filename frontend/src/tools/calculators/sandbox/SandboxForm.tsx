'use client';

import { inchesToLength, lengthToInches } from './calculation';
import { SandboxDiagram } from './SandboxDiagram';
import {
  AGE_OPTIONS,
  GUIDANCE_NOTE,
  LENGTH_UNIT_OPTIONS,
  SHAPE_OPTIONS,
  getRecommendedDepthInches,
  type AgeBand,
  type LengthUnit,
  type SandboxFieldErrors,
  type SandboxInput,
  type SandboxResult,
  type SandboxShape,
  type VolumeUnit,
  type WeightUnit,
} from './types';
import { depthForAgeBand } from './validation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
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

interface Props {
  input: SandboxInput;
  errors: SandboxFieldErrors;
  result: SandboxResult | null;
  onChange: (next: SandboxInput) => void;
}

export function SandboxForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<SandboxInput>) =>
    onChange({ ...input, ...patch });

  const onAge = (ageBand: AgeBand) => {
    const depth =
      ageBand === 'custom'
        ? input.depth
        : depthForAgeBand(ageBand, input.depthUnit, input.depth, false);
    set({ ageBand, depth });
  };

  const onDepthUnit = (depthUnit: LengthUnit) => {
    const inches = (() => {
      const n = Number(input.depth);
      if (!Number.isFinite(n) || !(n > 0)) return null;
      return lengthToInches(n, input.depthUnit);
    })();
    if (inches == null) {
      set({ depthUnit });
      return;
    }
    // Prefer age recommendation when not custom
    if (input.ageBand !== 'custom') {
      const rec = getRecommendedDepthInches(input.ageBand);
      if (rec != null) {
        set({
          depthUnit,
          depth: String(Math.round(inchesToLength(rec, depthUnit) * 10000) / 10000),
        });
        return;
      }
    }
    set({
      depthUnit,
      depth: String(Math.round(inchesToLength(inches, depthUnit) * 10000) / 10000),
    });
  };

  const volLabel =
    input.volumeUnit === 'ft3'
      ? 'ft³'
      : input.volumeUnit === 'm3'
        ? 'm³'
        : 'in³';

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <fieldset>
        <legend className={labelClass}>Shape choice</legend>
        <div className="mt-1 space-y-1.5">
          {SHAPE_OPTIONS.map((s) => (
            <label
              key={s.id}
              className="flex items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="sb-shape"
                className="h-4 w-4"
                checked={input.shape === s.id}
                onChange={() => set({ shape: s.id as SandboxShape })}
              />
              {s.label}
            </label>
          ))}
        </div>
      </fieldset>

      <SandboxDiagram shape={input.shape} />

      <div>
        <label className={labelClass} htmlFor="sb-age">
          Child&apos;s age
        </label>
        <select
          id="sb-age"
          className={inputClass}
          value={input.ageBand}
          onChange={(e) => onAge(e.target.value as AgeBand)}
        >
          {AGE_OPTIONS.map((o) => (
            <option key={o.id} value={o.id}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="sb-depth">
          Side depth
        </label>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_6.5rem]">
          <input
            id="sb-depth"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.depth}
            onChange={(e) =>
              set({
                depth: e.target.value,
                ageBand: 'custom',
              })
            }
            aria-invalid={Boolean(errors.depth)}
          />
          <select
            className={inputClass}
            value={input.depthUnit}
            aria-label="Depth unit"
            onChange={(e) => onDepthUnit(e.target.value as LengthUnit)}
          >
            {LENGTH_UNIT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors.depth} />
      </div>

      <div>
        <label className={labelClass} htmlFor="sb-dim-unit">
          Dimension units
        </label>
        <select
          id="sb-dim-unit"
          className={inputClass}
          value={input.dimUnit}
          onChange={(e) => set({ dimUnit: e.target.value as LengthUnit })}
        >
          {LENGTH_UNIT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      {input.shape === 'round' ? (
        <div>
          <label className={labelClass} htmlFor="sb-radius">
            Radius (r)
          </label>
          <input
            id="sb-radius"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.radius}
            onChange={(e) => set({ radius: e.target.value })}
          />
          <FieldError message={errors.radius} />
        </div>
      ) : null}

      {input.shape === 'rect' ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="sb-length">
              Length
            </label>
            <input
              id="sb-length"
              type="text"
              inputMode="decimal"
              className={inputClass}
              value={input.length}
              onChange={(e) => set({ length: e.target.value })}
            />
            <FieldError message={errors.length} />
          </div>
          <div>
            <label className={labelClass} htmlFor="sb-width">
              Width
            </label>
            <input
              id="sb-width"
              type="text"
              inputMode="decimal"
              className={inputClass}
              value={input.width}
              onChange={(e) => set({ width: e.target.value })}
            />
            <FieldError message={errors.width} />
          </div>
        </div>
      ) : null}

      {input.shape === 'pentagon' || input.shape === 'hexagon' ? (
        <div>
          <label className={labelClass} htmlFor="sb-side">
            Side length
          </label>
          <input
            id="sb-side"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.side}
            onChange={(e) => set({ side: e.target.value })}
          />
          <FieldError message={errors.side} />
        </div>
      ) : null}

      {input.shape === 'custom' ? (
        <div>
          <label className={labelClass} htmlFor="sb-area">
            Base area
          </label>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_6.5rem]">
            <input
              id="sb-area"
              type="text"
              inputMode="decimal"
              className={inputClass}
              value={input.area}
              onChange={(e) => set({ area: e.target.value })}
            />
            <select
              className={inputClass}
              value={input.areaUnit}
              aria-label="Area unit"
              onChange={(e) =>
                set({
                  areaUnit: e.target.value as SandboxInput['areaUnit'],
                })
              }
            >
              <option value="ft2">ft²</option>
              <option value="m2">m²</option>
              <option value="in2">in²</option>
            </select>
          </div>
          <FieldError message={errors.area} />
          <p className="mt-1 text-xs text-muted-foreground">
            Enter measured footprint area—custom mode does not invent geometry.
          </p>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="sb-density">
            Sand density (lb/in³)
          </label>
          <input
            id="sb-density"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.densityLbPerIn3}
            onChange={(e) => set({ densityLbPerIn3: e.target.value })}
          />
          <FieldError message={errors.densityLbPerIn3} />
        </div>
        <div>
          <label className={labelClass} htmlFor="sb-bag">
            Bag weight (lb)
          </label>
          <input
            id="sb-bag"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.bagWeightLb}
            onChange={(e) => set({ bagWeightLb: e.target.value })}
          />
          <FieldError message={errors.bagWeightLb} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="sb-vol-unit">
            Volume display
          </label>
          <select
            id="sb-vol-unit"
            className={inputClass}
            value={input.volumeUnit}
            onChange={(e) =>
              set({ volumeUnit: e.target.value as VolumeUnit })
            }
          >
            <option value="ft3">ft³</option>
            <option value="m3">m³</option>
            <option value="in3">in³</option>
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="sb-wt-unit">
            Weight display
          </label>
          <select
            id="sb-wt-unit"
            className={inputClass}
            value={input.weightUnit}
            onChange={(e) =>
              set({ weightUnit: e.target.value as WeightUnit })
            }
          >
            <option value="lb">lb</option>
            <option value="kg">kg</option>
          </select>
        </div>
      </div>

      {result ? (
        <div className="space-y-2">
          <p className={labelClass}>Sandbox results</p>
          <div className="grid grid-cols-2 gap-2">
            <div className={outClass}>
              <p className="text-xs text-muted-foreground">Volume</p>
              <p className="mt-0.5 font-semibold tabular-nums text-primary">
                {result.volumeDisplay} {volLabel}
              </p>
            </div>
            <div className={outClass}>
              <p className="text-xs text-muted-foreground">Sand needed</p>
              <p className="mt-0.5 font-semibold tabular-nums">
                {result.sandMassDisplay} {result.weightUnit}
              </p>
            </div>
            <div className={outClass}>
              <p className="text-xs text-muted-foreground">Bag size</p>
              <p className="mt-0.5 font-semibold tabular-nums">
                {result.bagWeightLb} lb
              </p>
            </div>
            <div className={outClass}>
              <p className="text-xs text-muted-foreground">Bags needed</p>
              <p className="mt-0.5 font-semibold tabular-nums text-primary">
                {result.bagsNeeded}
              </p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            Base area ≈ {result.baseAreaIn2.toFixed(1)} in² · Depth{' '}
            {result.depthDisplay} {result.depthUnit}
          </p>
        </div>
      ) : (
        <div className={outClass}>
          <p className="text-sm text-muted-foreground">
            Enter valid dimensions to estimate sand and bags.
          </p>
        </div>
      )}
    </div>
  );
}
