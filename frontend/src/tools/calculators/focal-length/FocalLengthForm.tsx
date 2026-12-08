'use client';

import Link from 'next/link';
import {
  formatDegrees,
  formatLengthMm,
} from './calculation';
import {
  GUIDANCE_NOTE,
  LENGTH_UNITS,
  MODE_OPTIONS,
  SENSOR_PRESETS,
  SIZE_UNITS,
  type CalcMode,
  type FocalLengthFieldErrors,
  type FocalLengthInput,
  type FocalLengthResult,
  type LengthUnit,
  type SensorPresetId,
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
  input: FocalLengthInput;
  errors: FocalLengthFieldErrors;
  result: FocalLengthResult | null;
  onChange: (next: FocalLengthInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function FocalLengthForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<FocalLengthInput>) =>
    onChange({ ...input, ...partial });

  const applyPreset = (sensorPreset: SensorPresetId) => {
    const preset = SENSOR_PRESETS.find((p) => p.id === sensorPreset);
    if (!preset) {
      patch({ sensorPreset });
      return;
    }
    if (sensorPreset === 'custom') {
      patch({ sensorPreset });
      return;
    }
    patch({
      sensorPreset,
      sensorWidth: String(preset.widthMm),
      sensorHeight: String(preset.heightMm),
    });
  };

  const showSizes = input.mode === 'focal-from-sizes';
  const showObjectDistance =
    input.mode === 'focal-from-sizes' ||
    input.mode === 'focal-from-distances' ||
    input.mode === 'image-distance';
  const showImageDistanceInput = input.mode === 'focal-from-distances';
  const showFocalInput =
    input.mode === 'image-distance' || input.mode === 'aov-only';

  const displayUnit = input.focalLengthUnit;

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="fl-mode">
          Calculation mode
        </label>
        <select
          id="fl-mode"
          className={selectClass}
          value={input.mode}
          onChange={(e) => patch({ mode: e.target.value as CalcMode })}
        >
          {MODE_OPTIONS.map((m) => (
            <option key={m.id} value={m.id}>
              {m.label}
            </option>
          ))}
        </select>
      </div>

      {showSizes ? (
        <>
          <div className={sectionClass}>
            <label className={labelClass} htmlFor="fl-os">
              Object size
            </label>
            <div className="grid grid-cols-[1fr_5.5rem] gap-2">
              <input
                id="fl-os"
                className={inputClass}
                value={input.objectSize}
                onChange={(e) => patch({ objectSize: e.target.value })}
                inputMode="decimal"
              />
              <select
                className={selectClass}
                value={input.objectSizeUnit}
                onChange={(e) =>
                  patch({ objectSizeUnit: e.target.value as LengthUnit })
                }
                aria-label="Object size unit"
              >
                {LENGTH_UNITS.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
            <FieldError message={errors.objectSize} />
          </div>

          <div className={sectionClass}>
            <label className={labelClass} htmlFor="fl-is">
              Image size
            </label>
            <div className="grid grid-cols-[1fr_5.5rem] gap-2">
              <input
                id="fl-is"
                className={inputClass}
                value={input.imageSize}
                onChange={(e) => patch({ imageSize: e.target.value })}
                inputMode="decimal"
              />
              <select
                className={selectClass}
                value={input.imageSizeUnit}
                onChange={(e) =>
                  patch({ imageSizeUnit: e.target.value as LengthUnit })
                }
                aria-label="Image size unit"
              >
                {SIZE_UNITS.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
            <FieldError message={errors.imageSize} />
          </div>
        </>
      ) : null}

      {showObjectDistance ? (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="fl-od">
            Object distance
          </label>
          <div className="grid grid-cols-[1fr_5.5rem] gap-2">
            <input
              id="fl-od"
              className={inputClass}
              value={input.objectDistance}
              onChange={(e) => patch({ objectDistance: e.target.value })}
              inputMode="decimal"
            />
            <select
              className={selectClass}
              value={input.objectDistanceUnit}
              onChange={(e) =>
                patch({ objectDistanceUnit: e.target.value as LengthUnit })
              }
              aria-label="Object distance unit"
            >
              {LENGTH_UNITS.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.objectDistance} />
        </div>
      ) : null}

      {showImageDistanceInput ? (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="fl-id">
            Image distance
          </label>
          <div className="grid grid-cols-[1fr_5.5rem] gap-2">
            <input
              id="fl-id"
              className={inputClass}
              value={input.imageDistance}
              onChange={(e) => patch({ imageDistance: e.target.value })}
              inputMode="decimal"
            />
            <select
              className={selectClass}
              value={input.imageDistanceUnit}
              onChange={(e) =>
                patch({ imageDistanceUnit: e.target.value as LengthUnit })
              }
              aria-label="Image distance unit"
            >
              {LENGTH_UNITS.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.imageDistance} />
        </div>
      ) : null}

      {showFocalInput ? (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="fl-f">
            Focal length
          </label>
          <div className="grid grid-cols-[1fr_5.5rem] gap-2">
            <input
              id="fl-f"
              className={inputClass}
              value={input.focalLength}
              onChange={(e) => patch({ focalLength: e.target.value })}
              inputMode="decimal"
            />
            <select
              className={selectClass}
              value={input.focalLengthUnit}
              onChange={(e) =>
                patch({ focalLengthUnit: e.target.value as LengthUnit })
              }
              aria-label="Focal length unit"
            >
              {LENGTH_UNITS.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.focalLength} />
        </div>
      ) : null}

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="fl-sensor">
          Camera sensor
        </label>
        <select
          id="fl-sensor"
          className={selectClass}
          value={input.sensorPreset}
          onChange={(e) => applyPreset(e.target.value as SensorPresetId)}
        >
          {SENSOR_PRESETS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <div>
            <label className="text-xs text-muted-foreground" htmlFor="fl-sw">
              Width (mm)
            </label>
            <input
              id="fl-sw"
              className={inputClass}
              value={input.sensorWidth}
              onChange={(e) =>
                patch({
                  sensorWidth: e.target.value,
                  sensorPreset: 'custom',
                })
              }
              inputMode="decimal"
            />
            <FieldError message={errors.sensorWidth} />
          </div>
          <div>
            <label className="text-xs text-muted-foreground" htmlFor="fl-sh">
              Height (mm)
            </label>
            <input
              id="fl-sh"
              className={inputClass}
              value={input.sensorHeight}
              onChange={(e) =>
                patch({
                  sensorHeight: e.target.value,
                  sensorPreset: 'custom',
                })
              }
              inputMode="decimal"
            />
            <FieldError message={errors.sensorHeight} />
          </div>
        </div>
      </div>

      <div className={`${outClass} space-y-3`}>
        <p className="text-[13px] font-semibold text-accent">Results</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className="text-xs text-muted-foreground">Magnification</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result?.magnification != null
                  ? `${Number(result.magnification.toPrecision(5))}×`
                  : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Focal length</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result
                  ? formatLengthMm(result.focalLengthMm, displayUnit)
                  : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Image distance</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result
                  ? formatLengthMm(result.imageDistanceMm, displayUnit)
                  : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Object distance</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result
                  ? formatLengthMm(result.objectDistanceMm, displayUnit)
                  : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">AOV horizontal</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={result ? formatDegrees(result.aovHDeg) : ''}
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">AOV vertical</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={result ? formatDegrees(result.aovVDeg) : ''}
            />
          </div>
          <div className="sm:col-span-2">
            <p className="text-xs text-muted-foreground">AOV diagonal</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={result ? formatDegrees(result.aovDDeg) : ''}
            />
          </div>
        </div>
        {result?.explanation ? (
          <p className="text-sm text-accent">{result.explanation}</p>
        ) : null}
        <p className="text-xs text-muted-foreground">
          Related:{' '}
          <Link
            href="/tools/camera-field-of-view-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Camera Field of View Calculator
          </Link>
        </p>
      </div>
    </div>
  );
}
