'use client';

import { AspectRatioDiagram } from './AspectRatioDiagram';
import { formatDimension, resolveRatioParts } from './calculation';
import {
  ASPECT_PRESETS,
  DISCLAIMER,
  MODEL_NOTE,
  getPreset,
  type AspectPresetId,
  type PixelAspectRatioFieldErrors,
  type PixelAspectRatioInput,
  type PixelAspectRatioResult,
} from './types';
import { syncPairedDraft } from './validation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const unitAddonClass =
  'flex h-11 shrink-0 items-center rounded-r-lg border-l border-border bg-muted/30 px-3 text-sm text-muted-foreground';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

interface Props {
  input: PixelAspectRatioInput;
  errors: PixelAspectRatioFieldErrors;
  result: PixelAspectRatioResult | null;
  onChange: (next: PixelAspectRatioInput) => void;
}

export function PixelAspectRatioForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const commit = (next: PixelAspectRatioInput) => {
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
    Number.isFinite(customW) && customW > 0 ? customW : 16,
    Number.isFinite(customH) && customH > 0 ? customH : 9
  );
  const diagramRw = result?.ratioWidth ?? parts.ratioWidth;
  const diagramRh = result?.ratioHeight ?? parts.ratioHeight;
  const diagramLabel = result?.selectedRatioLabel ?? parts.ratioLabel;

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <AspectRatioDiagram
        ratioWidth={diagramRw}
        ratioHeight={diagramRh}
        ratioLabel={diagramLabel}
        result={result}
      />

      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Choose a display aspect ratio (or Custom), then enter pixel width or
        height. The other side updates to whole pixels. This tool computes
        frame DAR from square pixels (PAR 1:1)—not a non-square pixel PAR.
      </p>

      <div>
        <label className={labelClass} htmlFor="pixel-ar-preset">
          Aspect ratio
        </label>
        <select
          id="pixel-ar-preset"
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
            <label className={labelClass} htmlFor="pixel-ar-rw">
              Ratio width
            </label>
            <input
              id="pixel-ar-rw"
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
            <label className={labelClass} htmlFor="pixel-ar-rh">
              Ratio height
            </label>
            <input
              id="pixel-ar-rh"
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
        <label className={labelClass} htmlFor="pixel-ar-width">
          Pixel width
        </label>
        <div
          className={`flex overflow-hidden rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
            errors.width ? 'border-rose-400' : ''
          }`}
        >
          <input
            id="pixel-ar-width"
            type="text"
            inputMode="numeric"
            className={inputClass}
            value={input.width}
            placeholder="Enter pixel width"
            onChange={(e) =>
              commit({
                ...input,
                width: e.target.value,
                lastEdited: 'width',
              })
            }
            aria-invalid={Boolean(errors.width)}
          />
          <span className={unitAddonClass} aria-hidden="true">
            px
          </span>
        </div>
        <FieldError message={errors.width} />
      </div>

      <div>
        <label className={labelClass} htmlFor="pixel-ar-height">
          Pixel height
        </label>
        <div
          className={`flex overflow-hidden rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
            errors.height ? 'border-rose-400' : ''
          }`}
        >
          <input
            id="pixel-ar-height"
            type="text"
            inputMode="numeric"
            className={inputClass}
            value={input.height}
            placeholder="Enter pixel height"
            onChange={(e) =>
              commit({
                ...input,
                height: e.target.value,
                lastEdited: 'height',
              })
            }
            aria-invalid={Boolean(errors.height)}
          />
          <span className={unitAddonClass} aria-hidden="true">
            px
          </span>
        </div>
        <FieldError message={errors.height} />
      </div>

      <div aria-live="polite" aria-atomic="true">
        {result ? (
          <ul className="space-y-2 rounded-lg border border-border bg-muted/30 px-3 py-3 text-sm text-accent">
            <li>
              <span className="text-muted-foreground">
                Calculated aspect ratio:{' '}
              </span>
              <span className="text-lg font-semibold tabular-nums text-primary">
                {result.simplifiedRatioLabel}
              </span>
            </li>
            <li className="text-xs text-muted-foreground">
              Pixel width: {result.widthPx} px · Pixel height:{' '}
              {result.heightPx} px
            </li>
            <li className="text-xs text-muted-foreground">
              Decimal ≈ {formatDimension(result.decimalRatio)} · Format:{' '}
              {result.formatLabel}
            </li>
            <li className="text-xs">
              <span
                className={
                  result.matchesSelected
                    ? 'font-medium text-emerald-700'
                    : 'font-medium text-amber-800'
                }
              >
                {result.statusLabel}
              </span>
            </li>
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">
            Enter a positive whole-pixel width or height to compute the matching
            side for the selected ratio.
          </p>
        )}
      </div>

      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
      <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
    </div>
  );
}
