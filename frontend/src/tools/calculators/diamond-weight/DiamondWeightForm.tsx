'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { DiamondIllustration } from '../diamond-carat/DiamondIllustration';
import { convertInputUnits } from './validation';
import {
  DIAMOND_SHAPE_LABELS,
  DIAMOND_SHAPES,
  DISCLAIMER,
  GIRDLE_OPTIONS,
  GUIDANCE_NOTE,
  LENGTH_UNIT_LABELS,
  LENGTH_UNITS,
  MODEL_NOTE,
  shapeUsesDiameter,
  type DiamondShape,
  type DiamondWeightFieldErrors,
  type DiamondWeightInput,
  type DiamondWeightResult,
  type GirdleThickness,
  type LengthUnit,
} from './types';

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
  input: DiamondWeightInput;
  errors: DiamondWeightFieldErrors;
  result: DiamondWeightResult | null;
  onChange: (next: DiamondWeightInput) => void;
}

export function DiamondWeightForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<DiamondWeightInput>) =>
    onChange({ ...input, ...patch });

  const setUnit = (unit: LengthUnit) => {
    onChange(convertInputUnits(input, unit));
  };

  const round = shapeUsesDiameter(input.shape);

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={cardClass}>
        <h3 className="text-[15px] font-semibold text-accent">
          Shape and dimensions
        </h3>

        <div className="mt-4">
          <label className={labelClass} htmlFor="dw-shape">
            Diamond Shape
            <InfoTooltip content="Each shape uses its own trade volumetric coefficient. Round uses diameter² × depth × 0.0061." />
          </label>
          <select
            id="dw-shape"
            className={selectClass}
            value={input.shape}
            onChange={(e) => set({ shape: e.target.value as DiamondShape })}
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
            <label className={labelClass} htmlFor="dw-diameter">
              Diameter
            </label>
            <div
              className={`flex overflow-hidden rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
                errors.diameter ? 'border-rose-400' : ''
              }`}
            >
              <input
                id="dw-diameter"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={input.diameter}
                placeholder="e.g. 6.5"
                onChange={(e) => set({ diameter: e.target.value })}
                aria-invalid={Boolean(errors.diameter)}
              />
              <select
                className={unitSelectClass}
                value={input.unit}
                onChange={(e) => setUnit(e.target.value as LengthUnit)}
                aria-label="Diameter unit"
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
              <label className={labelClass} htmlFor="dw-length">
                Length
              </label>
              <div
                className={`flex overflow-hidden rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
                  errors.length ? 'border-rose-400' : ''
                }`}
              >
                <input
                  id="dw-length"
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
              <label className={labelClass} htmlFor="dw-width">
                Width
              </label>
              <div
                className={`flex overflow-hidden rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
                  errors.width ? 'border-rose-400' : ''
                }`}
              >
                <input
                  id="dw-width"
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
          <label className={labelClass} htmlFor="dw-depth">
            Depth
          </label>
          <div
            className={`flex overflow-hidden rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
              errors.depth ? 'border-rose-400' : ''
            }`}
          >
            <input
              id="dw-depth"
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
              <label className={labelClass} htmlFor="dw-girdle">
                Girdle Thickness
                <InfoTooltip content="GT multiplier for girdle thickness. Medium = 1.0 (neutral)." />
              </label>
              <select
                id="dw-girdle"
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
              <label className={labelClass} htmlFor="dw-wc">
                Weight Correction Factor
                <InfoTooltip content="WC multiplier for non-standard proportions. Default 1." />
              </label>
              <input
                id="dw-wc"
                type="text"
                inputMode="decimal"
                className={`h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring ${
                  errors.weightCorrection ? 'border-rose-400' : ''
                }`}
                value={input.weightCorrection}
                placeholder="1"
                onChange={(e) => set({ weightCorrection: e.target.value })}
                aria-invalid={Boolean(errors.weightCorrection)}
              />
              <FieldError message={errors.weightCorrection} />
            </div>
            <div>
              <label className={labelClass} htmlFor="dw-af">
                Adjustment Factor
                <InfoTooltip content="AF multiplier for additional shape/proportion corrections. Default 1." />
              </label>
              <input
                id="dw-af"
                type="text"
                inputMode="decimal"
                className={`h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring ${
                  errors.adjustmentFactor ? 'border-rose-400' : ''
                }`}
                value={input.adjustmentFactor}
                placeholder="1"
                onChange={(e) => set({ adjustmentFactor: e.target.value })}
                aria-invalid={Boolean(errors.adjustmentFactor)}
              />
              <FieldError message={errors.adjustmentFactor} />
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
            <p className={labelClass}>Estimated Weight</p>
            <div className="flex min-h-11 items-center justify-between rounded-lg border border-border bg-muted/30 px-3 text-sm font-semibold tabular-nums text-primary">
              <span>
                {result ? result.caratLabel.replace(' ct', '') : '—'}
              </span>
              <span className="font-medium text-muted-foreground">ct</span>
            </div>
          </div>
          {result ? (
            <p className="text-xs text-muted-foreground">
              {result.shapeLabel}
              {result.shape === 'round'
                ? ` · Ø ${result.diameterMm?.toFixed(2)} × ${result.depthMm.toFixed(2)} mm`
                : ` · ${result.lengthMm?.toFixed(2)} × ${result.widthMm?.toFixed(2)} × ${result.depthMm.toFixed(2)} mm`}
              {' · '}
              GT {result.girdleFactor} · WC {result.weightCorrection} · AF{' '}
              {result.adjustmentFactor}
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">
              Enter shape and dimensions to estimate carat weight.
            </p>
          )}
          <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
        </div>
      </div>

      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
    </div>
  );
}
