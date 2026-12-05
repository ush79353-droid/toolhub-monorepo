'use client';

import { GUIDANCE_NOTE, type OxygenTankFieldErrors, type OxygenTankInput, type OxygenTankResult } from './types';
import { OXYGEN_TANKS } from './tanks';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'rounded-lg border border-border bg-muted/30 px-3 py-2.5 text-sm text-accent';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

interface Props {
  input: OxygenTankInput;
  errors: OxygenTankFieldErrors;
  result: OxygenTankResult | null;
  onChange: (next: OxygenTankInput) => void;
}

export function OxygenTankForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<OxygenTankInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="o2-tank">
          Tank size
        </label>
        <select
          id="o2-tank"
          className={inputClass}
          value={input.tankCode}
          onChange={(e) =>
            set({
              tankCode: e.target.value as OxygenTankInput['tankCode'],
            })
          }
          aria-invalid={Boolean(errors.tankCode)}
        >
          {OXYGEN_TANKS.map((t) => (
            <option key={t.tankCode} value={t.tankCode}>
              {t.displayLabel}
            </option>
          ))}
        </select>
        <FieldError message={errors.tankCode} />
      </div>

      <div>
        <label className={labelClass} htmlFor="o2-pressure">
          Pressure in tank (psi)
        </label>
        <input
          id="o2-pressure"
          type="text"
          inputMode="decimal"
          className={inputClass}
          value={input.pressurePsi}
          onChange={(e) => set({ pressurePsi: e.target.value })}
          placeholder="e.g. 2000"
          aria-invalid={Boolean(errors.pressurePsi)}
        />
        <FieldError message={errors.pressurePsi} />
      </div>

      <div>
        <label className={labelClass} htmlFor="o2-flow">
          Continuous flow rate (LPM)
        </label>
        <input
          id="o2-flow"
          type="text"
          inputMode="decimal"
          className={inputClass}
          value={input.flowLpm}
          onChange={(e) => set({ flowLpm: e.target.value })}
          placeholder="e.g. 2"
          aria-invalid={Boolean(errors.flowLpm)}
        />
        <p className="mt-1 text-[11px] text-muted-foreground">
          Use only the flow rate prescribed by a qualified clinician.
        </p>
        <FieldError message={errors.flowLpm} />
      </div>

      <div>
        <p className={labelClass}>Remaining time</p>
        <div className={`${outClass} space-y-1`}>
          {result ? (
            <>
              <p>
                <strong>{result.durationLabel}</strong>
              </p>
              <p className="text-xs text-muted-foreground">
                ≈ {result.remainingMinutesRounded.toLocaleString('en-US')}{' '}
                minutes (CF {result.conversionFactor}; estimate only)
              </p>
            </>
          ) : (
            <p className="text-muted-foreground">—</p>
          )}
        </div>
      </div>
    </div>
  );
}
