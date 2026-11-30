'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  convertAreaToM2,
  convertEnergyToKWh,
  convertEUI,
  convertKWhToEnergyUnit,
  convertM2ToAreaUnit,
} from './calculation';
import {
  AREA_UNIT_LABELS,
  BUILDING_TYPE_LABELS,
  ENERGY_UNIT_LABELS,
  EUI_UNIT_LABELS,
  MODE_LABELS,
  type AreaUnit,
  type BuildingType,
  type CalcMode,
  type EnergyUnit,
  type EUIUnit,
  type EuiFieldErrors,
  type EuiInput,
  type EuiResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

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

interface EuiFormProps {
  input: EuiInput;
  errors: EuiFieldErrors;
  result: EuiResult | null;
  onChange: (next: EuiInput) => void;
}

export function EuiForm({
  input,
  errors,
  result: _result,
  onChange,
}: EuiFormProps) {
  void _result;
  const set = (patch: Partial<EuiInput>) => onChange({ ...input, ...patch });

  const showEnergy = input.mode === 'eui' || input.mode === 'area';
  const showArea = input.mode === 'eui' || input.mode === 'energy';
  const showEui = input.mode === 'energy' || input.mode === 'area';

  const switchEnergyUnit = (next: EnergyUnit) => {
    if (next === input.energyUnit) return;
    const raw = input.annualEnergy;
    if (!raw.trim()) {
      set({ energyUnit: next });
      return;
    }
    const n = Number(raw.replace(/,/g, ''));
    if (!Number.isFinite(n)) {
      set({ energyUnit: next });
      return;
    }
    const kWh = convertEnergyToKWh(n, input.energyUnit);
    set({
      energyUnit: next,
      annualEnergy: String(
        Number(convertKWhToEnergyUnit(kWh, next).toPrecision(10)),
      ),
    });
  };

  const switchAreaUnit = (next: AreaUnit) => {
    if (next === input.areaUnit) return;
    const raw = input.floorArea;
    if (!raw.trim()) {
      set({ areaUnit: next });
      return;
    }
    const n = Number(raw.replace(/,/g, ''));
    if (!Number.isFinite(n)) {
      set({ areaUnit: next });
      return;
    }
    const m2 = convertAreaToM2(n, input.areaUnit);
    set({
      areaUnit: next,
      floorArea: String(Number(convertM2ToAreaUnit(m2, next).toPrecision(10))),
    });
  };

  const switchEuiUnit = (next: EUIUnit) => {
    if (next === input.euiUnit) return;
    const raw = input.eui;
    if (!raw.trim()) {
      set({ euiUnit: next });
      return;
    }
    const n = Number(raw.replace(/,/g, ''));
    if (!Number.isFinite(n)) {
      set({ euiUnit: next });
      return;
    }
    set({
      euiUnit: next,
      eui: String(
        Number(convertEUI(n, input.euiUnit, next).toPrecision(10)),
      ),
    });
  };

  const switchMode = (mode: CalcMode) => {
    const patch: Partial<EuiInput> = { mode };
    if (mode === 'eui') patch.eui = '';
    if (mode === 'energy') patch.annualEnergy = '';
    if (mode === 'area') patch.floorArea = '';
    set(patch);
  };

  return (
    <div className="space-y-4">
      <div>
        <label className={labelClass} htmlFor="eui-mode">
          Calculation mode
        </label>
        <select
          id="eui-mode"
          className={selectClass}
          value={input.mode}
          onChange={(e) => switchMode(e.target.value as CalcMode)}
        >
          {(Object.keys(MODE_LABELS) as CalcMode[]).map((m) => (
            <option key={m} value={m}>
              {MODE_LABELS[m]}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="eui-btype">
          Building type (context only)
          <InfoTooltip content="Educational context only — no fabricated benchmark EUI values are applied." />
        </label>
        <select
          id="eui-btype"
          className={selectClass}
          value={input.buildingType}
          onChange={(e) =>
            set({ buildingType: e.target.value as BuildingType })
          }
        >
          {(Object.keys(BUILDING_TYPE_LABELS) as BuildingType[]).map((t) => (
            <option key={t} value={t}>
              {BUILDING_TYPE_LABELS[t]}
            </option>
          ))}
        </select>
      </div>

      {showEnergy ? (
        <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <div>
            <label className={labelClass} htmlFor="eui-energy">
              Total annual energy consumption
              <InfoTooltip content="Sum all fuels and electricity for one year in consistent energy units (site energy unless you intentionally model source energy)." />
            </label>
            <FieldShell error={errors.annualEnergy}>
              <input
                id="eui-energy"
                className={inputClass}
                inputMode="decimal"
                value={input.annualEnergy}
                onChange={(e) => set({ annualEnergy: e.target.value })}
              />
            </FieldShell>
            {errors.annualEnergy ? (
              <p className="mt-1 text-xs text-rose-600">{errors.annualEnergy}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="eui-eu">
              Unit
            </label>
            <select
              id="eui-eu"
              className={selectClass}
              value={input.energyUnit}
              onChange={(e) =>
                switchEnergyUnit(e.target.value as EnergyUnit)
              }
            >
              {(Object.keys(ENERGY_UNIT_LABELS) as EnergyUnit[]).map((u) => (
                <option key={u} value={u}>
                  {ENERGY_UNIT_LABELS[u]}
                </option>
              ))}
            </select>
          </div>
        </div>
      ) : null}

      {showArea ? (
        <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <div>
            <label className={labelClass} htmlFor="eui-area">
              Total floor area
              <InfoTooltip content="Typically gross floor area per your reporting standard." />
            </label>
            <FieldShell error={errors.floorArea}>
              <input
                id="eui-area"
                className={inputClass}
                inputMode="decimal"
                value={input.floorArea}
                onChange={(e) => set({ floorArea: e.target.value })}
              />
            </FieldShell>
            {errors.floorArea ? (
              <p className="mt-1 text-xs text-rose-600">{errors.floorArea}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="eui-au">
              Unit
            </label>
            <select
              id="eui-au"
              className={selectClass}
              value={input.areaUnit}
              onChange={(e) => switchAreaUnit(e.target.value as AreaUnit)}
            >
              {(Object.keys(AREA_UNIT_LABELS) as AreaUnit[]).map((u) => (
                <option key={u} value={u}>
                  {AREA_UNIT_LABELS[u]}
                </option>
              ))}
            </select>
          </div>
        </div>
      ) : null}

      {showEui ? (
        <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <div>
            <label className={labelClass} htmlFor="eui-val">
              Energy Use Intensity (EUI)
            </label>
            <FieldShell error={errors.eui}>
              <input
                id="eui-val"
                className={inputClass}
                inputMode="decimal"
                value={input.eui}
                onChange={(e) => set({ eui: e.target.value })}
              />
            </FieldShell>
            {errors.eui ? (
              <p className="mt-1 text-xs text-rose-600">{errors.eui}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="eui-uu">
              Unit
            </label>
            <select
              id="eui-uu"
              className={selectClass}
              value={input.euiUnit}
              onChange={(e) => switchEuiUnit(e.target.value as EUIUnit)}
            >
              {(Object.keys(EUI_UNIT_LABELS) as EUIUnit[]).map((u) => (
                <option key={u} value={u}>
                  {EUI_UNIT_LABELS[u]}
                </option>
              ))}
            </select>
          </div>
        </div>
      ) : (
        <div>
          <label className={labelClass} htmlFor="eui-out-u">
            Display EUI unit
          </label>
          <select
            id="eui-out-u"
            className={selectClass}
            value={input.euiUnit}
            onChange={(e) => set({ euiUnit: e.target.value as EUIUnit })}
          >
            {(Object.keys(EUI_UNIT_LABELS) as EUIUnit[]).map((u) => (
              <option key={u} value={u}>
                {EUI_UNIT_LABELS[u]}
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <button
          type="button"
          className="text-xs font-medium text-primary underline"
          onClick={() => set({ showComparison: !input.showComparison })}
        >
          {input.showComparison ? 'Hide' : 'Show'} building comparison
        </button>
      </div>
      {input.showComparison ? (
        <div className="space-y-3 rounded-xl border border-border bg-muted/10 p-3">
          <p className="text-xs text-muted-foreground">
            Comparable use, climate, hours, and measurement boundaries are
            required for meaningful benchmarking.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <select
              className={selectClass}
              value={input.compareEnergyUnit}
              aria-label="Compare energy unit"
              onChange={(e) =>
                set({ compareEnergyUnit: e.target.value as EnergyUnit })
              }
            >
              {(Object.keys(ENERGY_UNIT_LABELS) as EnergyUnit[]).map((u) => (
                <option key={u} value={u}>
                  {ENERGY_UNIT_LABELS[u]}
                </option>
              ))}
            </select>
            <select
              className={selectClass}
              value={input.compareAreaUnit}
              aria-label="Compare area unit"
              onChange={(e) =>
                set({ compareAreaUnit: e.target.value as AreaUnit })
              }
            >
              {(Object.keys(AREA_UNIT_LABELS) as AreaUnit[]).map((u) => (
                <option key={u} value={u}>
                  {AREA_UNIT_LABELS[u]}
                </option>
              ))}
            </select>
          </div>
          {(
            [
              ['energyA', 'Building A energy', errors.energyA],
              ['areaA', 'Building A area', errors.areaA],
              ['energyB', 'Building B energy', errors.energyB],
              ['areaB', 'Building B area', errors.areaB],
            ] as const
          ).map(([key, label, err]) => (
            <div key={key}>
              <label className={labelClass} htmlFor={`eui-${key}`}>
                {label}
              </label>
              <FieldShell error={err}>
                <input
                  id={`eui-${key}`}
                  className={inputClass}
                  inputMode="decimal"
                  value={input[key]}
                  onChange={(e) => set({ [key]: e.target.value })}
                />
              </FieldShell>
              {err ? <p className="mt-1 text-xs text-rose-600">{err}</p> : null}
            </div>
          ))}
          <select
            className={selectClass}
            value={input.compareEuiUnit}
            aria-label="Compare EUI unit"
            onChange={(e) =>
              set({ compareEuiUnit: e.target.value as EUIUnit })
            }
          >
            {(Object.keys(EUI_UNIT_LABELS) as EUIUnit[]).map((u) => (
              <option key={u} value={u}>
                Compare as {EUI_UNIT_LABELS[u]}
              </option>
            ))}
          </select>
        </div>
      ) : null}

      <div>
        <button
          type="button"
          className="text-xs font-medium text-primary underline"
          onClick={() => set({ showSavings: !input.showSavings })}
        >
          {input.showSavings ? 'Hide' : 'Show'} target EUI / savings estimate
        </button>
      </div>
      {input.showSavings ? (
        <div className="grid gap-3 rounded-xl border border-border bg-muted/10 p-3 sm:grid-cols-2">
          {(
            [
              ['currentEui', 'Current EUI', errors.currentEui],
              ['targetEui', 'Target EUI', errors.targetEui],
              ['savingsArea', 'Floor area', errors.savingsArea],
            ] as const
          ).map(([key, label, err]) => (
            <div key={key}>
              <label className={labelClass} htmlFor={`eui-${key}`}>
                {label}
              </label>
              <FieldShell error={err}>
                <input
                  id={`eui-${key}`}
                  className={inputClass}
                  inputMode="decimal"
                  value={input[key]}
                  onChange={(e) => set({ [key]: e.target.value })}
                />
              </FieldShell>
              {err ? <p className="mt-1 text-xs text-rose-600">{err}</p> : null}
            </div>
          ))}
          <div>
            <label className={labelClass} htmlFor="eui-su">
              EUI unit
            </label>
            <select
              id="eui-su"
              className={selectClass}
              value={input.savingsEuiUnit}
              onChange={(e) => {
                const next = e.target.value as EUIUnit;
                const cur = Number(input.currentEui.replace(/,/g, ''));
                const tgt = Number(input.targetEui.replace(/,/g, ''));
                set({
                  savingsEuiUnit: next,
                  currentEui: Number.isFinite(cur)
                    ? String(
                        Number(
                          convertEUI(cur, input.savingsEuiUnit, next).toPrecision(
                            10,
                          ),
                        ),
                      )
                    : input.currentEui,
                  targetEui: Number.isFinite(tgt)
                    ? String(
                        Number(
                          convertEUI(tgt, input.savingsEuiUnit, next).toPrecision(
                            10,
                          ),
                        ),
                      )
                    : input.targetEui,
                });
              }}
            >
              {(Object.keys(EUI_UNIT_LABELS) as EUIUnit[]).map((u) => (
                <option key={u} value={u}>
                  {EUI_UNIT_LABELS[u]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="eui-sau">
              Area unit
            </label>
            <select
              id="eui-sau"
              className={selectClass}
              value={input.savingsAreaUnit}
              onChange={(e) => {
                const next = e.target.value as AreaUnit;
                const n = Number(input.savingsArea.replace(/,/g, ''));
                if (!Number.isFinite(n)) {
                  set({ savingsAreaUnit: next });
                  return;
                }
                const m2 = convertAreaToM2(n, input.savingsAreaUnit);
                set({
                  savingsAreaUnit: next,
                  savingsArea: String(
                    Number(convertM2ToAreaUnit(m2, next).toPrecision(10)),
                  ),
                });
              }}
            >
              {(Object.keys(AREA_UNIT_LABELS) as AreaUnit[]).map((u) => (
                <option key={u} value={u}>
                  {AREA_UNIT_LABELS[u]}
                </option>
              ))}
            </select>
          </div>
        </div>
      ) : null}

      {errors.form ? (
        <p className="text-sm text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
