'use client';

import {
  BALLOON_SIZE_PRESETS_IN,
  EXAMPLE_PRESETS,
  GAS_LABELS,
  LENGTH_UNIT_LABELS,
  MASS_UNIT_LABELS,
  SHAPE_LABELS,
  VOLUME_UNIT_LABELS,
  type BalloonShape,
  type HeliumBalloonsFieldErrors,
  type HeliumBalloonsInput,
  type LengthUnit,
  type LiftingGas,
  type MassUnit,
  type VolumeUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: HeliumBalloonsInput;
  errors: HeliumBalloonsFieldErrors;
  onChange: (next: HeliumBalloonsInput) => void;
}

export function HeliumBalloonsForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<HeliumBalloonsInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {EXAMPLE_PRESETS.map((ex) => (
          <button
            key={ex.id}
            type="button"
            className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs font-medium text-accent hover:bg-muted/20"
            onClick={() => set(ex.patch)}
          >
            {ex.label}
          </button>
        ))}
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Payload details</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto]">
          <MassField
            id="hb-payload"
            label="Weight to lift"
            value={input.payload}
            unit={input.payloadUnit}
            error={errors.payload}
            onValue={(v) => set({ payload: v })}
            onUnit={(u) => set({ payloadUnit: u })}
          />
        </div>
        <label className="mt-3 flex items-start gap-2 text-sm text-accent">
          <input
            type="checkbox"
            className="mt-1"
            checked={input.useLiftMargin}
            onChange={(e) => set({ useLiftMargin: e.target.checked })}
          />
          <span>
            Include additional safety / lift margin
            <span className="block text-xs text-muted-foreground">
              Reduces usable lift per balloon so you need more balloons for
              ascent buffer (not a certified safety factor).
            </span>
          </span>
        </label>
        {input.useLiftMargin ? (
          <div className="mt-2 max-w-xs">
            <label className={labelClass} htmlFor="hb-margin">
              Lift margin (%)
            </label>
            <input
              id="hb-margin"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.liftMarginPct}
              onChange={(e) => set({ liftMarginPct: e.target.value })}
            />
            {errors.liftMarginPct ? (
              <p className="mt-1 text-xs text-destructive" role="alert">
                {errors.liftMarginPct}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Balloon details</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="hb-shape">
              Balloon shape
            </label>
            <select
              id="hb-shape"
              className={inputClass}
              value={input.shape}
              onChange={(e) =>
                set({ shape: e.target.value as BalloonShape })
              }
            >
              {(Object.keys(SHAPE_LABELS) as BalloonShape[]).map((s) => (
                <option key={s} value={s}>
                  {SHAPE_LABELS[s]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="hb-gas">
              Lifting gas
            </label>
            <select
              id="hb-gas"
              className={inputClass}
              value={input.gas}
              onChange={(e) => set({ gas: e.target.value as LiftingGas })}
            >
              {(Object.keys(GAS_LABELS) as LiftingGas[]).map((g) => (
                <option key={g} value={g}>
                  {GAS_LABELS[g]}
                </option>
              ))}
            </select>
            {input.gas === 'hydrogen' ? (
              <p className="mt-1 text-xs text-destructive" role="status">
                Hydrogen is flammable — not recommended for casual balloon use.
              </p>
            ) : (
              <p className={hintClass}>Default densities ~15 °C, 101.325 kPa</p>
            )}
          </div>
        </div>

        {input.gas === 'custom' ? (
          <div className="mt-3 max-w-xs">
            <label className={labelClass} htmlFor="hb-gas-d">
              Custom gas density (kg/m³)
            </label>
            <input
              id="hb-gas-d"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.customGasDensity}
              onChange={(e) => set({ customGasDensity: e.target.value })}
            />
            {errors.customGasDensity ? (
              <p className="mt-1 text-xs text-destructive" role="alert">
                {errors.customGasDensity}
              </p>
            ) : null}
          </div>
        ) : null}

        {input.shape === 'sphere' ? (
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="hb-preset">
                Balloon size preset
              </label>
              <select
                id="hb-preset"
                className={inputClass}
                value={input.sizePresetIn}
                onChange={(e) => {
                  const v = e.target.value;
                  if (v === '') {
                    set({ sizePresetIn: '' });
                    return;
                  }
                  set({
                    sizePresetIn: v,
                    diameter: v,
                    diameterUnit: 'in',
                  });
                }}
              >
                <option value="">Custom diameter</option>
                {BALLOON_SIZE_PRESETS_IN.map((n) => (
                  <option key={n} value={String(n)}>
                    {n} inches (nominal sphere)
                  </option>
                ))}
              </select>
              <p className={hintClass}>
                Presets are idealized spheres; real fill volumes vary.
              </p>
            </div>
            <div>
              <label className={labelClass} htmlFor="hb-diameter">
                Diameter
              </label>
              <div className="flex gap-2">
                <input
                  id="hb-diameter"
                  type="number"
                  min={0}
                  step="any"
                  className={inputClass}
                  value={input.diameter}
                  disabled={input.sizePresetIn !== ''}
                  onChange={(e) =>
                    set({ diameter: e.target.value, sizePresetIn: '' })
                  }
                />
                <select
                  className="h-11 rounded-lg border border-border bg-white px-2 text-sm"
                  value={input.diameterUnit}
                  disabled={input.sizePresetIn !== ''}
                  aria-label="Diameter unit"
                  onChange={(e) =>
                    set({
                      diameterUnit: e.target.value as LengthUnit,
                      sizePresetIn: '',
                    })
                  }
                >
                  {(Object.keys(LENGTH_UNIT_LABELS) as LengthUnit[]).map(
                    (u) => (
                      <option key={u} value={u}>
                        {LENGTH_UNIT_LABELS[u]}
                      </option>
                    )
                  )}
                </select>
              </div>
              {errors.diameter ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {errors.diameter}
                </p>
              ) : null}
            </div>
          </div>
        ) : null}

        {input.shape === 'ellipsoid' ? (
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {(['axisA', 'axisB', 'axisC'] as const).map((key, i) => (
              <div key={key}>
                <label className={labelClass} htmlFor={`hb-${key}`}>
                  Semi-axis {['a', 'b', 'c'][i]}
                </label>
                <input
                  id={`hb-${key}`}
                  type="number"
                  min={0}
                  step="any"
                  className={inputClass}
                  value={input[key]}
                  onChange={(e) => set({ [key]: e.target.value })}
                />
                {errors[key] ? (
                  <p className="mt-1 text-xs text-destructive" role="alert">
                    {errors[key]}
                  </p>
                ) : null}
              </div>
            ))}
            <div>
              <label className={labelClass} htmlFor="hb-axis-unit">
                Axis unit
              </label>
              <select
                id="hb-axis-unit"
                className={inputClass}
                value={input.axisUnit}
                onChange={(e) =>
                  set({ axisUnit: e.target.value as LengthUnit })
                }
              >
                {(Object.keys(LENGTH_UNIT_LABELS) as LengthUnit[]).map((u) => (
                  <option key={u} value={u}>
                    {LENGTH_UNIT_LABELS[u]}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ) : null}

        {input.shape === 'custom' ? (
          <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto]">
            <div>
              <label className={labelClass} htmlFor="hb-vol">
                Balloon volume
              </label>
              <input
                id="hb-vol"
                type="number"
                min={0}
                step="any"
                className={inputClass}
                value={input.customVolume}
                onChange={(e) => set({ customVolume: e.target.value })}
              />
              {errors.customVolume ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {errors.customVolume}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="hb-vol-unit">
                Unit
              </label>
              <select
                id="hb-vol-unit"
                className={inputClass}
                value={input.customVolumeUnit}
                onChange={(e) =>
                  set({ customVolumeUnit: e.target.value as VolumeUnit })
                }
              >
                {(Object.keys(VOLUME_UNIT_LABELS) as VolumeUnit[]).map((u) => (
                  <option key={u} value={u}>
                    {VOLUME_UNIT_LABELS[u]}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ) : null}

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <MassField
            id="hb-envelope"
            label="Balloon envelope weight (optional)"
            value={input.envelopeMass}
            unit={input.envelopeUnit}
            error={errors.envelopeMass}
            onValue={(v) => set({ envelopeMass: v })}
            onUnit={(u) => set({ envelopeUnit: u })}
          />
          <MassField
            id="hb-attach"
            label="Attachment weight (optional)"
            value={input.attachmentMass}
            unit={input.attachmentUnit}
            error={errors.attachmentMass}
            onValue={(v) => set({ attachmentMass: v })}
            onUnit={(u) => set({ attachmentUnit: u })}
          />
        </div>
      </div>

      <div className={sectionClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-sm font-semibold text-accent"
          aria-expanded={input.advancedOpen}
          onClick={() => set({ advancedOpen: !input.advancedOpen })}
        >
          Environmental conditions (advanced)
          <span aria-hidden>{input.advancedOpen ? '−' : '+'}</span>
        </button>
        {input.advancedOpen ? (
          <div className="mt-3 space-y-3">
            <label className="flex items-start gap-2 text-sm text-accent">
              <input
                type="checkbox"
                className="mt-1"
                checked={input.useCustomAirDensity}
                onChange={(e) =>
                  set({ useCustomAirDensity: e.target.checked })
                }
              />
              <span>Enter ambient air density directly</span>
            </label>
            {input.useCustomAirDensity ? (
              <div className="max-w-xs">
                <label className={labelClass} htmlFor="hb-air-d">
                  Air density (kg/m³)
                </label>
                <input
                  id="hb-air-d"
                  type="number"
                  min={0}
                  step="any"
                  className={inputClass}
                  value={input.airDensity}
                  onChange={(e) => set({ airDensity: e.target.value })}
                />
                {errors.airDensity ? (
                  <p className="mt-1 text-xs text-destructive" role="alert">
                    {errors.airDensity}
                  </p>
                ) : null}
              </div>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="hb-temp">
                    Air temperature (°C)
                  </label>
                  <input
                    id="hb-temp"
                    type="number"
                    step="any"
                    className={inputClass}
                    value={input.airTempC}
                    onChange={(e) => set({ airTempC: e.target.value })}
                  />
                  {errors.airTempC ? (
                    <p className="mt-1 text-xs text-destructive" role="alert">
                      {errors.airTempC}
                    </p>
                  ) : null}
                </div>
                <div>
                  <label className={labelClass} htmlFor="hb-press">
                    Air pressure (kPa)
                  </label>
                  <input
                    id="hb-press"
                    type="number"
                    min={0}
                    step="any"
                    className={inputClass}
                    value={input.airPressureKPa}
                    onChange={(e) => set({ airPressureKPa: e.target.value })}
                  />
                  {errors.airPressureKPa ? (
                    <p className="mt-1 text-xs text-destructive" role="alert">
                      {errors.airPressureKPa}
                    </p>
                  ) : null}
                </div>
              </div>
            )}
            <p className={hintClass}>
              Ideal-gas density scaling from 15 °C / 101.325 kPa references is
              educational only — not a full atmospheric profile.
            </p>
          </div>
        ) : null}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="hb-rmu">
            Result mass unit
          </label>
          <select
            id="hb-rmu"
            className={inputClass}
            value={input.resultMassUnit}
            onChange={(e) =>
              set({ resultMassUnit: e.target.value as MassUnit })
            }
          >
            {(Object.keys(MASS_UNIT_LABELS) as MassUnit[]).map((u) => (
              <option key={u} value={u}>
                {MASS_UNIT_LABELS[u]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="hb-rvu">
            Result volume unit
          </label>
          <select
            id="hb-rvu"
            className={inputClass}
            value={input.resultVolumeUnit}
            onChange={(e) =>
              set({ resultVolumeUnit: e.target.value as VolumeUnit })
            }
          >
            {(Object.keys(VOLUME_UNIT_LABELS) as VolumeUnit[]).map((u) => (
              <option key={u} value={u}>
                {VOLUME_UNIT_LABELS[u]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {errors.form ? (
        <p className="text-xs text-destructive" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}

function MassField({
  id,
  label,
  value,
  unit,
  error,
  onValue,
  onUnit,
}: {
  id: string;
  label: string;
  value: string;
  unit: MassUnit;
  error?: string;
  onValue: (v: string) => void;
  onUnit: (u: MassUnit) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className="flex gap-2">
        <input
          id={id}
          type="number"
          min={0}
          step="any"
          className={inputClass}
          value={value}
          onChange={(e) => onValue(e.target.value)}
        />
        <select
          className="h-11 rounded-lg border border-border bg-white px-2 text-sm"
          value={unit}
          aria-label={`${label} unit`}
          onChange={(e) => onUnit(e.target.value as MassUnit)}
        >
          {(Object.keys(MASS_UNIT_LABELS) as MassUnit[]).map((u) => (
            <option key={u} value={u}>
              {MASS_UNIT_LABELS[u]}
            </option>
          ))}
        </select>
      </div>
      {error ? (
        <p className="mt-1 text-xs text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
