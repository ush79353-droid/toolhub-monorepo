'use client';

import { ScreenRatioDiagram } from './ScreenRatioDiagram';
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
  type ScreenRatioFieldErrors,
  type ScreenRatioInput,
  type ScreenRatioResult,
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
  input: ScreenRatioInput;
  errors: ScreenRatioFieldErrors;
  result: ScreenRatioResult | null;
  onChange: (next: ScreenRatioInput) => void;
}

export function ScreenRatioForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const commit = (
    next: ScreenRatioInput,
    options?: { forceFromPreset?: boolean }
  ) => {
    onChange(syncPairedDraft(next, options));
  };

  const setPreset = (presetId: AspectPresetId) => {
    const preset = getPreset(presetId);
    commit(
      {
        ...input,
        presetId,
        customRatioWidth: String(preset.ratioWidth),
        customRatioHeight: String(preset.ratioHeight),
      },
      { forceFromPreset: true }
    );
  };

  const customW = Number(input.customRatioWidth);
  const customH = Number(input.customRatioHeight);
  const parts = resolveRatioParts(
    input.presetId,
    Number.isFinite(customW) && customW > 0 ? customW : 16,
    Number.isFinite(customH) && customH > 0 ? customH : 9
  );

  const diagramRatioW = result ? result.width : parts.ratioWidth;
  const diagramRatioH = result ? result.height : parts.ratioHeight;
  const diagramLabel = result?.simplifiedRatioLabel ?? parts.ratioLabel;

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <ScreenRatioDiagram
        ratioWidth={diagramRatioW}
        ratioHeight={diagramRatioH}
        ratioLabel={diagramLabel}
        result={result}
      />

      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Enter width and height to measure the screen ratio, or pick a preset and
        enter one side to fill the other. HD and Full HD both use 16:9 math.
      </p>

      <div>
        <label className={labelClass} htmlFor="scr-preset">
          Aspect ratio
        </label>
        <select
          id="scr-preset"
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
            <label className={labelClass} htmlFor="scr-rw">
              Ratio width
            </label>
            <input
              id="scr-rw"
              type="text"
              inputMode="decimal"
              className={`h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums outline-none focus:ring-2 focus:ring-ring ${
                errors.customRatioWidth ? 'border-rose-400' : ''
              }`}
              value={input.customRatioWidth}
              onChange={(e) =>
                commit(
                  { ...input, customRatioWidth: e.target.value },
                  { forceFromPreset: true }
                )
              }
              aria-invalid={Boolean(errors.customRatioWidth)}
            />
            <FieldError message={errors.customRatioWidth} />
          </div>
          <div>
            <label className={labelClass} htmlFor="scr-rh">
              Ratio height
            </label>
            <input
              id="scr-rh"
              type="text"
              inputMode="decimal"
              className={`h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums outline-none focus:ring-2 focus:ring-ring ${
                errors.customRatioHeight ? 'border-rose-400' : ''
              }`}
              value={input.customRatioHeight}
              onChange={(e) =>
                commit(
                  { ...input, customRatioHeight: e.target.value },
                  { forceFromPreset: true }
                )
              }
              aria-invalid={Boolean(errors.customRatioHeight)}
            />
            <FieldError message={errors.customRatioHeight} />
          </div>
        </div>
      ) : null}

      <div>
        <label className={labelClass} htmlFor="scr-width">
          Width
        </label>
        <div
          className={`flex overflow-hidden rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
            errors.width ? 'border-rose-400' : ''
          }`}
        >
          <input
            id="scr-width"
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
        <label className={labelClass} htmlFor="scr-height">
          Height
        </label>
        <div
          className={`flex overflow-hidden rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
            errors.height ? 'border-rose-400' : ''
          }`}
        >
          <input
            id="scr-height"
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
              <span className="text-muted-foreground">Aspect ratio: </span>
              <span className="text-lg font-semibold tabular-nums text-primary">
                {result.simplifiedRatioLabel}
              </span>
            </li>
            <li className="text-xs text-muted-foreground">
              Decimal {result.decimalRatioLabel} ·{' '}
              {formatDimension(result.width)} × {formatDimension(result.height)}{' '}
              {result.unit}
            </li>
            <li className="text-xs text-muted-foreground">
              Classification: {result.classification}
              {result.closestStandardLabel
                ? ` · Closest standard: ${result.closestStandardLabel}`
                : ''}
            </li>
            {!result.matchesSelected ? (
              <li className="text-xs text-amber-800">
                Measured ratio differs from selected preset (
                {result.selectedRatioLabel}).
              </li>
            ) : null}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">
            Enter width and height, or one side with a preset, to see the screen
            ratio.
          </p>
        )}
      </div>

      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
      <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
    </div>
  );
}
