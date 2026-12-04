'use client';

import { AspectRatioDiagram } from './AspectRatioDiagram';
import { formatDimension } from './calculation';
import {
  ASPECT_PRESETS,
  DIMENSION_UNIT_LABELS,
  DIMENSION_UNITS,
  DISCLAIMER,
  MODEL_NOTE,
  getPreset,
  type AspectPresetId,
  type CssAspectRatioFieldErrors,
  type CssAspectRatioInput,
  type CssAspectRatioResult,
  type DimensionUnit,
} from './types';
import { syncPairedDraft } from './validation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const unitSelectClass =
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
  input: CssAspectRatioInput;
  errors: CssAspectRatioFieldErrors;
  result: CssAspectRatioResult | null;
  onChange: (next: CssAspectRatioInput) => void;
}

export function CssAspectRatioForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const commit = (next: CssAspectRatioInput) => {
    onChange(syncPairedDraft(next));
  };

  const setPreset = (presetId: AspectPresetId) => {
    const preset = getPreset(presetId);
    commit({
      ...input,
      presetId,
      customRatioWidth: String(preset.ratioWidth),
      customRatioHeight: String(preset.ratioHeight),
    });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <AspectRatioDiagram result={result} />

      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Pick a CSS aspect-ratio preset (or Custom), then enter width or height.
        The other side updates to keep the selected ratio.
      </p>

      <div>
        <label className={labelClass} htmlFor="css-ar-preset">
          Aspect ratio
        </label>
        <select
          id="css-ar-preset"
          className={selectClass}
          value={input.presetId}
          onChange={(e) => setPreset(e.target.value as AspectPresetId)}
        >
          {ASPECT_PRESETS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>
      </div>

      {input.presetId === 'custom' ? (
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass} htmlFor="css-ar-rw">
              Ratio width
            </label>
            <input
              id="css-ar-rw"
              type="text"
              inputMode="decimal"
              className={`h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums outline-none focus:ring-2 focus:ring-ring ${
                errors.customRatioWidth ? 'border-rose-400' : ''
              }`}
              value={input.customRatioWidth}
              onChange={(e) =>
                commit({ ...input, customRatioWidth: e.target.value })
              }
              aria-invalid={Boolean(errors.customRatioWidth)}
            />
            <FieldError message={errors.customRatioWidth} />
          </div>
          <div>
            <label className={labelClass} htmlFor="css-ar-rh">
              Ratio height
            </label>
            <input
              id="css-ar-rh"
              type="text"
              inputMode="decimal"
              className={`h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums outline-none focus:ring-2 focus:ring-ring ${
                errors.customRatioHeight ? 'border-rose-400' : ''
              }`}
              value={input.customRatioHeight}
              onChange={(e) =>
                commit({ ...input, customRatioHeight: e.target.value })
              }
              aria-invalid={Boolean(errors.customRatioHeight)}
            />
            <FieldError message={errors.customRatioHeight} />
          </div>
        </div>
      ) : null}

      <div>
        <label className={labelClass} htmlFor="css-ar-width">
          Width
        </label>
        <div
          className={`flex overflow-hidden rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
            errors.width ? 'border-rose-400' : ''
          }`}
        >
          <input
            id="css-ar-width"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.width}
            placeholder="Enter width"
            onChange={(e) =>
              commit({
                ...input,
                width: e.target.value,
                lastEdited: 'width',
              })
            }
            aria-invalid={Boolean(errors.width)}
          />
          <select
            className={unitSelectClass}
            value={input.unit}
            onChange={(e) =>
              commit({ ...input, unit: e.target.value as DimensionUnit })
            }
            aria-label="Width unit"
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
        <label className={labelClass} htmlFor="css-ar-height">
          Height
        </label>
        <div
          className={`flex overflow-hidden rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
            errors.height ? 'border-rose-400' : ''
          }`}
        >
          <input
            id="css-ar-height"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.height}
            placeholder="Enter height"
            onChange={(e) =>
              commit({
                ...input,
                height: e.target.value,
                lastEdited: 'height',
              })
            }
            aria-invalid={Boolean(errors.height)}
          />
          <select
            className={unitSelectClass}
            value={input.unit}
            onChange={(e) =>
              commit({ ...input, unit: e.target.value as DimensionUnit })
            }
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
          <ul className="space-y-2 rounded-lg border border-border bg-muted/30 px-3 py-3 text-sm text-accent">
            <li>
              <span className="text-muted-foreground">Dimensions: </span>
              <span className="font-semibold tabular-nums text-primary">
                {result.primaryLabel}
              </span>
            </li>
            <li className="text-xs text-muted-foreground">
              Decimal ≈ {formatDimension(result.decimalRatio)}:1 · Simplified
              dims {result.simplifiedRatioLabel}
            </li>
            <li>
              <code className="rounded bg-white px-2 py-1 text-xs text-accent">
                {result.cssSnippet}
              </code>
            </li>
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">
            Enter a positive width or height to compute the matching side.
          </p>
        )}
      </div>

      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
      <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
    </div>
  );
}
