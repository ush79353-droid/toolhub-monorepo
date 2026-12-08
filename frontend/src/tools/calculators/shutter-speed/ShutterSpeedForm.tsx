'use client';

import { ShutterSpeedScale } from './ShutterSpeedScale';
import {
  APERTURE_PRESETS,
  GUIDANCE_NOTE,
  ISO_PRESETS,
  LIGHTING_PRESETS,
  type AperturePresetId,
  type CalcMode,
  type IsoPresetId,
  type LightingId,
  type ShutterSpeedFieldErrors,
  type ShutterSpeedInput,
  type ShutterSpeedResult,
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
  input: ShutterSpeedInput;
  errors: ShutterSpeedFieldErrors;
  result: ShutterSpeedResult | null;
  onEdit: (patch: Partial<ShutterSpeedInput>) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="mt-0.5 text-sm font-semibold tabular-nums text-accent">
        {value}
      </p>
    </div>
  );
}

export function ShutterSpeedForm({ input, errors, result, onEdit }: Props) {
  const lighting = LIGHTING_PRESETS.find((p) => p.id === input.lighting);
  const apertureEditable = input.mode !== 'aperture';
  const isoEditable = input.mode !== 'iso';
  const shutterEditable = input.mode !== 'shutter';

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <h3 className="mb-3 text-sm font-semibold text-accent">Scene setting</h3>
        <label className={labelClass} htmlFor="sh-mode">
          Calculation mode
        </label>
        <select
          id="sh-mode"
          className={selectClass}
          value={input.mode}
          onChange={(e) => onEdit({ mode: e.target.value as CalcMode })}
        >
          <option value="shutter">Solve shutter speed</option>
          <option value="aperture">Solve aperture</option>
          <option value="iso">Solve ISO</option>
        </select>

        <div className="mt-3">
          <label className={labelClass} htmlFor="sh-light">
            Lighting condition
          </label>
          <select
            id="sh-light"
            className={selectClass}
            value={input.lighting}
            onChange={(e) =>
              onEdit({ lighting: e.target.value as LightingId })
            }
          >
            {LIGHTING_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-muted-foreground">
            {lighting
              ? `${lighting.note}${lighting.ev100 != null ? ` · EV₁₀₀ ≈ ${lighting.ev100}` : ''}`
              : null}
            . Presets are estimates, not meter readings.
          </p>
        </div>

        {input.lighting === 'custom' ? (
          <div className="mt-3">
            <label className={labelClass} htmlFor="sh-ev">
              Custom EV₁₀₀
            </label>
            <input
              id="sh-ev"
              className={inputClass}
              value={input.customEv}
              onChange={(e) => onEdit({ customEv: e.target.value })}
              inputMode="decimal"
            />
            <FieldError message={errors.customEv} />
          </div>
        ) : null}

        <div className="mt-3">
          <label className={labelClass} htmlFor="sh-comp">
            Exposure compensation (EV)
          </label>
          <input
            id="sh-comp"
            className={inputClass}
            value={input.compensationEv}
            onChange={(e) => onEdit({ compensationEv: e.target.value })}
            inputMode="decimal"
            placeholder="0"
          />
          <FieldError message={errors.compensationEv} />
          <p className="mt-1 text-xs text-muted-foreground">
            Positive values brighten (lengthen shutter when solving t).
          </p>
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className="mb-3 text-sm font-semibold text-accent">
          Camera settings
        </h3>

        <label className={labelClass} htmlFor="sh-ap">
          Aperture (f-stop)
        </label>
        <select
          id="sh-ap"
          className={selectClass}
          value={input.aperturePreset}
          onChange={(e) =>
            onEdit({ aperturePreset: e.target.value as AperturePresetId })
          }
          disabled={!apertureEditable}
        >
          {APERTURE_PRESETS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>
        {(input.aperturePreset === 'custom' || input.mode === 'aperture') && (
          <div className="mt-2">
            <input
              className={apertureEditable ? inputClass : resultInputClass}
              value={input.customAperture}
              onChange={(e) => onEdit({ customAperture: e.target.value })}
              inputMode="decimal"
              readOnly={!apertureEditable}
              aria-label="Custom aperture"
            />
            <FieldError message={errors.customAperture} />
          </div>
        )}

        <div className="mt-3">
          <label className={labelClass} htmlFor="sh-iso">
            Film or camera sensor ISO sensitivity
          </label>
          <select
            id="sh-iso"
            className={selectClass}
            value={input.isoPreset}
            onChange={(e) =>
              onEdit({ isoPreset: e.target.value as IsoPresetId })
            }
            disabled={!isoEditable}
          >
            {ISO_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
          {(input.isoPreset === 'custom' || input.mode === 'iso') && (
            <div className="mt-2">
              <input
                className={isoEditable ? inputClass : resultInputClass}
                value={input.customIso}
                onChange={(e) => onEdit({ customIso: e.target.value })}
                inputMode="numeric"
                readOnly={!isoEditable}
                aria-label="Custom ISO"
              />
              <FieldError message={errors.customIso} />
            </div>
          )}
        </div>

        <div className="mt-3">
          <label className={labelClass} htmlFor="sh-t">
            Duration of exposure
          </label>
          <input
            id="sh-t"
            className={shutterEditable ? inputClass : resultInputClass}
            value={input.shutterSeconds}
            onChange={(e) => onEdit({ shutterSeconds: e.target.value })}
            readOnly={!shutterEditable}
            placeholder="1/125 or 2"
          />
          <FieldError message={errors.shutterSeconds} />
          {result ? (
            <p className="mt-1 text-xs text-muted-foreground">
              Exact {result.shutterSeconds.toPrecision(5)} s (
              {result.shutterMs.toPrecision(5)} ms) · nearest standard{' '}
              {result.nearestStandardLabel}
              {Math.abs(result.stopsFromNearest) > 0.05
                ? ` (${result.stopsFromNearest > 0 ? '+' : ''}${result.stopsFromNearest.toFixed(2)} stops from exact)`
                : ''}
            </p>
          ) : null}
        </div>
      </div>

      <div className={outClass}>
        <h3 className="text-sm font-semibold text-accent">Results</h3>
        {result ? (
          <>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <Metric label="Recommended shutter" value={result.shutterLabel} />
              <Metric
                label="Nearest standard"
                value={result.nearestStandardLabel}
              />
              <Metric label="Aperture" value={`f/${result.aperture}`} />
              <Metric label="ISO" value={String(Math.round(result.iso * 10) / 10)} />
              <Metric
                label="Scene EV₁₀₀"
                value={String(result.sceneEv100)}
              />
              <Metric
                label="Camera EV₁₀₀"
                value={result.cameraEv100.toFixed(2)}
              />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              {result.explanation}
            </p>
          </>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            Enter valid scene and camera settings to calculate exposure.
          </p>
        )}
      </div>

      <ShutterSpeedScale
        shutterSeconds={result?.shutterSeconds ?? null}
      />
    </div>
  );
}
