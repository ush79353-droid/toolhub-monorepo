'use client';

import { DofDiagram } from './DofDiagram';
import { formatDistanceMm } from './calculation';
import {
  APERTURE_PRESETS,
  GUIDANCE_NOTE,
  LENGTH_UNITS,
  SENSOR_PRESETS,
  type DepthOfFieldFieldErrors,
  type DepthOfFieldInput,
  type DepthOfFieldResult,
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
  input: DepthOfFieldInput;
  errors: DepthOfFieldFieldErrors;
  result: DepthOfFieldResult | null;
  onChange: (next: DepthOfFieldInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function DepthOfFieldForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<DepthOfFieldInput>) =>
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
      cocMm: String(preset.cocMm),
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

        <label className={labelClass} htmlFor="dof-preset">
          Camera sensor format
        </label>
        <select
          id="dof-preset"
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

        <div className="mt-3">
          <label className={labelClass} htmlFor="dof-coc">
            Circle of confusion (mm)
          </label>
          <input
            id="dof-coc"
            className={inputClass}
            value={input.cocMm}
            onChange={(e) =>
              patch({
                cocMm: e.target.value,
                sensorPreset: 'custom',
              })
            }
            inputMode="decimal"
          />
          <FieldError message={errors.cocMm} />
        </div>

        <div className="mt-3">
          <label className={labelClass} htmlFor="dof-f">
            Focal length (mm)
          </label>
          <input
            id="dof-f"
            className={inputClass}
            value={input.focalLength}
            onChange={(e) => patch({ focalLength: e.target.value })}
            inputMode="decimal"
            placeholder="e.g. 50"
          />
          <FieldError message={errors.focalLength} />
        </div>

        <div className="mt-3">
          <label className={labelClass} htmlFor="dof-n">
            Aperture (f-number)
          </label>
          <div className="grid grid-cols-[1fr_auto] gap-2">
            <input
              id="dof-n"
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
        </div>

        <div className="mt-3">
          <label className={labelClass} htmlFor="dof-s">
            Subject focusing distance
          </label>
          <div className="grid grid-cols-[1fr_5.5rem] gap-2">
            <input
              id="dof-s"
              className={inputClass}
              value={input.subjectDistance}
              onChange={(e) => patch({ subjectDistance: e.target.value })}
              inputMode="decimal"
              placeholder="e.g. 2"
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
          <FieldError message={errors.subjectDistance} />
          <FieldError message={errors.distanceUnit} />
        </div>
      </div>

      <div className={`${outClass} space-y-3`}>
        <h3 className="text-[13px] font-semibold text-accent">
          Depth of field results
        </h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className="text-xs text-muted-foreground">Near focus limit</p>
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
            <p className="text-xs text-muted-foreground">Far focus limit</p>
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
          <div>
            <p className="text-xs text-muted-foreground">Hyperfocal distance</p>
            <input
              className={resultInputClass}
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
          <div>
            <p className="text-xs text-muted-foreground">In front of subject</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result
                  ? formatDistanceMm(
                      result.frontDofMm,
                      input.distanceUnit,
                      false,
                    )
                  : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Behind subject</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result
                  ? formatDistanceMm(
                      result.rearDofMm,
                      input.distanceUnit,
                      result.rearIsInfinity,
                    )
                  : ''
              }
            />
          </div>
        </div>
        {result?.explanation ? (
          <p className="text-sm text-accent">{result.explanation}</p>
        ) : null}
        {result?.atOrBeyondHyperfocal ? (
          <p className="text-xs text-muted-foreground">
            Subject is at or beyond hyperfocal distance — far limit is Infinity
            and the near limit is roughly half of H for large H ≫ f.
          </p>
        ) : null}
      </div>

      {result ? (
        <DofDiagram result={result} unit={input.distanceUnit} />
      ) : null}
    </div>
  );
}
