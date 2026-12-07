'use client';

import { HyperfocalDiagram } from './HyperfocalDiagram';
import { cocFromSensorMm, formatDistanceMm } from './calculation';
import {
  APERTURE_PRESETS,
  FOCAL_UNITS,
  GUIDANCE_NOTE,
  LENGTH_UNITS,
  SENSOR_PRESETS,
  type FocusMode,
  type HyperfocalFieldErrors,
  type HyperfocalInput,
  type HyperfocalResult,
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
  input: HyperfocalInput;
  errors: HyperfocalFieldErrors;
  result: HyperfocalResult | null;
  onChange: (next: HyperfocalInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function HyperfocalDistanceForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<HyperfocalInput>) =>
    onChange({ ...input, ...partial });

  const applyPreset = (sensorPreset: SensorPresetId) => {
    const preset = SENSOR_PRESETS.find((p) => p.id === sensorPreset);
    if (!preset) {
      patch({ sensorPreset });
      return;
    }
    if (sensorPreset === 'custom') {
      patch({
        sensorPreset,
        sensorWidthMm: String(preset.widthMm),
        sensorHeightMm: String(preset.heightMm),
        cocAuto: true,
        cocMm: String(
          Number(cocFromSensorMm(preset.widthMm, preset.heightMm).toPrecision(4)),
        ),
      });
      return;
    }
    patch({
      sensorPreset,
      sensorWidthMm: String(preset.widthMm),
      sensorHeightMm: String(preset.heightMm),
      cocAuto: true,
      cocMm: String(preset.cocMm),
    });
  };

  const syncCustomCoc = (widthRaw: string, heightRaw: string) => {
    const w = Number(widthRaw.trim());
    const h = Number(heightRaw.trim());
    if (!(w > 0) || !(h > 0) || !input.cocAuto) {
      patch({
        sensorPreset: 'custom',
        sensorWidthMm: widthRaw,
        sensorHeightMm: heightRaw,
      });
      return;
    }
    const c = cocFromSensorMm(w, h);
    patch({
      sensorPreset: 'custom',
      sensorWidthMm: widthRaw,
      sensorHeightMm: heightRaw,
      cocMm: Number.isFinite(c) ? String(Number(c.toPrecision(4))) : input.cocMm,
    });
  };

  const presetNote = SENSOR_PRESETS.find(
    (p) => p.id === input.sensorPreset,
  )?.note;

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <h3 className="mb-3 text-sm font-semibold text-accent">
          Camera settings
        </h3>

        <label className={labelClass} htmlFor="hf-sensor">
          Sensor size
        </label>
        <select
          id="hf-sensor"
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
        {presetNote ? (
          <p className="mt-1 text-xs text-muted-foreground">{presetNote}</p>
        ) : null}

        {input.sensorPreset === 'custom' ? (
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div>
              <label className={labelClass} htmlFor="hf-w">
                Width (mm)
              </label>
              <input
                id="hf-w"
                className={inputClass}
                value={input.sensorWidthMm}
                onChange={(e) =>
                  syncCustomCoc(e.target.value, input.sensorHeightMm)
                }
                inputMode="decimal"
              />
              <FieldError message={errors.sensorWidthMm} />
            </div>
            <div>
              <label className={labelClass} htmlFor="hf-h">
                Height (mm)
              </label>
              <input
                id="hf-h"
                className={inputClass}
                value={input.sensorHeightMm}
                onChange={(e) =>
                  syncCustomCoc(input.sensorWidthMm, e.target.value)
                }
                inputMode="decimal"
              />
              <FieldError message={errors.sensorHeightMm} />
            </div>
          </div>
        ) : null}

        <div className="mt-3">
          <label className={labelClass} htmlFor="hf-f">
            Lens focal length
          </label>
          <div className="grid grid-cols-[1fr_5.5rem] gap-2">
            <input
              id="hf-f"
              className={inputClass}
              value={input.focalLength}
              onChange={(e) => patch({ focalLength: e.target.value })}
              inputMode="decimal"
              placeholder="e.g. 50"
            />
            <select
              className={selectClass}
              value={input.focalUnit}
              onChange={(e) =>
                patch({ focalUnit: e.target.value as LengthUnit })
              }
              aria-label="Focal length unit"
            >
              {FOCAL_UNITS.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.focalLength} />
          <FieldError message={errors.focalUnit} />
        </div>

        <div className="mt-3">
          <label className={labelClass} htmlFor="hf-n">
            Aperture (f-number)
          </label>
          <div className="grid grid-cols-[1fr_auto] gap-2">
            <input
              id="hf-n"
              className={inputClass}
              value={input.aperture}
              onChange={(e) => patch({ aperture: e.target.value })}
              inputMode="decimal"
              placeholder="e.g. 8"
            />
            <select
              className={selectClass}
              aria-label="Aperture presets"
              value=""
              onChange={(e) => {
                if (e.target.value) patch({ aperture: e.target.value });
              }}
            >
              <option value="">Presets</option>
              {APERTURE_PRESETS.map((a) => (
                <option key={a} value={String(a)}>
                  f/{a}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.aperture} />
        </div>

        <div className="mt-3">
          <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
            <label className={labelClass} htmlFor="hf-coc">
              Circle of confusion (mm)
            </label>
            <label className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <input
                type="checkbox"
                checked={input.cocAuto}
                onChange={(e) => {
                  const cocAuto = e.target.checked;
                  if (cocAuto && input.sensorPreset !== 'custom') {
                    const preset = SENSOR_PRESETS.find(
                      (p) => p.id === input.sensorPreset,
                    );
                    patch({
                      cocAuto,
                      cocMm: preset ? String(preset.cocMm) : input.cocMm,
                    });
                    return;
                  }
                  if (cocAuto && input.sensorPreset === 'custom') {
                    const w = Number(input.sensorWidthMm);
                    const h = Number(input.sensorHeightMm);
                    const c =
                      w > 0 && h > 0 ? cocFromSensorMm(w, h) : Number.NaN;
                    patch({
                      cocAuto,
                      cocMm: Number.isFinite(c)
                        ? String(Number(c.toPrecision(4)))
                        : input.cocMm,
                    });
                    return;
                  }
                  patch({ cocAuto });
                }}
              />
              Auto from sensor
            </label>
          </div>
          <input
            id="hf-coc"
            className={inputClass}
            value={input.cocMm}
            disabled={input.cocAuto && input.sensorPreset !== 'custom'}
            onChange={(e) =>
              patch({
                cocMm: e.target.value,
                cocAuto: false,
                sensorPreset:
                  input.sensorPreset === 'custom'
                    ? 'custom'
                    : input.sensorPreset,
              })
            }
            inputMode="decimal"
          />
          <p className="mt-1 text-xs text-muted-foreground">
            Smaller CoC → larger hyperfocal distance (stricter sharpness).
          </p>
          <FieldError message={errors.cocMm} />
        </div>

        <div className="mt-3">
          <label className={labelClass} htmlFor="hf-unit">
            Result distance unit
          </label>
          <select
            id="hf-unit"
            className={selectClass}
            value={input.distanceUnit}
            onChange={(e) =>
              patch({ distanceUnit: e.target.value as LengthUnit })
            }
          >
            {LENGTH_UNITS.map((u) => (
              <option key={u.id} value={u.id}>
                {u.label}
              </option>
            ))}
          </select>
          <FieldError message={errors.distanceUnit} />
        </div>

        <details className="mt-3 rounded-lg border border-border bg-white px-3 py-2">
          <summary className="cursor-pointer text-sm font-medium text-accent">
            Advanced: custom focus distance
          </summary>
          <p className="mt-2 text-xs text-muted-foreground">
            Default focuses at the hyperfocal distance (far limit → infinity).
            Choose a custom focus distance to compute near/far for that subject.
          </p>
          <div className="mt-2">
            <label className={labelClass} htmlFor="hf-focus-mode">
              Focus mode
            </label>
            <select
              id="hf-focus-mode"
              className={selectClass}
              value={input.focusMode}
              onChange={(e) =>
                patch({ focusMode: e.target.value as FocusMode })
              }
            >
              <option value="hyperfocal">Focus at hyperfocal (default)</option>
              <option value="custom">Custom focus distance</option>
            </select>
          </div>
          {input.focusMode === 'custom' ? (
            <div className="mt-2">
              <label className={labelClass} htmlFor="hf-focus">
                Focus distance
              </label>
              <div className="grid grid-cols-[1fr_5.5rem] gap-2">
                <input
                  id="hf-focus"
                  className={inputClass}
                  value={input.focusDistance}
                  onChange={(e) => patch({ focusDistance: e.target.value })}
                  inputMode="decimal"
                  placeholder="e.g. 5"
                />
                <select
                  className={selectClass}
                  value={input.distanceUnit}
                  onChange={(e) =>
                    patch({ distanceUnit: e.target.value as LengthUnit })
                  }
                  aria-label="Focus distance unit"
                >
                  {LENGTH_UNITS.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.label}
                    </option>
                  ))}
                </select>
              </div>
              <FieldError message={errors.focusDistance} />
            </div>
          ) : null}
        </details>
      </div>

      <div className={`${outClass} space-y-3`}>
        <h3 className="text-[13px] font-semibold text-accent">Results</h3>
        <div>
          <p className="text-xs text-muted-foreground">Hyperfocal distance</p>
          <input
            className={`${resultInputClass} font-semibold`}
            readOnly
            disabled
            value={
              result
                ? formatDistanceMm(
                    result.hyperfocalMm,
                    input.distanceUnit,
                    false,
                  )
                : ''
            }
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className="text-xs text-muted-foreground">
              Hyperfocal near limit
            </p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result
                  ? formatDistanceMm(
                      result.nearLimitMm,
                      input.distanceUnit,
                      false,
                    )
                  : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">
              Hyperfocal far limit
            </p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result
                  ? formatDistanceMm(
                      result.farLimitMm,
                      input.distanceUnit,
                      result.farIsInfinity,
                    )
                  : ''
              }
            />
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className="text-xs text-muted-foreground">Circle of confusion</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={result ? `${result.cocMm} mm` : ''}
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Total depth of field</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result
                  ? formatDistanceMm(
                      result.totalDofMm,
                      input.distanceUnit,
                      result.totalIsInfinity,
                    )
                  : ''
              }
            />
          </div>
        </div>
        {result?.explanation ? (
          <p className="text-sm text-accent">{result.explanation}</p>
        ) : null}
      </div>

      {result ? (
        <HyperfocalDiagram result={result} unit={input.distanceUnit} />
      ) : null}
    </div>
  );
}
