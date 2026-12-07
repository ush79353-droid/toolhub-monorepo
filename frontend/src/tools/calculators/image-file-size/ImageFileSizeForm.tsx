'use client';

import { PixelDiagram } from './PixelDiagram';
import { formatSizeValue, pickDefaultSizeUnit } from './calculation';
import {
  BIT_DEPTH_PRESETS,
  GUIDANCE_NOTE,
  SIZE_UNITS,
  type BitDepthPreset,
  type ColorMode,
  type ImageFileSizeFieldErrors,
  type ImageFileSizeInput,
  type ImageFileSizeResult,
  type ResolutionUnit,
  type SizeUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: ImageFileSizeInput;
  errors: ImageFileSizeFieldErrors;
  result: ImageFileSizeResult | null;
  onChange: (next: ImageFileSizeInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function ImageFileSizeForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<ImageFileSizeInput>) =>
    onChange({ ...input, ...partial });

  const applyBitDepth = (bitDepthPreset: BitDepthPreset) => {
    const preset = BIT_DEPTH_PRESETS.find((p) => p.id === bitDepthPreset);
    if (!preset) {
      patch({ bitDepthPreset, colorMode: 'preset-bpp' });
      return;
    }
    patch({
      bitDepthPreset,
      colorMode: 'preset-bpp',
      customBitsPerPixel:
        preset.bitsPerPixel != null
          ? String(preset.bitsPerPixel)
          : input.customBitsPerPixel,
    });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <h3 className="mb-3 text-sm font-semibold text-accent">
          Image file size
        </h3>

        <label className={labelClass} htmlFor="ifs-depth">
          Bit depth
        </label>
        <select
          id="ifs-depth"
          className={selectClass}
          value={input.bitDepthPreset}
          onChange={(e) => applyBitDepth(e.target.value as BitDepthPreset)}
        >
          {BIT_DEPTH_PRESETS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>
        <p className="mt-1 text-xs text-muted-foreground">
          Bit depth here means total bits stored per pixel (unless you open
          advanced channel mode).
        </p>

        {input.bitDepthPreset === 'custom' &&
        input.colorMode === 'preset-bpp' ? (
          <div className="mt-3">
            <label className={labelClass} htmlFor="ifs-custom-bpp">
              Custom bits per pixel
            </label>
            <input
              id="ifs-custom-bpp"
              className={inputClass}
              value={input.customBitsPerPixel}
              onChange={(e) =>
                patch({ customBitsPerPixel: e.target.value })
              }
              inputMode="decimal"
            />
            <FieldError message={errors.customBitsPerPixel} />
          </div>
        ) : null}

        <div className="mt-3">
          <label className={labelClass} htmlFor="ifs-w">
            Image width in pixels
          </label>
          <input
            id="ifs-w"
            className={inputClass}
            value={input.widthPx}
            onChange={(e) => patch({ widthPx: e.target.value })}
            inputMode="numeric"
            placeholder="e.g. 1920"
          />
          <FieldError message={errors.widthPx} />
        </div>

        <div className="mt-3">
          <label className={labelClass} htmlFor="ifs-h">
            Image height in pixels
          </label>
          <input
            id="ifs-h"
            className={inputClass}
            value={input.heightPx}
            onChange={(e) => patch({ heightPx: e.target.value })}
            inputMode="numeric"
            placeholder="e.g. 1080"
          />
          <FieldError message={errors.heightPx} />
        </div>

        <div className="mt-3">
          <label className={labelClass} htmlFor="ifs-res">
            Resolution
          </label>
          <div className="grid grid-cols-[1fr_5.5rem] gap-2">
            <input
              id="ifs-res"
              className={inputClass}
              value={input.resolution}
              onChange={(e) => patch({ resolution: e.target.value })}
              inputMode="decimal"
              placeholder="optional"
            />
            <select
              className={selectClass}
              value={input.resolutionUnit}
              onChange={(e) =>
                patch({
                  resolutionUnit: e.target.value as ResolutionUnit,
                })
              }
              aria-label="Resolution unit"
            >
              <option value="ppi">PPI</option>
              <option value="ppcm">PPCM</option>
            </select>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            PPI/PPCM affects print size only — not uncompressed file size when
            pixel dimensions stay the same.
          </p>
          <FieldError message={errors.resolution} />
        </div>

        <details className="mt-3 rounded-lg border border-border bg-white px-3 py-2">
          <summary className="cursor-pointer text-sm font-medium text-accent">
            Advanced: color channels
          </summary>
          <p className="mt-2 text-xs text-muted-foreground">
            Use bits-per-channel × channels when you need grayscale, RGB,
            RGBA, or a custom layout. Do not also apply a total bpp preset —
            that would double-count.
          </p>
          <div className="mt-2">
            <label className={labelClass} htmlFor="ifs-color">
              Color configuration
            </label>
            <select
              id="ifs-color"
              className={selectClass}
              value={input.colorMode}
              onChange={(e) => {
                const colorMode = e.target.value as ColorMode;
                if (colorMode === 'preset-bpp') {
                  patch({ colorMode });
                  return;
                }
                if (colorMode === 'grayscale') {
                  patch({
                    colorMode,
                    bitsPerChannel: input.bitsPerChannel || '8',
                    channels: '1',
                  });
                  return;
                }
                if (colorMode === 'rgb') {
                  patch({
                    colorMode,
                    bitsPerChannel: input.bitsPerChannel || '8',
                    channels: '3',
                  });
                  return;
                }
                if (colorMode === 'rgba') {
                  patch({
                    colorMode,
                    bitsPerChannel: input.bitsPerChannel || '8',
                    channels: '4',
                  });
                  return;
                }
                patch({
                  colorMode,
                  bitsPerChannel: input.bitsPerChannel || '8',
                  channels: input.channels || '3',
                });
              }}
            >
              <option value="preset-bpp">Use bit-depth preset (bpp)</option>
              <option value="grayscale">Grayscale (1 channel)</option>
              <option value="rgb">RGB (3 channels)</option>
              <option value="rgba">RGBA (4 channels)</option>
              <option value="custom-channels">Custom channels</option>
            </select>
          </div>
          {input.colorMode !== 'preset-bpp' ? (
            <div className="mt-2 grid grid-cols-2 gap-2">
              <div>
                <label className={labelClass} htmlFor="ifs-bpc">
                  Bits / channel
                </label>
                <input
                  id="ifs-bpc"
                  className={inputClass}
                  value={input.bitsPerChannel}
                  onChange={(e) =>
                    patch({ bitsPerChannel: e.target.value })
                  }
                  inputMode="decimal"
                />
                <FieldError message={errors.bitsPerChannel} />
              </div>
              <div>
                <label className={labelClass} htmlFor="ifs-ch">
                  Channels
                </label>
                <input
                  id="ifs-ch"
                  className={inputClass}
                  value={input.channels}
                  disabled={input.colorMode !== 'custom-channels'}
                  onChange={(e) => patch({ channels: e.target.value })}
                  inputMode="numeric"
                />
                <FieldError message={errors.channels} />
              </div>
            </div>
          ) : null}
        </details>
      </div>

      <div className={`${outClass} space-y-3`}>
        <h3 className="text-[13px] font-semibold text-accent">
          Image file size result
        </h3>
        <div>
          <label className={labelClass} htmlFor="ifs-size">
            File size
          </label>
          <div className="grid grid-cols-[1fr_7.5rem] gap-2">
            <input
              id="ifs-size"
              className={`${resultInputClass} font-semibold`}
              readOnly
              disabled
              value={
                result
                  ? formatSizeValue(result.primaryValue, input.sizeUnit)
                  : ''
              }
            />
            <select
              className={selectClass}
              value={input.sizeUnit}
              onChange={(e) =>
                patch({ sizeUnit: e.target.value as SizeUnit })
              }
              aria-label="File size unit"
            >
              {SIZE_UNITS.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          {result ? (
            <button
              type="button"
              className="mt-1 text-xs text-primary underline-offset-2 hover:underline"
              onClick={() =>
                patch({
                  sizeUnit: pickDefaultSizeUnit(result.totalBytes),
                })
              }
            >
              Auto-pick readable unit
            </button>
          ) : null}
          <FieldError message={errors.sizeUnit} />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className="text-xs text-muted-foreground">Total pixels</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result
                  ? result.totalPixels.toLocaleString('en-US')
                  : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Bits per pixel</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={result ? String(result.bitsPerPixel) : ''}
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Total bits</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result ? result.totalBits.toLocaleString('en-US') : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Total bytes</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result ? result.totalBytes.toLocaleString('en-US') : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">KiB (binary)</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result
                  ? formatSizeValue(result.kib, 'KiB')
                  : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">MiB (binary)</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result
                  ? formatSizeValue(result.mib, 'MiB')
                  : ''
              }
            />
          </div>
        </div>

        {result?.printWidth != null &&
        result.printHeight != null &&
        result.printUnitLabel ? (
          <p className="text-xs text-muted-foreground">
            Print size at {result.resolution}{' '}
            {result.resolutionUnit?.toUpperCase()}: ≈{' '}
            {result.printWidth.toPrecision(4)} ×{' '}
            {result.printHeight.toPrecision(4)} {result.printUnitLabel}
          </p>
        ) : null}

        {result?.explanation ? (
          <p className="text-sm text-accent">{result.explanation}</p>
        ) : null}
        <p className="text-xs text-muted-foreground">
          This is the estimated uncompressed image size. Actual image file
          sizes may vary depending on the image format, compression, metadata,
          and encoding.
        </p>
      </div>

      <PixelDiagram />
    </div>
  );
}
