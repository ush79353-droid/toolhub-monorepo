'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  CURRENCY_DENOMINATION_NOTE,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  AREA_UNIT_LABELS,
  BULB_EFFICACY_PRESETS,
  BULB_TYPE_LABELS,
  LENGTH_UNIT_LABELS,
  LIGHTING_LUX_PRESETS,
  LIGHTING_TYPE_LABELS,
  type AreaSource,
  type AreaUnit,
  type BulbLumenMode,
  type BulbType,
  type CalcMode,
  type IllumUnit,
  type LengthUnit,
  type LightingFieldErrors,
  type LightingInput,
  type LightingResult,
  type LightingType,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';

function FieldShell({
  error,
  children,
}: {
  error?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
        error ? 'border-rose-400' : ''
      }`}
    >
      {children}
    </div>
  );
}

interface Props {
  input: LightingInput;
  errors: LightingFieldErrors;
  result: LightingResult | null;
  onChange: (next: LightingInput) => void;
}

export function LightingForm({
  input,
  errors,
  result: _result,
  onChange,
}: Props) {
  void _result;
  const set = (patch: Partial<LightingInput>) =>
    onChange({ ...input, ...patch });

  const applyLightingType = (lightingType: LightingType) => {
    if (lightingType === 'custom') {
      set({ lightingType });
      return;
    }
    set({
      lightingType,
      targetIllum: String(LIGHTING_LUX_PRESETS[lightingType]),
      illumUnit: 'lux',
    });
  };

  const applyBulbType = (bulbType: BulbType) => {
    if (bulbType === 'custom') {
      set({ bulbType });
      return;
    }
    set({
      bulbType,
      efficacy: String(BULB_EFFICACY_PRESETS[bulbType]),
      bulbLumenMode: 'from-efficacy',
    });
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2">
        {(
          [
            ['design', 'How many bulbs?'],
            ['reverse', 'What lux will I get?'],
          ] as const
        ).map(([mode, label]) => (
          <button
            key={mode}
            type="button"
            onClick={() => set({ mode: mode as CalcMode })}
            className={`h-11 rounded-lg border text-sm font-medium ${
              input.mode === mode
                ? 'border-accent bg-accent/10 text-accent'
                : 'border-border bg-white text-muted-foreground'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Lighting type</h3>
        <p className="mt-1 text-xs text-muted-foreground">
          Presets are editable planning examples — not code requirements.
        </p>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass} htmlFor="lt-type">
              Lighting type
            </label>
            <select
              id="lt-type"
              className={selectClass}
              value={input.lightingType}
              onChange={(e) =>
                applyLightingType(e.target.value as LightingType)
              }
            >
              {(Object.keys(LIGHTING_TYPE_LABELS) as LightingType[]).map(
                (k) => (
                  <option key={k} value={k}>
                    {LIGHTING_TYPE_LABELS[k]}
                  </option>
                )
              )}
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="lt-illum">
              Required illumination
            </label>
            <div className="grid grid-cols-[1fr_auto] gap-2">
              <FieldShell error={errors.targetIllum}>
                <input
                  id="lt-illum"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.targetIllum}
                  onChange={(e) =>
                    set({
                      targetIllum: e.target.value,
                      lightingType: 'custom',
                    })
                  }
                />
              </FieldShell>
              <select
                className={`${selectClass} w-[4.5rem]`}
                value={input.illumUnit}
                onChange={(e) =>
                  set({ illumUnit: e.target.value as IllumUnit })
                }
              >
                <option value="lux">lux</option>
                <option value="fc">fc</option>
              </select>
            </div>
            {errors.targetIllum ? (
              <p className="mt-1 text-xs text-rose-600">{errors.targetIllum}</p>
            ) : null}
          </div>
        </div>
      </section>

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Illuminated area
        </h3>
        <div className="mt-3 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                ['dimensions', 'Length × width'],
                ['area', 'Enter area'],
              ] as const
            ).map(([src, label]) => (
              <button
                key={src}
                type="button"
                onClick={() => set({ areaSource: src as AreaSource })}
                className={`h-10 rounded-lg border text-xs font-medium ${
                  input.areaSource === src
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-border bg-white text-muted-foreground'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          {input.areaSource === 'dimensions' ? (
            <div className="grid gap-2 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="lt-len">
                  Length
                </label>
                <div className="grid grid-cols-[1fr_auto] gap-2">
                  <FieldShell error={errors.length}>
                    <input
                      id="lt-len"
                      className={inputClass}
                      inputMode="decimal"
                      value={input.length}
                      onChange={(e) => set({ length: e.target.value })}
                    />
                  </FieldShell>
                  <select
                    className={`${selectClass} w-[4.5rem]`}
                    value={input.lengthUnit}
                    onChange={(e) =>
                      set({ lengthUnit: e.target.value as LengthUnit })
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
                {errors.length ? (
                  <p className="mt-1 text-xs text-rose-600">{errors.length}</p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="lt-wid">
                  Width
                </label>
                <div className="grid grid-cols-[1fr_auto] gap-2">
                  <FieldShell error={errors.width}>
                    <input
                      id="lt-wid"
                      className={inputClass}
                      inputMode="decimal"
                      value={input.width}
                      onChange={(e) => set({ width: e.target.value })}
                    />
                  </FieldShell>
                  <select
                    className={`${selectClass} w-[4.5rem]`}
                    value={input.widthUnit}
                    onChange={(e) =>
                      set({ widthUnit: e.target.value as LengthUnit })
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
                {errors.width ? (
                  <p className="mt-1 text-xs text-rose-600">{errors.width}</p>
                ) : null}
              </div>
            </div>
          ) : (
            <div>
              <label className={labelClass} htmlFor="lt-area">
                Area
              </label>
              <div className="grid grid-cols-[1fr_auto] gap-2">
                <FieldShell error={errors.area}>
                  <input
                    id="lt-area"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.area}
                    onChange={(e) => set({ area: e.target.value })}
                  />
                </FieldShell>
                <select
                  className={`${selectClass} w-[5rem]`}
                  value={input.areaUnit}
                  onChange={(e) =>
                    set({ areaUnit: e.target.value as AreaUnit })
                  }
                >
                  {(Object.keys(AREA_UNIT_LABELS) as AreaUnit[]).map((u) => (
                    <option key={u} value={u}>
                      {AREA_UNIT_LABELS[u]}
                    </option>
                  ))}
                </select>
              </div>
              {errors.area ? (
                <p className="mt-1 text-xs text-rose-600">{errors.area}</p>
              ) : null}
            </div>
          )}
        </div>
      </section>

      <details
        className={sectionClass}
        open={input.showAdvanced}
        onToggle={(e) =>
          set({ showAdvanced: (e.target as HTMLDetailsElement).open })
        }
      >
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          Advanced lighting settings (UF / MF)
        </summary>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="lt-uf">
              Utilization factor
            </label>
            <FieldShell error={errors.utilizationFactor}>
              <input
                id="lt-uf"
                className={inputClass}
                inputMode="decimal"
                value={input.utilizationFactor}
                onChange={(e) => set({ utilizationFactor: e.target.value })}
              />
            </FieldShell>
            {errors.utilizationFactor ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.utilizationFactor}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="lt-mf">
              Maintenance factor
            </label>
            <FieldShell error={errors.maintenanceFactor}>
              <input
                id="lt-mf"
                className={inputClass}
                inputMode="decimal"
                value={input.maintenanceFactor}
                onChange={(e) => set({ maintenanceFactor: e.target.value })}
              />
            </FieldShell>
            {errors.maintenanceFactor ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.maintenanceFactor}
              </p>
            ) : null}
          </div>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Basic mode uses UF = 1 and MF = 1. Values must be &gt; 0 and ≤ 1.
        </p>
      </details>

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Light bulbs</h3>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass} htmlFor="lt-bulb">
              Bulb type
            </label>
            <select
              id="lt-bulb"
              className={selectClass}
              value={input.bulbType}
              onChange={(e) => applyBulbType(e.target.value as BulbType)}
            >
              {(Object.keys(BULB_TYPE_LABELS) as BulbType[]).map((k) => (
                <option key={k} value={k}>
                  {BULB_TYPE_LABELS[k]}
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs text-muted-foreground">
              Efficacy presets are illustrative — enter manufacturer lm/W when
              known.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                ['from-efficacy', 'From W × lm/W'],
                ['direct', 'Enter lumens'],
              ] as const
            ).map(([mode, label]) => (
              <button
                key={mode}
                type="button"
                onClick={() =>
                  set({ bulbLumenMode: mode as BulbLumenMode })
                }
                className={`h-10 rounded-lg border text-xs font-medium ${
                  input.bulbLumenMode === mode
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-border bg-white text-muted-foreground'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          {input.bulbLumenMode === 'from-efficacy' ? (
            <div className="grid gap-2 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="lt-eff">
                  Efficacy
                </label>
                <FieldShell error={errors.efficacy}>
                  <input
                    id="lt-eff"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.efficacy}
                    onChange={(e) =>
                      set({
                        efficacy: e.target.value,
                        bulbType: 'custom',
                      })
                    }
                  />
                  <span className="pr-3 text-xs text-muted-foreground">
                    lm/W
                  </span>
                </FieldShell>
                {errors.efficacy ? (
                  <p className="mt-1 text-xs text-rose-600">{errors.efficacy}</p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="lt-watts">
                  Power / bulb
                </label>
                <FieldShell error={errors.wattsPerBulb}>
                  <input
                    id="lt-watts"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.wattsPerBulb}
                    onChange={(e) => set({ wattsPerBulb: e.target.value })}
                  />
                  <span className="pr-3 text-xs text-muted-foreground">W</span>
                </FieldShell>
                {errors.wattsPerBulb ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.wattsPerBulb}
                  </p>
                ) : null}
              </div>
            </div>
          ) : (
            <div className="grid gap-2 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="lt-lm">
                  Lumens / bulb
                </label>
                <FieldShell error={errors.lumensPerBulb}>
                  <input
                    id="lt-lm"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.lumensPerBulb}
                    onChange={(e) => set({ lumensPerBulb: e.target.value })}
                  />
                  <span className="pr-3 text-xs text-muted-foreground">lm</span>
                </FieldShell>
                {errors.lumensPerBulb ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.lumensPerBulb}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="lt-watts2">
                  Power / bulb (optional)
                </label>
                <FieldShell error={errors.wattsPerBulb}>
                  <input
                    id="lt-watts2"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.wattsPerBulb}
                    onChange={(e) => set({ wattsPerBulb: e.target.value })}
                  />
                  <span className="pr-3 text-xs text-muted-foreground">W</span>
                </FieldShell>
              </div>
            </div>
          )}
          {input.mode === 'reverse' ? (
            <div>
              <label className={labelClass} htmlFor="lt-rev">
                Number of bulbs
              </label>
              <FieldShell error={errors.reverseBulbs}>
                <input
                  id="lt-rev"
                  className={inputClass}
                  inputMode="numeric"
                  value={input.reverseBulbs}
                  onChange={(e) => set({ reverseBulbs: e.target.value })}
                />
              </FieldShell>
              {errors.reverseBulbs ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.reverseBulbs}
                </p>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>

      <details className={sectionClass}>
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          Optional electricity cost
        </summary>
        <div className="mt-3 space-y-3">
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.showEnergy}
              onChange={(e) => set({ showEnergy: e.target.checked })}
            />
            Estimate lighting energy cost
          </label>
          {input.showEnergy ? (
            <>
              <div>
                <label className={labelClass} htmlFor="lt-cur">
                  Currency
                  <InfoTooltip content={CURRENCY_DENOMINATION_NOTE} />
                </label>
                <CurrencySelect
                  id="lt-cur"
                  value={input.currency}
                  onChange={(currency: SupportedCurrency) =>
                    set({ currency })
                  }
                />
              </div>
              <div className="grid gap-2 sm:grid-cols-3">
                <div>
                  <label className={labelClass}>Hours / day</label>
                  <FieldShell error={errors.hoursPerDay}>
                    <input
                      className={inputClass}
                      inputMode="decimal"
                      value={input.hoursPerDay}
                      onChange={(e) => set({ hoursPerDay: e.target.value })}
                    />
                  </FieldShell>
                </div>
                <div>
                  <label className={labelClass}>Rate / kWh</label>
                  <FieldShell error={errors.electricityRate}>
                    <input
                      className={inputClass}
                      inputMode="decimal"
                      value={input.electricityRate}
                      onChange={(e) =>
                        set({ electricityRate: e.target.value })
                      }
                    />
                  </FieldShell>
                </div>
                <div>
                  <label className={labelClass}>Days / month</label>
                  <FieldShell error={errors.daysPerMonth}>
                    <input
                      className={inputClass}
                      inputMode="decimal"
                      value={input.daysPerMonth}
                      onChange={(e) => set({ daysPerMonth: e.target.value })}
                    />
                  </FieldShell>
                </div>
              </div>
            </>
          ) : null}
        </div>
      </details>
    </div>
  );
}
