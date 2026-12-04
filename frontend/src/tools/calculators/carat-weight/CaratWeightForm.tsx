'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { DiamondIllustration } from './DiamondIllustration';
import {
  CULET_OPTIONS,
  DIAMOND_SHAPE_LABELS,
  DIAMOND_SHAPES,
  DISCLAIMER,
  GIRDLE_OPTIONS,
  LENGTH_UNIT_LABELS,
  LENGTH_UNITS,
  MODEL_NOTE,
  shapeUsesDiameter,
  type CaratWeightFieldErrors,
  type CaratWeightInput,
  type CaratWeightResult,
  type CuletSize,
  type DiamondShape,
  type GirdleThickness,
  type LengthUnit,
} from './types';
import { convertInputUnits } from './validation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const unitSelectClass =
  'h-11 shrink-0 rounded-r-lg border-l border-border bg-muted/30 px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const cardClass =
  'rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

interface Props {
  input: CaratWeightInput;
  errors: CaratWeightFieldErrors;
  result: CaratWeightResult | null;
  onChange: (next: CaratWeightInput) => void;
}

export function CaratWeightForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<CaratWeightInput>) =>
    onChange({ ...input, ...patch });

  const setUnit = (unit: LengthUnit) => {
    onChange(convertInputUnits(input, unit));
  };

  const round = shapeUsesDiameter(input.shape);

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={cardClass}>
        <h3 className="text-[15px] font-semibold text-accent">
          Shape and dimensions
        </h3>

        <div className="mt-4">
          <label className={labelClass} htmlFor="cw-shape">
            Diamond shape
            <InfoTooltip content="Each shape uses its own trade volumetric coefficient. Round uses diameter² × depth × 0.0061." />
          </label>
          <select
            id="cw-shape"
            className={selectClass}
            value={input.shape}
            onChange={(e) =>
              set({ shape: e.target.value as DiamondShape })
            }
          >
            {DIAMOND_SHAPES.map((s) => (
              <option key={s} value={s}>
                {DIAMOND_SHAPE_LABELS[s]}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-4">
          <DiamondIllustration shape={input.shape} />
        </div>

        {round ? (
          <div className="mt-4">
            <label className={labelClass} htmlFor="cw-diameter">
              Diameter
            </label>
            <div
              className={`flex overflow-hidden rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
                errors.diameter ? 'border-rose-400' : ''
              }`}
            >
              <input
                id="cw-diameter"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={input.diameter}
                placeholder="e.g. 6.5"
                onChange={(e) => set({ diameter: e.target.value })}
                aria-invalid={Boolean(errors.diameter)}
              />
              <label className="sr-only" htmlFor="cw-diameter-unit">
                Diameter unit
              </label>
              <select
                id="cw-diameter-unit"
                className={unitSelectClass}
                value={input.unit}
                onChange={(e) => setUnit(e.target.value as LengthUnit)}
              >
                {LENGTH_UNITS.map((u) => (
                  <option key={u} value={u}>
                    {LENGTH_UNIT_LABELS[u]}
                  </option>
                ))}
              </select>
            </div>
            <FieldError message={errors.diameter} />
          </div>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="cw-length">
                Length
              </label>
              <div
                className={`flex overflow-hidden rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
                  errors.length ? 'border-rose-400' : ''
                }`}
              >
                <input
                  id="cw-length"
                  type="text"
                  inputMode="decimal"
                  className={inputClass}
                  value={input.length}
                  placeholder="e.g. 8"
                  onChange={(e) => set({ length: e.target.value })}
                  aria-invalid={Boolean(errors.length)}
                />
                <select
                  className={unitSelectClass}
                  value={input.unit}
                  onChange={(e) => setUnit(e.target.value as LengthUnit)}
                  aria-label="Length unit"
                >
                  {LENGTH_UNITS.map((u) => (
                    <option key={`l-${u}`} value={u}>
                      {LENGTH_UNIT_LABELS[u]}
                    </option>
                  ))}
                </select>
              </div>
              <FieldError message={errors.length} />
            </div>
            <div>
              <label className={labelClass} htmlFor="cw-width">
                Width
              </label>
              <div
                className={`flex overflow-hidden rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
                  errors.width ? 'border-rose-400' : ''
                }`}
              >
                <input
                  id="cw-width"
                  type="text"
                  inputMode="decimal"
                  className={inputClass}
                  value={input.width}
                  placeholder="e.g. 6"
                  onChange={(e) => set({ width: e.target.value })}
                  aria-invalid={Boolean(errors.width)}
                />
                <select
                  className={unitSelectClass}
                  value={input.unit}
                  onChange={(e) => setUnit(e.target.value as LengthUnit)}
                  aria-label="Width unit"
                >
                  {LENGTH_UNITS.map((u) => (
                    <option key={`w-${u}`} value={u}>
                      {LENGTH_UNIT_LABELS[u]}
                    </option>
                  ))}
                </select>
              </div>
              <FieldError message={errors.width} />
            </div>
          </div>
        )}

        <div className="mt-4">
          <label className={labelClass} htmlFor="cw-depth">
            Depth
          </label>
          <div
            className={`flex overflow-hidden rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
              errors.depth ? 'border-rose-400' : ''
            }`}
          >
            <input
              id="cw-depth"
              type="text"
              inputMode="decimal"
              className={inputClass}
              value={input.depth}
              placeholder="e.g. 3.9"
              onChange={(e) => set({ depth: e.target.value })}
              aria-invalid={Boolean(errors.depth)}
            />
            <select
              className={unitSelectClass}
              value={input.unit}
              onChange={(e) => setUnit(e.target.value as LengthUnit)}
              aria-label="Depth unit"
            >
              {LENGTH_UNITS.map((u) => (
                <option key={`d-${u}`} value={u}>
                  {LENGTH_UNIT_LABELS[u]}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.depth} />
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-white shadow-sm">
        <button
          type="button"
          className="flex w-full items-center justify-between gap-2 px-4 py-3.5 text-left text-[15px] font-semibold text-accent sm:px-5"
          onClick={() => set({ adjustmentsOpen: !input.adjustmentsOpen })}
          aria-expanded={input.adjustmentsOpen}
        >
          <span>Adjustments (optional)</span>
          {input.adjustmentsOpen ? (
            <ChevronUp className="h-4 w-4 shrink-0" aria-hidden />
          ) : (
            <ChevronDown className="h-4 w-4 shrink-0" aria-hidden />
          )}
        </button>
        {input.adjustmentsOpen ? (
          <div className="space-y-4 border-t border-border px-4 py-4 sm:px-5">
            <div>
              <label className={labelClass} htmlFor="cw-girdle">
                Girdle thickness
                <InfoTooltip content="Thicker girdles add a small multiplier to the estimate (medium = 1.0)." />
              </label>
              <select
                id="cw-girdle"
                className={selectClass}
                value={input.girdle}
                onChange={(e) =>
                  set({ girdle: e.target.value as GirdleThickness })
                }
              >
                {GIRDLE_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="cw-culet">
                Culet size
                <InfoTooltip content="Larger culets slightly increase estimated weight (none = 1.0)." />
              </label>
              <select
                id="cw-culet"
                className={selectClass}
                value={input.culet}
                onChange={(e) =>
                  set({ culet: e.target.value as CuletSize })
                }
              >
                {CULET_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="cw-correction">
                Correction factor
                <InfoTooltip content="Optional multiplier for cut/shape correction. Default 1. Applied once with the shape formula." />
              </label>
              <input
                id="cw-correction"
                type="text"
                inputMode="decimal"
                className={`h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring ${
                  errors.correctionFactor ? 'border-rose-400' : ''
                }`}
                value={input.correctionFactor}
                placeholder="1"
                onChange={(e) => set({ correctionFactor: e.target.value })}
                aria-invalid={Boolean(errors.correctionFactor)}
              />
              <FieldError message={errors.correctionFactor} />
            </div>
          </div>
        ) : null}
      </div>

      <div className={cardClass} aria-live="polite" aria-atomic="true">
        <h3 className="text-[15px] font-semibold text-accent">
          Estimated diamond weight
        </h3>
        <div className="mt-4 space-y-3">
          <div>
            <p className={labelClass}>Carat weight</p>
            <div className="flex min-h-11 items-center justify-between rounded-lg border border-border bg-muted/30 px-3 text-sm font-semibold tabular-nums text-primary">
              <span>{result ? result.caratLabel.replace(' ct', '') : '—'}</span>
              <span className="font-medium text-muted-foreground">ct</span>
            </div>
          </div>
          <div>
            <p className={labelClass}>Weight in other units</p>
            <div className="flex min-h-11 items-center justify-between rounded-lg border border-border bg-muted/30 px-3 text-sm font-semibold tabular-nums text-accent">
              <span>
                {result ? result.gramLabel.replace(' g', '') : '—'}
              </span>
              <span className="font-medium text-muted-foreground">g</span>
            </div>
            {result ? (
              <p className="mt-1.5 text-xs text-muted-foreground">
                Also {result.milligrams.toFixed(1).replace(/\.0$/, '')} mg · 1
                ct = 0.2 g
              </p>
            ) : null}
          </div>
        </div>
      </div>

      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
      <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
    </div>
  );
}
