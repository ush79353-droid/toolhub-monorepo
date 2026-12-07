'use client';

import {
  formatDegrees,
  formatLength,
  mmToUnit,
} from './calculation';
import {
  GUIDANCE_NOTE,
  LENGTH_UNITS,
  MODE_OPTIONS,
  SENSOR_PRESETS,
  type CalcMode,
  type CameraFovFieldErrors,
  type CameraFovInput,
  type CameraFovResult,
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
const radioRowClass =
  'flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-4 text-sm text-accent';

interface Props {
  input: CameraFovInput;
  errors: CameraFovFieldErrors;
  result: CameraFovResult | null;
  onChange: (next: CameraFovInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function CameraFovForm({ input, errors, result, onChange }: Props) {
  const patch = (partial: Partial<CameraFovInput>) =>
    onChange({ ...input, ...partial });

  const applyPreset = (sensorPreset: SensorPresetId) => {
    const preset = SENSOR_PRESETS.find((p) => p.id === sensorPreset);
    if (!preset) {
      patch({ sensorPreset });
      return;
    }
    if (sensorPreset === 'custom') {
      patch({ sensorPreset, sensorUnit: 'mm' });
      return;
    }
    // Convert preset mm into current sensor unit for display.
    const w = mmToUnit(preset.widthMm, input.sensorUnit);
    const h = mmToUnit(preset.heightMm, input.sensorUnit);
    patch({
      sensorPreset,
      sensorWidth: String(Number(w.toPrecision(8))),
      sensorHeight: String(Number(h.toPrecision(8))),
    });
  };

  const showFocal = input.mode !== 'focal-length';
  const showDistance = input.mode !== 'distance';
  const showCoverage = input.mode !== 'fov';

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <p className={labelClass}>I want to calculate…</p>
        <div className={radioRowClass} role="radiogroup" aria-label="Mode">
          {MODE_OPTIONS.map((opt) => (
            <label key={opt.id} className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="fov-mode"
                checked={input.mode === opt.id}
                onChange={() => patch({ mode: opt.id as CalcMode })}
              />
              <span
                className={
                  input.mode === opt.id ? 'font-medium' : 'font-normal'
                }
              >
                {opt.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="fov-preset">
          Sensor size
        </label>
        <select
          id="fov-preset"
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
        <div className="mt-3 grid grid-cols-[1fr_1fr_5.5rem] gap-2">
          <div>
            <label className="text-xs text-muted-foreground" htmlFor="fov-sw">
              Width
            </label>
            <input
              id="fov-sw"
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
            <label className="text-xs text-muted-foreground" htmlFor="fov-sh">
              Height
            </label>
            <input
              id="fov-sh"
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
          <div>
            <label className="text-xs text-muted-foreground" htmlFor="fov-su">
              Unit
            </label>
            <select
              id="fov-su"
              className={selectClass}
              value={input.sensorUnit}
              onChange={(e) =>
                patch({ sensorUnit: e.target.value as LengthUnit })
              }
            >
              {LENGTH_UNITS.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        {result ? (
          <p className="mt-2 text-xs text-muted-foreground">
            Diagonal {formatLength(result.sensorDiagonalMm, 'mm')} · crop factor{' '}
            {result.cropFactor.toFixed(3)}× vs full-frame
          </p>
        ) : null}
      </div>

      {showFocal ? (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="fov-f">
            Focal length (f)
          </label>
          <div className="grid grid-cols-[1fr_5.5rem] gap-2">
            <input
              id="fov-f"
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

      {showDistance ? (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="fov-d">
            Distance (D)
          </label>
          <div className="grid grid-cols-[1fr_5.5rem] gap-2">
            <input
              id="fov-d"
              className={inputClass}
              value={input.distance}
              onChange={(e) => patch({ distance: e.target.value })}
              inputMode="decimal"
              placeholder="e.g. 5"
            />
            <select
              className={selectClass}
              value={input.distanceUnit}
              onChange={(e) =>
                patch({ distanceUnit: e.target.value as LengthUnit })
              }
              aria-label="Distance unit"
            >
              {LENGTH_UNITS.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.distance} />
        </div>
      ) : null}

      {showCoverage ? (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="fov-cov">
            Desired coverage
          </label>
          <div className="mb-2 flex flex-wrap gap-3 text-sm text-accent">
            {(
              [
                { id: 'horizontal', label: 'Horizontal' },
                { id: 'vertical', label: 'Vertical' },
                { id: 'diagonal', label: 'Diagonal' },
              ] as const
            ).map((opt) => (
              <label key={opt.id} className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="fov-axis"
                  checked={input.coverageAxis === opt.id}
                  onChange={() => patch({ coverageAxis: opt.id })}
                />
                {opt.label}
              </label>
            ))}
          </div>
          <div className="grid grid-cols-[1fr_5.5rem] gap-2">
            <input
              id="fov-cov"
              className={inputClass}
              value={input.coverage}
              onChange={(e) => patch({ coverage: e.target.value })}
              inputMode="decimal"
            />
            <select
              className={selectClass}
              value={input.coverageUnit}
              onChange={(e) =>
                patch({ coverageUnit: e.target.value as LengthUnit })
              }
              aria-label="Coverage unit"
            >
              {LENGTH_UNITS.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.coverage} />
        </div>
      ) : null}

      <div className={`${outClass} space-y-3`}>
        <p className="text-[13px] font-semibold text-accent">Results</p>
        <div className="grid gap-3 sm:grid-cols-3">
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
          <div>
            <p className="text-xs text-muted-foreground">AOV diagonal</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={result ? formatDegrees(result.aovDDeg) : ''}
            />
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <p className="text-xs text-muted-foreground">FOV horizontal</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result?.fovHMm != null
                  ? formatLength(
                      result.fovHMm,
                      input.mode === 'fov'
                        ? input.distanceUnit
                        : input.coverageUnit,
                    )
                  : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">FOV vertical</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result?.fovVMm != null
                  ? formatLength(
                      result.fovVMm,
                      input.mode === 'fov'
                        ? input.distanceUnit
                        : input.coverageUnit,
                    )
                  : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">FOV diagonal</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result?.fovDMm != null
                  ? formatLength(
                      result.fovDMm,
                      input.mode === 'fov'
                        ? input.distanceUnit
                        : input.coverageUnit,
                    )
                  : ''
              }
            />
          </div>
        </div>
        {result?.requiredDistanceMm != null ? (
          <p className="text-sm font-medium text-accent">
            Required distance:{' '}
            {formatLength(result.requiredDistanceMm, input.distanceUnit)}
          </p>
        ) : null}
        {result?.requiredFocalMm != null ? (
          <p className="text-sm font-medium text-accent">
            Required focal length:{' '}
            {formatLength(result.requiredFocalMm, input.focalUnit)}
          </p>
        ) : null}
        {result?.explanation ? (
          <p className="text-sm text-accent">{result.explanation}</p>
        ) : null}
      </div>
    </div>
  );
}
