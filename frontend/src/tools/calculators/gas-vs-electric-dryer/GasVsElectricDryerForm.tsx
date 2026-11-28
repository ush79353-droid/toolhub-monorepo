'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  CURRENCY_DENOMINATION_NOTE,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { convertPower } from '../electricity-cost/calculation';
import {
  convertGasEnergyToKWh,
  convertKWhToGasEnergy,
  convertTimeToHours,
} from './calculation';
import {
  ENERGY_PER_LOAD_LABELS,
  GAS_ENERGY_LABELS,
  GAS_PRICE_LABELS,
  POWER_UNIT_LABELS,
  TIME_UNIT_LABELS,
  type ConsumptionMode,
  type DryerCostInput,
  type DryerFieldErrors,
  type DryerComparisonResult,
  type GasEnergyUnit,
  type GasPriceUnit,
  type PowerUnit,
  type TimeUnit,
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

function parseFinite(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

interface Props {
  input: DryerCostInput;
  errors: DryerFieldErrors;
  result: DryerComparisonResult | null;
  onChange: (next: DryerCostInput) => void;
}

export function GasVsElectricDryerForm({
  input,
  errors,
  result: _result,
  onChange,
}: Props) {
  void _result;
  const set = (patch: Partial<DryerCostInput>) =>
    onChange({ ...input, ...patch });

  const switchPower = (
    field: 'electricPower' | 'gasElectricalPower' | 'gasThermalPower',
    unitField:
      | 'electricPowerUnit'
      | 'gasElectricalPowerUnit'
      | 'gasThermalPowerUnit',
    next: PowerUnit,
  ) => {
    if (next === input[unitField]) return;
    const raw = input[field];
    const n = parseFinite(raw);
    if (n == null) {
      set({ [unitField]: next } as Partial<DryerCostInput>);
      return;
    }
    set({
      [unitField]: next,
      [field]: String(
        Number(convertPower(n, input[unitField], next).toPrecision(10)),
      ),
    } as Partial<DryerCostInput>);
  };

  const switchTime = (next: TimeUnit) => {
    if (next === input.cycleUnit) return;
    const n = parseFinite(input.cycleDuration);
    if (n == null) {
      set({ cycleUnit: next });
      return;
    }
    const hours = convertTimeToHours(n, input.cycleUnit);
    const nextVal = next === 'h' ? hours : hours * 60;
    set({
      cycleUnit: next,
      cycleDuration: String(Number(nextVal.toPrecision(10))),
    });
  };

  const switchGasEnergy = (next: GasEnergyUnit) => {
    if (next === input.gasEnergyUnit) return;
    const n = parseFinite(input.gasEnergyPerLoad);
    if (n == null) {
      set({ gasEnergyUnit: next });
      return;
    }
    const kWh = convertGasEnergyToKWh(n, input.gasEnergyUnit);
    set({
      gasEnergyUnit: next,
      gasEnergyPerLoad: String(
        Number(convertKWhToGasEnergy(kWh, next).toPrecision(10)),
      ),
    });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className={labelClass} htmlFor="dryer-currency">
          Currency
          <InfoTooltip content={CURRENCY_DENOMINATION_NOTE} />
        </label>
        <CurrencySelect
          id="dryer-currency"
          value={input.currency}
          onChange={(currency: SupportedCurrency) => set({ currency })}
        />
        <p className="mt-1 text-xs text-muted-foreground">
          {CURRENCY_DENOMINATION_NOTE}
        </p>
      </div>

      <section className={sectionClass} aria-labelledby="dryer-habits">
        <h3 id="dryer-habits" className="text-sm font-semibold text-accent">
          Drying habits
        </h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="dryer-cycle">
              Time per drying cycle
              <InfoTooltip content="Typical household cycles are often 45–70 minutes; check your appliance manual." />
            </label>
            <div className="grid grid-cols-[1fr_auto] gap-2">
              <FieldShell error={errors.cycleDuration}>
                <input
                  id="dryer-cycle"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.cycleDuration}
                  onChange={(e) => set({ cycleDuration: e.target.value })}
                />
              </FieldShell>
              <select
                className={`${selectClass} w-[7.5rem]`}
                aria-label="Cycle time unit"
                value={input.cycleUnit}
                onChange={(e) => switchTime(e.target.value as TimeUnit)}
              >
                {(Object.keys(TIME_UNIT_LABELS) as TimeUnit[]).map((u) => (
                  <option key={u} value={u}>
                    {TIME_UNIT_LABELS[u]}
                  </option>
                ))}
              </select>
            </div>
            {errors.cycleDuration ? (
              <p className="mt-1 text-xs text-rose-600">{errors.cycleDuration}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="dryer-loads">
              Drying loads per week
            </label>
            <FieldShell error={errors.loadsPerWeek}>
              <input
                id="dryer-loads"
                className={inputClass}
                inputMode="decimal"
                value={input.loadsPerWeek}
                onChange={(e) => set({ loadsPerWeek: e.target.value })}
              />
              <span className="pr-3 text-xs text-muted-foreground">
                loads/week
              </span>
            </FieldShell>
            {errors.loadsPerWeek ? (
              <p className="mt-1 text-xs text-rose-600">{errors.loadsPerWeek}</p>
            ) : null}
          </div>
        </div>
      </section>

      <section className={sectionClass} aria-labelledby="dryer-electric">
        <h3 id="dryer-electric" className="text-sm font-semibold text-accent">
          Electric dryer
        </h3>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass} htmlFor="dryer-elec-mode">
              Electricity per load
            </label>
            <select
              id="dryer-elec-mode"
              className={selectClass}
              value={input.electricMode}
              onChange={(e) =>
                set({ electricMode: e.target.value as ConsumptionMode })
              }
            >
              <option value="from-power">Calculate from power × time</option>
              <option value="manual">Enter measured kWh/load</option>
            </select>
          </div>
          {input.electricMode === 'from-power' ? (
            <div>
              <label className={labelClass} htmlFor="dryer-elec-power">
                Electric dryer power
                <InfoTooltip content="Many electric dryers are roughly 2–6 kW. Nameplate wattage is preferred over guesses." />
              </label>
              <div className="grid grid-cols-[1fr_auto] gap-2">
                <FieldShell error={errors.electricPower}>
                  <input
                    id="dryer-elec-power"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.electricPower}
                    onChange={(e) => set({ electricPower: e.target.value })}
                  />
                </FieldShell>
                <select
                  className={`${selectClass} w-[5.5rem]`}
                  aria-label="Electric power unit"
                  value={input.electricPowerUnit}
                  onChange={(e) =>
                    switchPower(
                      'electricPower',
                      'electricPowerUnit',
                      e.target.value as PowerUnit,
                    )
                  }
                >
                  {(Object.keys(POWER_UNIT_LABELS) as PowerUnit[]).map((u) => (
                    <option key={u} value={u}>
                      {POWER_UNIT_LABELS[u]}
                    </option>
                  ))}
                </select>
              </div>
              {errors.electricPower ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.electricPower}
                </p>
              ) : null}
            </div>
          ) : (
            <div>
              <label className={labelClass} htmlFor="dryer-elec-kwh">
                Electricity per load ({ENERGY_PER_LOAD_LABELS.kWh})
              </label>
              <FieldShell error={errors.electricKWhPerLoad}>
                <input
                  id="dryer-elec-kwh"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.electricKWhPerLoad}
                  onChange={(e) => set({ electricKWhPerLoad: e.target.value })}
                />
              </FieldShell>
              {errors.electricKWhPerLoad ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.electricKWhPerLoad}
                </p>
              ) : null}
            </div>
          )}
          <div>
            <label className={labelClass} htmlFor="dryer-elec-price">
              Electricity unit cost
            </label>
            <FieldShell error={errors.electricityPrice}>
              <input
                id="dryer-elec-price"
                className={inputClass}
                inputMode="decimal"
                value={input.electricityPrice}
                onChange={(e) => set({ electricityPrice: e.target.value })}
              />
              <span className="pr-3 text-xs text-muted-foreground">/kWh</span>
            </FieldShell>
            {errors.electricityPrice ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.electricityPrice}
              </p>
            ) : null}
          </div>
        </div>
      </section>

      <section className={sectionClass} aria-labelledby="dryer-gas">
        <h3 id="dryer-gas" className="text-sm font-semibold text-accent">
          Gas dryer
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">
          Includes electrical motor/controls plus gas heat input.
        </p>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass} htmlFor="dryer-gas-elec-mode">
              Gas dryer electricity per load
            </label>
            <select
              id="dryer-gas-elec-mode"
              className={selectClass}
              value={input.gasElecMode}
              onChange={(e) =>
                set({ gasElecMode: e.target.value as ConsumptionMode })
              }
            >
              <option value="from-power">Calculate from electrical power × time</option>
              <option value="manual">Enter measured kWh/load</option>
            </select>
          </div>
          {input.gasElecMode === 'from-power' ? (
            <div>
              <label className={labelClass} htmlFor="dryer-gas-elec-power">
                Gas dryer electrical power
                <InfoTooltip content="Gas dryers still use electricity for the drum motor, controls, and sometimes ignition — often a few hundred watts." />
              </label>
              <div className="grid grid-cols-[1fr_auto] gap-2">
                <FieldShell error={errors.gasElectricalPower}>
                  <input
                    id="dryer-gas-elec-power"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.gasElectricalPower}
                    onChange={(e) =>
                      set({ gasElectricalPower: e.target.value })
                    }
                  />
                </FieldShell>
                <select
                  className={`${selectClass} w-[5.5rem]`}
                  aria-label="Gas electrical power unit"
                  value={input.gasElectricalPowerUnit}
                  onChange={(e) =>
                    switchPower(
                      'gasElectricalPower',
                      'gasElectricalPowerUnit',
                      e.target.value as PowerUnit,
                    )
                  }
                >
                  {(Object.keys(POWER_UNIT_LABELS) as PowerUnit[]).map((u) => (
                    <option key={u} value={u}>
                      {POWER_UNIT_LABELS[u]}
                    </option>
                  ))}
                </select>
              </div>
              {errors.gasElectricalPower ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.gasElectricalPower}
                </p>
              ) : null}
            </div>
          ) : (
            <div>
              <label className={labelClass} htmlFor="dryer-gas-elec-kwh">
                Electricity per load (gas dryer)
              </label>
              <FieldShell error={errors.gasElecKWhPerLoad}>
                <input
                  id="dryer-gas-elec-kwh"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.gasElecKWhPerLoad}
                  onChange={(e) => set({ gasElecKWhPerLoad: e.target.value })}
                />
              </FieldShell>
              {errors.gasElecKWhPerLoad ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.gasElecKWhPerLoad}
                </p>
              ) : null}
            </div>
          )}

          <div>
            <label className={labelClass} htmlFor="dryer-gas-thermal-mode">
              Gas heat input
            </label>
            <select
              id="dryer-gas-thermal-mode"
              className={selectClass}
              value={input.gasThermalMode}
              onChange={(e) =>
                set({ gasThermalMode: e.target.value as ConsumptionMode })
              }
            >
              <option value="from-power">
                Calculate from thermal input rating × time
              </option>
              <option value="manual">Enter measured gas energy/load</option>
            </select>
          </div>
          {input.gasThermalMode === 'from-power' ? (
            <div>
              <label className={labelClass} htmlFor="dryer-gas-thermal">
                Gas heat input rating
                <InfoTooltip content="Use the appliance’s rated gas input (often listed in Btu/h). Default 6.448 kW is only an illustrative thermal equivalent." />
              </label>
              <div className="grid grid-cols-[1fr_auto] gap-2">
                <FieldShell error={errors.gasThermalPower}>
                  <input
                    id="dryer-gas-thermal"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.gasThermalPower}
                    onChange={(e) => set({ gasThermalPower: e.target.value })}
                  />
                </FieldShell>
                <select
                  className={`${selectClass} w-[5.5rem]`}
                  aria-label="Gas thermal power unit"
                  value={input.gasThermalPowerUnit}
                  onChange={(e) =>
                    switchPower(
                      'gasThermalPower',
                      'gasThermalPowerUnit',
                      e.target.value as PowerUnit,
                    )
                  }
                >
                  {(Object.keys(POWER_UNIT_LABELS) as PowerUnit[]).map((u) => (
                    <option key={u} value={u}>
                      {POWER_UNIT_LABELS[u]}
                    </option>
                  ))}
                </select>
              </div>
              {errors.gasThermalPower ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.gasThermalPower}
                </p>
              ) : null}
            </div>
          ) : (
            <div>
              <label className={labelClass} htmlFor="dryer-gas-energy">
                Gas consumption per load
              </label>
              <div className="grid grid-cols-[1fr_auto] gap-2">
                <FieldShell error={errors.gasEnergyPerLoad}>
                  <input
                    id="dryer-gas-energy"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.gasEnergyPerLoad}
                    onChange={(e) => set({ gasEnergyPerLoad: e.target.value })}
                  />
                </FieldShell>
                <select
                  className={`${selectClass} w-[9rem]`}
                  aria-label="Gas energy unit"
                  value={input.gasEnergyUnit}
                  onChange={(e) =>
                    switchGasEnergy(e.target.value as GasEnergyUnit)
                  }
                >
                  {(Object.keys(GAS_ENERGY_LABELS) as GasEnergyUnit[]).map(
                    (u) => (
                      <option key={u} value={u}>
                        {GAS_ENERGY_LABELS[u]}
                      </option>
                    ),
                  )}
                </select>
              </div>
              {errors.gasEnergyPerLoad ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.gasEnergyPerLoad}
                </p>
              ) : null}
            </div>
          )}

          <div>
            <label className={labelClass} htmlFor="dryer-gas-price">
              Natural gas price
            </label>
            <div className="grid grid-cols-[1fr_auto] gap-2">
              <FieldShell error={errors.gasPrice}>
                <input
                  id="dryer-gas-price"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.gasPrice}
                  onChange={(e) => set({ gasPrice: e.target.value })}
                />
              </FieldShell>
              <select
                className={`${selectClass} w-[9rem]`}
                aria-label="Gas price unit"
                value={input.gasPriceUnit}
                onChange={(e) =>
                  set({ gasPriceUnit: e.target.value as GasPriceUnit })
                }
              >
                {(Object.keys(GAS_PRICE_LABELS) as GasPriceUnit[]).map((u) => (
                  <option key={u} value={u}>
                    {GAS_PRICE_LABELS[u]}
                  </option>
                ))}
              </select>
            </div>
            {errors.gasPrice ? (
              <p className="mt-1 text-xs text-rose-600">{errors.gasPrice}</p>
            ) : null}
          </div>
        </div>
      </section>

      <section className={sectionClass} aria-labelledby="dryer-options">
        <h3 id="dryer-options" className="text-sm font-semibold text-accent">
          Optional analysis
        </h3>
        <div className="mt-3 space-y-3">
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.showLongTerm}
              onChange={(e) => set({ showLongTerm: e.target.checked })}
            />
            Show long-term operating cost projection (1–10 years)
          </label>
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.showPurchase}
              onChange={(e) => set({ showPurchase: e.target.checked })}
            />
            Include purchase price / payback comparison
          </label>
          {input.showPurchase ? (
            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <label className={labelClass} htmlFor="dryer-buy-e">
                  Electric purchase price
                </label>
                <FieldShell error={errors.electricPurchase}>
                  <input
                    id="dryer-buy-e"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.electricPurchase}
                    onChange={(e) => set({ electricPurchase: e.target.value })}
                  />
                </FieldShell>
                {errors.electricPurchase ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.electricPurchase}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="dryer-buy-g">
                  Gas purchase price
                </label>
                <FieldShell error={errors.gasPurchase}>
                  <input
                    id="dryer-buy-g"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.gasPurchase}
                    onChange={(e) => set({ gasPurchase: e.target.value })}
                  />
                </FieldShell>
                {errors.gasPurchase ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.gasPurchase}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="dryer-install">
                  Extra gas install cost
                </label>
                <FieldShell error={errors.gasInstallExtra}>
                  <input
                    id="dryer-install"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.gasInstallExtra}
                    onChange={(e) => set({ gasInstallExtra: e.target.value })}
                  />
                </FieldShell>
                {errors.gasInstallExtra ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.gasInstallExtra}
                  </p>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {errors.form ? (
        <p className="text-sm text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
