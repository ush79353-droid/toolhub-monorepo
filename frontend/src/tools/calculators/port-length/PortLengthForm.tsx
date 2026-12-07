'use client';

import {
  DIAMETER_UNITS,
  GUIDANCE_NOTE,
  LENGTH_UNITS,
  VOLUME_UNITS,
  type DiameterUnit,
  type LengthUnit,
  type PortLengthFieldErrors,
  type PortLengthInput,
  type PortLengthResult,
  type VolumeUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: PortLengthInput;
  errors: PortLengthFieldErrors;
  result: PortLengthResult | null;
  onChange: (next: PortLengthInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function PortLengthForm({ input, errors, result, onChange }: Props) {
  const patch = (partial: Partial<PortLengthInput>) => {
    onChange({ ...input, ...partial });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={`${sectionClass} space-y-3`}>
        <div>
          <label className={labelClass} htmlFor="pl-n">
            Number of ports (N)
          </label>
          <input
            id="pl-n"
            className={inputClass}
            inputMode="numeric"
            value={input.portCount}
            onChange={(e) => patch({ portCount: e.target.value })}
            placeholder="e.g. 1"
            aria-invalid={Boolean(errors.portCount)}
          />
          <FieldError message={errors.portCount} />
        </div>

        <div>
          <label className={labelClass} htmlFor="pl-d">
            Vent diameter (D)
          </label>
          <div className="grid grid-cols-[1fr_7.5rem] gap-2">
            <input
              id="pl-d"
              className={inputClass}
              inputMode="decimal"
              value={input.diameter}
              onChange={(e) => patch({ diameter: e.target.value })}
              placeholder="e.g. 10"
              aria-invalid={Boolean(errors.diameter)}
            />
            <select
              className={selectClass}
              value={input.diameterUnit}
              onChange={(e) =>
                patch({ diameterUnit: e.target.value as DiameterUnit })
              }
              aria-label="Diameter unit"
            >
              {DIAMETER_UNITS.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.short}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.diameter} />
        </div>

        <div>
          <label className={labelClass} htmlFor="pl-v">
            Box volume (V)
          </label>
          <div className="grid grid-cols-[1fr_7.5rem] gap-2">
            <input
              id="pl-v"
              className={inputClass}
              inputMode="decimal"
              value={input.volume}
              onChange={(e) => patch({ volume: e.target.value })}
              placeholder="e.g. 50"
              aria-invalid={Boolean(errors.volume)}
            />
            <select
              className={selectClass}
              value={input.volumeUnit}
              onChange={(e) =>
                patch({ volumeUnit: e.target.value as VolumeUnit })
              }
              aria-label="Volume unit"
            >
              {VOLUME_UNITS.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.short}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.volume} />
          <p className="mt-1 text-xs text-muted-foreground">
            Use net internal volume after driver and bracing displacement.
          </p>
        </div>

        <div>
          <label className={labelClass} htmlFor="pl-fb">
            Tuning frequency (Fb)
          </label>
          <div className="grid grid-cols-[1fr_7.5rem] gap-2">
            <input
              id="pl-fb"
              className={inputClass}
              inputMode="decimal"
              value={input.tuningHz}
              onChange={(e) => patch({ tuningHz: e.target.value })}
              placeholder="e.g. 35"
              aria-invalid={Boolean(errors.tuningHz)}
            />
            <div className="flex h-11 items-center rounded-lg border border-border bg-muted/40 px-3 text-sm text-muted-foreground">
              Hz
            </div>
          </div>
          <FieldError message={errors.tuningHz} />
        </div>

        <div>
          <label className={labelClass} htmlFor="pl-k">
            End correction factor (K)
          </label>
          <input
            id="pl-k"
            className={inputClass}
            inputMode="decimal"
            value={input.endCorrection}
            onChange={(e) => patch({ endCorrection: e.target.value })}
            aria-invalid={Boolean(errors.endCorrection)}
          />
          <FieldError message={errors.endCorrection} />
          <p className="mt-1 text-xs text-muted-foreground">
            Typical starting value 0.732. Match K to flanged vs free ends.
          </p>
        </div>
      </div>

      <div className={`${outClass} space-y-3`}>
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h3 className="text-sm font-semibold text-accent">Port length (L)</h3>
          <div className="min-w-[8.5rem]">
            <label className="sr-only" htmlFor="pl-l-unit">
              Length unit
            </label>
            <select
              id="pl-l-unit"
              className={selectClass}
              value={input.lengthUnit}
              onChange={(e) =>
                patch({ lengthUnit: e.target.value as LengthUnit })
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
          <>
            <p className="font-mono text-2xl font-semibold text-accent">
              {result.lengthLabel}
            </p>
            <p className="text-xs text-muted-foreground">
              Leff ≈ {result.lengthEffectiveCm.toFixed(2)} cm · total area ≈{' '}
              {result.totalAreaCm2.toFixed(2)} cm²
            </p>
            <p className="text-sm text-muted-foreground">
              {result.interpretation}
            </p>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">
            Enter N, D, V, Fb, and K to calculate port length.
          </p>
        )}
      </div>
    </div>
  );
}
