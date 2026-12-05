'use client';

import { AspectRatioPreview } from './AspectRatioPreview';
import { formatDimension, resolveRatioParts } from './calculation';
import {
  ASPECT_PRESETS,
  DIMENSION_UNIT_LABELS,
  DIMENSION_UNITS,
  DISCLAIMER,
  MODEL_NOTE,
  getPreset,
  type AspectPresetId,
  type DimensionUnit,
  type PortraitAspectRatioFieldErrors,
  type PortraitAspectRatioInput,
  type PortraitAspectRatioResult,
} from './types';
import { syncPairedDraft } from './validation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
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
  input: PortraitAspectRatioInput;
  errors: PortraitAspectRatioFieldErrors;
  result: PortraitAspectRatioResult | null;
  onChange: (next: PortraitAspectRatioInput) => void;
}

export function PortraitAspectRatioForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const commit = (next: PortraitAspectRatioInput) => {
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

  const customW = Number(input.customRatioWidth);
  const customH = Number(input.customRatioHeight);
  const parts = resolveRatioParts(
    input.presetId,
    Number.isFinite(customW) && customW > 0 ? customW : 9,
    Number.isFinite(customH) && customH > 0 ? customH : 16
  );
  const previewRw = result?.ratioWidth ?? parts.ratioWidth;
  const previewRh = result?.ratioHeight ?? parts.ratioHeight;
  const previewLabel = result?.ratioLabel ?? parts.ratioLabel;

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <AspectRatioPreview
        ratioWidth={previewRw}
        ratioHeight={previewRh}
        ratioLabel={previewLabel}
        result={result}
      />

      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Choose a ratio, then enter width or height. The other side updates to
        keep proportions. 3:2 is landscape; the other presets are portrait.
      </p>

      <fieldset>
        <legend className={labelClass}>Aspect ratio</legend>
        <div
          className="grid grid-cols-2 gap-2 sm:grid-cols-3"
          role="radiogroup"
          aria-label="Aspect ratio"
        >
          {ASPECT_PRESETS.map((p) => {
            const selected = input.presetId === p.id;
            return (
              <label
                key={p.id}
                className={`flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border px-2 text-sm font-medium transition-colors ${
                  selected
                    ? 'border-fuchsia-600 bg-fuchsia-50 text-fuchsia-800'
                    : 'border-border bg-white text-accent hover:bg-muted/30'
                }`}
              >
                <input
                  type="radio"
                  name="portrait-ar-preset"
                  className="sr-only"
                  checked={selected}
                  onChange={() => setPreset(p.id)}
                />
                {p.label}
              </label>
            );
          })}
        </div>
      </fieldset>

      {input.presetId === 'custom' ? (
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass} htmlFor="par-rw">
              Ratio width
            </label>
            <input
              id="par-rw"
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
            <label className={labelClass} htmlFor="par-rh">
              Ratio height
            </label>
            <input
              id="par-rh"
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
        <label className={labelClass} htmlFor="par-width">
          Width
        </label>
        <div
          className={`flex overflow-hidden rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
            errors.width ? 'border-rose-400' : ''
          }`}
        >
          <input
            id="par-width"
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
        <label className={labelClass} htmlFor="par-height">
          Height
        </label>
        <div
          className={`flex overflow-hidden rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
            errors.height ? 'border-rose-400' : ''
          }`}
        >
          <input
            id="par-height"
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
              <span className="text-muted-foreground">Selected ratio: </span>
              <span className="font-semibold text-primary">
                {result.ratioLabel}
              </span>
            </li>
            <li>
              <span className="text-muted-foreground">Final dimensions: </span>
              <span className="font-semibold tabular-nums text-primary">
                {result.primaryLabel}
              </span>
            </li>
            <li className="text-xs text-muted-foreground">
              Decimal ≈ {formatDimension(result.decimalRatio)} · Simplified{' '}
              {result.simplifiedRatioLabel}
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
