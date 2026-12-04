'use client';

import {
  SENSITIVITY_OPTIONS,
  type CurrentUnit,
  type HeadphonePowerFieldErrors,
  type HeadphonePowerInput,
  type PowerUnit,
  type SensitivityType,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const cardClass =
  'rounded-xl border border-border bg-muted/15 px-3 py-3 space-y-3';

interface Props {
  input: HeadphonePowerInput;
  errors: HeadphonePowerFieldErrors;
  onChange: (next: HeadphonePowerInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function HeadphonePowerForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<HeadphonePowerInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={cardClass}>
        <h3 className="text-sm font-semibold text-accent">
          Headphone specifications
        </h3>

        <div>
          <label className={labelClass} htmlFor="hp-impedance">
            Impedance (Ω)
          </label>
          <input
            id="hp-impedance"
            type="number"
            inputMode="decimal"
            min={0}
            step="any"
            className={inputClass}
            value={input.impedance}
            onChange={(e) => set({ impedance: e.target.value })}
            aria-invalid={Boolean(errors.impedance)}
          />
          <FieldError message={errors.impedance} />
        </div>

        <fieldset className="space-y-2">
          <legend className={labelClass}>Sensitivity convention</legend>
          {SENSITIVITY_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className="flex items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                className="size-4 border-border"
                name="hp-sens-type"
                value={opt.value}
                checked={input.sensitivityType === opt.value}
                onChange={() =>
                  set({ sensitivityType: opt.value as SensitivityType })
                }
              />
              {opt.label}
            </label>
          ))}
        </fieldset>

        {input.sensitivityType === 'db-spl-mw' ? (
          <div>
            <label className={labelClass} htmlFor="hp-sens-mw">
              Sensitivity (dB SPL / 1 mW)
            </label>
            <input
              id="hp-sens-mw"
              type="number"
              inputMode="decimal"
              step="any"
              className={inputClass}
              value={input.sensitivityMw}
              onChange={(e) => set({ sensitivityMw: e.target.value })}
              aria-invalid={Boolean(errors.sensitivityMw)}
            />
            <FieldError message={errors.sensitivityMw} />
          </div>
        ) : (
          <div>
            <label className={labelClass} htmlFor="hp-sens-v">
              Sensitivity (dB SPL / 1 V)
            </label>
            <input
              id="hp-sens-v"
              type="number"
              inputMode="decimal"
              step="any"
              className={inputClass}
              value={input.sensitivityV}
              onChange={(e) => set({ sensitivityV: e.target.value })}
              aria-invalid={Boolean(errors.sensitivityV)}
            />
            <FieldError message={errors.sensitivityV} />
          </div>
        )}
      </div>

      <div className={cardClass}>
        <h3 className="text-sm font-semibold text-accent">Output loudness</h3>
        <div>
          <label className={labelClass} htmlFor="hp-loudness">
            Loudness (dB SPL)
          </label>
          <input
            id="hp-loudness"
            type="number"
            inputMode="decimal"
            step="any"
            className={inputClass}
            value={input.targetLoudness}
            onChange={(e) => set({ targetLoudness: e.target.value })}
            aria-invalid={Boolean(errors.targetLoudness)}
          />
          <p className="mt-1 text-xs text-muted-foreground">
            Desired listening level at the ear. Results update as you type.
          </p>
          <FieldError message={errors.targetLoudness} />
        </div>
        <div>
          <label className={labelClass} htmlFor="hp-headroom">
            Headroom (dB, optional)
          </label>
          <input
            id="hp-headroom"
            type="number"
            inputMode="decimal"
            min={0}
            step="any"
            className={inputClass}
            value={input.headroomDb}
            onChange={(e) => set({ headroomDb: e.target.value })}
            aria-invalid={Boolean(errors.headroomDb)}
          />
          <p className="mt-1 text-xs text-muted-foreground">
            Extra power margin for peaks (e.g. 3 dB ≈ 2× power).
          </p>
          <FieldError message={errors.headroomDb} />
        </div>
      </div>

      <div className={cardClass}>
        <h3 className="text-sm font-semibold text-accent">
          Amplifier parameters
        </h3>
        <p className="text-xs text-muted-foreground">
          Optional. Used to compare available output with required power.
        </p>

        <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <div>
            <label className={labelClass} htmlFor="hp-amp-power">
              Power (average)
            </label>
            <input
              id="hp-amp-power"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className={inputClass}
              value={input.ampPower}
              onChange={(e) => set({ ampPower: e.target.value })}
              aria-invalid={Boolean(errors.ampPower)}
            />
            <FieldError message={errors.ampPower} />
          </div>
          <div>
            <label className={labelClass} htmlFor="hp-amp-power-unit">
              Unit
            </label>
            <select
              id="hp-amp-power-unit"
              className={inputClass}
              value={input.ampPowerUnit}
              onChange={(e) =>
                set({ ampPowerUnit: e.target.value as PowerUnit })
              }
            >
              <option value="mW">mW</option>
              <option value="W">W</option>
            </select>
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="hp-amp-v">
            Voltage (RMS, V)
          </label>
          <input
            id="hp-amp-v"
            type="number"
            inputMode="decimal"
            min={0}
            step="any"
            className={inputClass}
            value={input.ampVoltage}
            onChange={(e) => set({ ampVoltage: e.target.value })}
            aria-invalid={Boolean(errors.ampVoltage)}
          />
          <FieldError message={errors.ampVoltage} />
        </div>

        <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <div>
            <label className={labelClass} htmlFor="hp-amp-i">
              Current (RMS)
            </label>
            <input
              id="hp-amp-i"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className={inputClass}
              value={input.ampCurrent}
              onChange={(e) => set({ ampCurrent: e.target.value })}
              aria-invalid={Boolean(errors.ampCurrent)}
            />
            <FieldError message={errors.ampCurrent} />
          </div>
          <div>
            <label className={labelClass} htmlFor="hp-amp-i-unit">
              Unit
            </label>
            <select
              id="hp-amp-i-unit"
              className={inputClass}
              value={input.ampCurrentUnit}
              onChange={(e) =>
                set({ ampCurrentUnit: e.target.value as CurrentUnit })
              }
            >
              <option value="mA">mA</option>
              <option value="A">A</option>
            </select>
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="hp-amp-zout">
            Amp output impedance (Ω)
          </label>
          <input
            id="hp-amp-zout"
            type="number"
            inputMode="decimal"
            min={0}
            step="any"
            className={inputClass}
            value={input.ampOutputImpedance}
            onChange={(e) => set({ ampOutputImpedance: e.target.value })}
            aria-invalid={Boolean(errors.ampOutputImpedance)}
          />
          <p className="mt-1 text-xs text-muted-foreground">
            Prefer amp impedance much lower than headphone impedance for a
            predictable frequency response. Damping factor = R_headphone /
            R_output.
          </p>
          <FieldError message={errors.ampOutputImpedance} />
        </div>
      </div>
    </div>
  );
}
