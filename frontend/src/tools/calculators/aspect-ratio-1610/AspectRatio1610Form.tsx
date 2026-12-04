'use client';

import { AspectRatioDiagram } from './AspectRatioDiagram';
import { formatDimension } from './calculation';
import {
  DIMENSION_UNIT_LABELS,
  DIMENSION_UNITS,
  DISCLAIMER,
  MODEL_NOTE,
  type AspectRatio1610FieldErrors,
  type AspectRatio1610Input,
  type AspectRatio1610Result,
  type DimensionUnit,
} from './types';
import { convertInputUnits, syncPairedDraft } from './validation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 shrink-0 rounded-r-lg border-l border-border bg-muted/30 px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

interface Props {
  input: AspectRatio1610Input;
  errors: AspectRatio1610FieldErrors;
  result: AspectRatio1610Result | null;
  onChange: (next: AspectRatio1610Input) => void;
}

export function AspectRatio1610Form({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const commit = (next: AspectRatio1610Input) => {
    onChange(syncPairedDraft(next));
  };

  const setWidth = (width: string) => {
    commit({ ...input, width, lastEdited: 'width' });
  };

  const setHeight = (height: string) => {
    commit({ ...input, height, lastEdited: 'height' });
  };

  const setUnit = (unit: DimensionUnit) => {
    commit(convertInputUnits(input, unit));
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <AspectRatioDiagram result={result} />

      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Enter width or height—the other side updates to keep 16:10 (
        {formatDimension(1.6)}:1). Changing units converts the physical size.
      </p>

      <div>
        <label className={labelClass} htmlFor="ar1610-width">
          Width
        </label>
        <div
          className={`flex overflow-hidden rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
            errors.width ? 'border-rose-400' : ''
          }`}
        >
          <input
            id="ar1610-width"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.width}
            placeholder="Enter width"
            onChange={(e) => setWidth(e.target.value)}
            aria-invalid={Boolean(errors.width)}
          />
          <label className="sr-only" htmlFor="ar1610-width-unit">
            Width unit
          </label>
          <select
            id="ar1610-width-unit"
            className={selectClass}
            value={input.unit}
            onChange={(e) => setUnit(e.target.value as DimensionUnit)}
          >
            {DIMENSION_UNITS.map((u) => (
              <option key={u} value={u}>
                {DIMENSION_UNIT_LABELS[u]}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors.width} />
      </div>

      <div>
        <label className={labelClass} htmlFor="ar1610-height">
          Height
        </label>
        <div
          className={`flex overflow-hidden rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
            errors.height ? 'border-rose-400' : ''
          }`}
        >
          <input
            id="ar1610-height"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.height}
            placeholder="Enter height"
            onChange={(e) => setHeight(e.target.value)}
            aria-invalid={Boolean(errors.height)}
          />
          <label className="sr-only" htmlFor="ar1610-height-unit">
            Height unit
          </label>
          <select
            id="ar1610-height-unit"
            className={selectClass}
            value={input.unit}
            onChange={(e) => setUnit(e.target.value as DimensionUnit)}
            aria-label="Height unit"
          >
            {DIMENSION_UNITS.map((u) => (
              <option key={`h-${u}`} value={u}>
                {DIMENSION_UNIT_LABELS[u]}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors.height} />
      </div>

      <div aria-live="polite" aria-atomic="true">
        {result ? (
          <ul className="space-y-1.5 rounded-lg border border-border bg-muted/30 px-3 py-3 text-sm text-accent">
            <li>
              <span className="text-muted-foreground">Dimensions: </span>
              <span className="font-semibold tabular-nums text-primary">
                {result.primaryLabel}
              </span>
            </li>
            <li className="text-xs text-muted-foreground">
              Decimal ratio {formatDimension(result.decimalRatio)}:1 ·
              Simplified {result.simplifiedRatioLabel} (standard designation
              remains 16:10)
            </li>
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">
            Enter a positive width or height to see matching 16:10 dimensions.
          </p>
        )}
      </div>

      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
      <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
    </div>
  );
}
