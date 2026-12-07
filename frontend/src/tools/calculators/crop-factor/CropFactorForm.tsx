'use client';

import { CropFactorDiagram } from './CropFactorDiagram';
import { formatCropFactor } from './calculation';
import {
  APERTURE_PRESETS,
  GUIDANCE_NOTE,
  MODE_OPTIONS,
  SENSOR_PRESETS,
  type CalcMode,
  type CropFactorFieldErrors,
  type CropFactorInput,
  type CropFactorResult,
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
  input: CropFactorInput;
  errors: CropFactorFieldErrors;
  result: CropFactorResult | null;
  onChange: (next: CropFactorInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function CropFactorForm({ input, errors, result, onChange }: Props) {
  const patch = (partial: Partial<CropFactorInput>) =>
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

  const presetNote = SENSOR_PRESETS.find(
    (p) => p.id === input.sensorPreset,
  )?.note;

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <h3 className="mb-3 text-sm font-semibold text-accent">
          Tell us about your camera…
        </h3>

        <label className={labelClass} htmlFor="cf-mode">
          Calculation mode
        </label>
        <select
          id="cf-mode"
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

        <label className={`${labelClass} mt-3`} htmlFor="cf-preset">
          Sensor size
        </label>
        <select
          id="cf-preset"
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

        <div className="mt-3 grid grid-cols-2 gap-2">
          <div>
            <label className="text-xs text-muted-foreground" htmlFor="cf-sw">
              Sensor width (mm)
            </label>
            <input
              id="cf-sw"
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
            <label className="text-xs text-muted-foreground" htmlFor="cf-sh">
              Sensor height (mm)
            </label>
            <input
              id="cf-sh"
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

        {input.mode === 'to-equivalent' ? (
          <div className="mt-3">
            <label className={labelClass} htmlFor="cf-actual">
              Actual lens focal length (mm)
            </label>
            <input
              id="cf-actual"
              className={inputClass}
              value={input.actualFocal}
              onChange={(e) => patch({ actualFocal: e.target.value })}
              inputMode="decimal"
              placeholder="e.g. 50"
            />
            <FieldError message={errors.actualFocal} />
          </div>
        ) : (
          <div className="mt-3">
            <label className={labelClass} htmlFor="cf-eq">
              Desired 35mm equivalent (mm)
            </label>
            <input
              id="cf-eq"
              className={inputClass}
              value={input.equivalentFocal}
              onChange={(e) => patch({ equivalentFocal: e.target.value })}
              inputMode="decimal"
              placeholder="e.g. 75"
            />
            <FieldError message={errors.equivalentFocal} />
          </div>
        )}

        <div className="mt-3">
          <label className={labelClass} htmlFor="cf-ap">
            Aperture / f-number (optional)
          </label>
          <div className="grid grid-cols-[1fr_auto] gap-2">
            <input
              id="cf-ap"
              className={inputClass}
              value={input.aperture}
              onChange={(e) => patch({ aperture: e.target.value })}
              inputMode="decimal"
              placeholder="e.g. 2.8"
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
          <p className="mt-1 text-xs text-muted-foreground">
            Optional DOF-comparable f-number × CF — not an exposure change.
          </p>
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className="mb-3 text-sm font-semibold text-accent">
          35mm full-frame equivalents
        </h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className="text-xs text-muted-foreground">Actual focal length</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result
                  ? `${Number(result.actualFocalMm.toPrecision(6))} mm`
                  : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">
              Equivalent focal length
            </p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result
                  ? `${Number(result.equivalentFocalMm.toPrecision(6))} mm`
                  : ''
              }
            />
          </div>
        </div>
      </div>

      <div className={`${outClass} space-y-3`}>
        <p className="text-[13px] font-semibold text-accent">Results</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className="text-xs text-muted-foreground">Sensor diagonal</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result
                  ? `${Number(result.diagonalMm.toPrecision(5))} mm`
                  : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Crop factor</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={result ? formatCropFactor(result.cropFactor) : ''}
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Horizontal crop</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={result ? formatCropFactor(result.cropFactorH) : ''}
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Vertical crop</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={result ? formatCropFactor(result.cropFactorV) : ''}
            />
          </div>
        </div>
        {result?.equivalentAperture != null && result.aperture != null ? (
          <p className="text-sm text-accent">
            DOF-comparable aperture: f/{result.aperture} → ~f/
            {Number(result.equivalentAperture.toPrecision(4))} (exposure f-number
            unchanged)
          </p>
        ) : null}
        {result?.explanation ? (
          <p className="text-sm text-accent">{result.explanation}</p>
        ) : null}
      </div>

      {result ? (
        <CropFactorDiagram
          widthMm={result.widthMm}
          heightMm={result.heightMm}
          cropFactor={result.cropFactor}
        />
      ) : null}
    </div>
  );
}
