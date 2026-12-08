'use client';

import type {
  VaporPressureDeficitFieldErrors,
  VaporPressureDeficitInput,
  VaporPressureDeficitResult,
  VpdHumidityMode,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';
const radioRow = 'flex flex-wrap gap-4 text-sm text-accent';

interface Props {
  input: VaporPressureDeficitInput;
  errors: VaporPressureDeficitFieldErrors;
  result: VaporPressureDeficitResult | null;
  onChange: (input: VaporPressureDeficitInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function Num({
  id,
  label,
  value,
  unit,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  unit: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={id}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="off"
        />
        <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
          {unit}
        </span>
      </div>
    </div>
  );
}

export function VaporPressureDeficitForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<VaporPressureDeficitInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <fieldset>
          <legend className={labelClass}>
            Do you know the canopy temperature?
          </legend>
          <div className={radioRow}>
            <label className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="vpd-canopy"
                checked={!input.knowCanopy}
                onChange={() => set({ knowCanopy: false })}
              />
              No
            </label>
            <label className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="vpd-canopy"
                checked={input.knowCanopy}
                onChange={() => set({ knowCanopy: true })}
              />
              Yes
            </label>
          </div>
        </fieldset>

        {!input.knowCanopy ? (
          <fieldset>
            <legend className={labelClass}>Calculate using…</legend>
            <div className={radioRow}>
              {(
                [
                  ['rh', 'Relative humidity'],
                  ['dewPoint', 'Dew point'],
                  ['wetBulb', 'Wet bulb temperature'],
                ] as const
              ).map(([value, label]) => (
                <label key={value} className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="vpd-mode"
                    checked={input.humidityMode === value}
                    onChange={() =>
                      set({ humidityMode: value as VpdHumidityMode })
                    }
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}

        {input.knowCanopy || input.humidityMode === 'rh' ? (
          <>
            <Num
              id="vpd-ta"
              label="Air temperature"
              value={input.airTempC}
              unit="°C"
              onChange={(v) => set({ airTempC: v })}
            />
            <Num
              id="vpd-rh"
              label="Relative humidity"
              value={input.relativeHumidityPercent}
              unit="%"
              onChange={(v) => set({ relativeHumidityPercent: v })}
            />
          </>
        ) : null}

        {input.knowCanopy ? (
          <Num
            id="vpd-leaf"
            label="Canopy / leaf temperature"
            value={input.leafTempC}
            unit="°C"
            onChange={(v) => set({ leafTempC: v })}
          />
        ) : null}

        {!input.knowCanopy && input.humidityMode === 'dewPoint' ? (
          <>
            <Num
              id="vpd-ta2"
              label="Air temperature"
              value={input.airTempC}
              unit="°C"
              onChange={(v) => set({ airTempC: v })}
            />
            <Num
              id="vpd-dew"
              label="Dew point"
              value={input.dewPointC}
              unit="°C"
              onChange={(v) => set({ dewPointC: v })}
            />
          </>
        ) : null}

        {!input.knowCanopy && input.humidityMode === 'wetBulb' ? (
          <>
            <Num
              id="vpd-dry"
              label="Dry-bulb temperature"
              value={input.dryBulbC}
              unit="°C"
              onChange={(v) => set({ dryBulbC: v })}
            />
            <Num
              id="vpd-wet"
              label="Wet-bulb temperature"
              value={input.wetBulbC}
              unit="°C"
              onChange={(v) => set({ wetBulbC: v })}
            />
            <Num
              id="vpd-p"
              label="Air pressure"
              value={input.pressureKPa}
              unit="kPa"
              onChange={(v) => set({ pressureKPa: v })}
            />
          </>
        ) : null}

        <div>
          <p className={labelClass}>{result?.label ?? 'VPD of air'}</p>
          <div className={readClass}>
            {result ? `${result.vpdKPa.toFixed(3)} kPa` : '—'}
          </div>
        </div>
        {result ? (
          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.interpretation} {result.disclaimer}
          </p>
        ) : null}
      </div>
    </div>
  );
}
