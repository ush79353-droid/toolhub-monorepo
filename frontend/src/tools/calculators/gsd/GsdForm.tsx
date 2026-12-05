'use client';

import {
  ALTITUDE_UNITS,
  FOCAL_UNITS,
  GUIDANCE_NOTE,
  SENSOR_UNITS,
  type AltitudeUnit,
  type FocalUnit,
  type GsdFieldErrors,
  type GsdInput,
  type GsdResult,
  type SensorUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: GsdInput;
  errors: GsdFieldErrors;
  result: GsdResult | null;
  onChange: (next: GsdInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function GsdForm({ input, errors, result, onChange }: Props) {
  const patch = (partial: Partial<GsdInput>) =>
    onChange({ ...input, ...partial });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="gsd-alt">
          Altitude (A)
        </label>
        <div className="flex gap-2">
          <input
            id="gsd-alt"
            type="text"
            inputMode="decimal"
            className={inputClass}
            placeholder="Enter altitude"
            value={input.altitude}
            onChange={(e) => patch({ altitude: e.target.value })}
            aria-invalid={Boolean(errors.altitude)}
          />
          <select
            className={selectClass}
            value={input.altitudeUnit}
            aria-label="Altitude unit"
            onChange={(e) =>
              patch({ altitudeUnit: e.target.value as AltitudeUnit })
            }
          >
            {ALTITUDE_UNITS.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors.altitude} />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="gsd-f">
          Focal length of camera (f)
        </label>
        <div className="flex gap-2">
          <input
            id="gsd-f"
            type="text"
            inputMode="decimal"
            className={inputClass}
            placeholder="Enter focal length"
            value={input.focalLength}
            onChange={(e) => patch({ focalLength: e.target.value })}
            aria-invalid={Boolean(errors.focalLength)}
          />
          <select
            className={selectClass}
            value={input.focalUnit}
            aria-label="Focal length unit"
            onChange={(e) =>
              patch({ focalUnit: e.target.value as FocalUnit })
            }
          >
            {FOCAL_UNITS.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors.focalLength} />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="gsd-i">
          Image width (I)
        </label>
        <div className="flex gap-2">
          <input
            id="gsd-i"
            type="text"
            inputMode="numeric"
            className={inputClass}
            placeholder="Enter image width"
            value={input.imageWidth}
            onChange={(e) => patch({ imageWidth: e.target.value })}
            aria-invalid={Boolean(errors.imageWidth)}
          />
          <span className="inline-flex h-11 shrink-0 items-center rounded-lg border border-border bg-muted/40 px-3 text-sm text-muted-foreground">
            px
          </span>
        </div>
        <FieldError message={errors.imageWidth} />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="gsd-s">
          Sensor width (S)
        </label>
        <div className="flex gap-2">
          <input
            id="gsd-s"
            type="text"
            inputMode="decimal"
            className={inputClass}
            placeholder="Enter sensor width"
            value={input.sensorWidth}
            onChange={(e) => patch({ sensorWidth: e.target.value })}
            aria-invalid={Boolean(errors.sensorWidth)}
          />
          <select
            className={selectClass}
            value={input.sensorUnit}
            aria-label="Sensor width unit"
            onChange={(e) =>
              patch({ sensorUnit: e.target.value as SensorUnit })
            }
          >
            {SENSOR_UNITS.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors.sensorWidth} />
      </div>

      <div className={outClass}>
        <p className="mb-3 text-[13px] font-semibold text-accent">Results</p>
        <div className="space-y-3">
          <div>
            <label className={labelClass} htmlFor="gsd-out-cm">
              Ground sample distance (GSD)
            </label>
            <input
              id="gsd-out-cm"
              type="text"
              readOnly
              className={resultInputClass}
              value={result?.displayGsdCm ?? '—'}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="gsd-out-m">
              GSD (m/pixel)
            </label>
            <input
              id="gsd-out-m"
              type="text"
              readOnly
              className={resultInputClass}
              value={result?.displayGsdM ?? '—'}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="gsd-out-mm">
              GSD (mm/pixel)
            </label>
            <input
              id="gsd-out-mm"
              type="text"
              readOnly
              className={resultInputClass}
              value={result?.displayGsdMm ?? '—'}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="gsd-out-cov">
              Ground coverage width
            </label>
            <input
              id="gsd-out-cov"
              type="text"
              readOnly
              className={resultInputClass}
              value={result?.displayCoverage ?? '—'}
            />
          </div>
        </div>
        {result ? (
          <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-lg border border-primary/15 bg-white/70 px-3 py-2 font-mono text-[11px] leading-relaxed text-muted-foreground">
            {result.breakdownText}
          </pre>
        ) : null}
      </div>
    </div>
  );
}
