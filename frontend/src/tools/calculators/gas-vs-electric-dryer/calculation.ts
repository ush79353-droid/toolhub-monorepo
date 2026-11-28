/**
 * Gas vs Electric Dryer — pure operating-cost math.
 * Reuses power conversion + money formatting from electricity-cost.
 */

import {
  convertPower,
  fmt,
  formatMoney,
} from '../electricity-cost/calculation';
import type { SupportedCurrency } from '@/tools/shared/currency';
import {
  DAYS_PER_YEAR,
  type DryerComparisonResult,
  type DryerCostInput,
  type DryerOperatingCost,
  type GasEnergyUnit,
  type GasPriceUnit,
  type LongTermCost,
  type PaybackResult,
  type PowerUnit,
  type TimeUnit,
} from './types';

const BTU_PER_KWH = 3412.141633;
const BTU_PER_THERM = 100_000;
const BTU_PER_KBTU = 1000;
const BTU_PER_MMBTU = 1_000_000;
const MJ_PER_KWH = 3.6;

export function convertPowerToKW(value: number, unit: PowerUnit): number {
  return convertPower(value, unit, 'kW');
}

export function convertTimeToHours(value: number, unit: TimeUnit): number {
  if (!Number.isFinite(value)) return NaN;
  return unit === 'h' ? value : value / 60;
}

export function convertGasEnergyToKWh(
  value: number,
  unit: GasEnergyUnit,
): number {
  if (!Number.isFinite(value)) return NaN;
  switch (unit) {
    case 'kWh':
      return value;
    case 'MJ':
      return value / MJ_PER_KWH;
    case 'Btu':
      return value / BTU_PER_KWH;
    case 'kBtu':
      return (value * BTU_PER_KBTU) / BTU_PER_KWH;
    case 'therm':
      return (value * BTU_PER_THERM) / BTU_PER_KWH;
    default:
      return NaN;
  }
}

export function convertKWhToGasEnergy(
  kWh: number,
  unit: GasEnergyUnit,
): number {
  if (!Number.isFinite(kWh)) return NaN;
  switch (unit) {
    case 'kWh':
      return kWh;
    case 'MJ':
      return kWh * MJ_PER_KWH;
    case 'Btu':
      return kWh * BTU_PER_KWH;
    case 'kBtu':
      return (kWh * BTU_PER_KWH) / BTU_PER_KBTU;
    case 'therm':
      return (kWh * BTU_PER_KWH) / BTU_PER_THERM;
    default:
      return NaN;
  }
}

/** Convert gas tariff to currency per kWh thermal. */
export function convertGasTariffToPerKWh(
  price: number,
  unit: GasPriceUnit,
): number {
  if (!Number.isFinite(price)) return NaN;
  switch (unit) {
    case 'per-kWh':
      return price;
    case 'per-therm':
      return price / convertGasEnergyToKWh(1, 'therm');
    case 'per-MMBtu':
      return price / ((BTU_PER_MMBTU) / BTU_PER_KWH);
    case 'per-MJ':
      return price * MJ_PER_KWH;
    default:
      return NaN;
  }
}

export function calculateAnnualLoads(loadsPerWeek: number): number {
  return loadsPerWeek * (DAYS_PER_YEAR / 7);
}

export function calculateElectricDryerConsumption(
  powerKW: number,
  hours: number,
): number {
  return powerKW * hours;
}

export function calculateElectricDryerCost(
  kWhPerLoad: number,
  pricePerKWh: number,
): number {
  return kWhPerLoad * pricePerKWh;
}

export function calculateGasDryerElectricity(
  powerKW: number,
  hours: number,
): number {
  return powerKW * hours;
}

export function calculateGasDryerGasConsumption(
  thermalKW: number,
  hours: number,
): number {
  return thermalKW * hours;
}

export function calculateGasDryerCost(opts: {
  elecKWh: number;
  gasKWh: number;
  elecPrice: number;
  gasPricePerKWh: number;
}): { electricityCost: number; gasCost: number; total: number } {
  const electricityCost = opts.elecKWh * opts.elecPrice;
  const gasCost = opts.gasKWh * opts.gasPricePerKWh;
  return {
    electricityCost,
    gasCost,
    total: electricityCost + gasCost,
  };
}

export function scaleOperatingCost(
  perLoad: number,
  elecKWh: number,
  gasKWh: number,
  elecCost: number,
  gasCost: number,
  cyclesPerYear: number,
): DryerOperatingCost {
  const weeklyCycles = cyclesPerYear / (DAYS_PER_YEAR / 7);
  const monthlyCycles = cyclesPerYear / 12;
  return {
    electricityPerLoadKWh: elecKWh,
    gasEnergyPerLoadKWh: gasKWh,
    electricityCostPerLoad: elecCost,
    gasCostPerLoad: gasCost,
    totalCostPerLoad: perLoad,
    weeklyCost: perLoad * weeklyCycles,
    monthlyCost: perLoad * monthlyCycles,
    annualCost: perLoad * cyclesPerYear,
    annualElectricityKWh: elecKWh * cyclesPerYear,
    annualGasKWh: gasKWh * cyclesPerYear,
  };
}

export function compareDryerOperatingCosts(
  electric: DryerOperatingCost,
  gas: DryerOperatingCost,
): {
  annualCostDifference: number;
  percentageDifference: number | null;
  cheaperDryer: 'electric' | 'gas' | 'equal';
} {
  const annualCostDifference = electric.annualCost - gas.annualCost;
  const percentageDifference =
    electric.annualCost === 0
      ? gas.annualCost === 0
        ? 0
        : null
      : (annualCostDifference / electric.annualCost) * 100;
  const eps = 1e-9 * Math.max(1, Math.abs(electric.annualCost));
  let cheaperDryer: 'electric' | 'gas' | 'equal' = 'equal';
  if (annualCostDifference > eps) cheaperDryer = 'gas';
  else if (annualCostDifference < -eps) cheaperDryer = 'electric';
  return { annualCostDifference, percentageDifference, cheaperDryer };
}

export function calculateLongTermDryerCost(
  annualElectric: number,
  annualGas: number,
  yearsList: number[] = [1, 3, 5, 10],
): LongTermCost[] {
  return yearsList.map((years) => ({
    years,
    electric: annualElectric * years,
    gas: annualGas * years,
  }));
}

export function calculateDryerPaybackPeriod(opts: {
  electricPurchase: number;
  gasPurchase: number;
  gasInstallExtra: number;
  annualSavingsElectricMinusGas: number;
}): PaybackResult {
  const initialGas = opts.gasPurchase + opts.gasInstallExtra;
  const initialDelta = initialGas - opts.electricPurchase;
  const S = opts.annualSavingsElectricMinusGas;
  if (S <= 0) {
    if (initialDelta <= 0) {
      return {
        initialDelta,
        annualSavings: S,
        paybackYears: null,
        message:
          S < 0
            ? 'Gas dryer has higher or equal operating costs — no operating-cost payback versus electric.'
            : initialDelta < 0
              ? 'Gas dryer has a lower (or equal) initial cost and equal operating costs.'
              : 'No annual operating savings; payback not applicable.',
      };
    }
    return {
      initialDelta,
      annualSavings: S,
      paybackYears: null,
      message:
        'No positive annual operating savings versus electric — payback period not applicable.',
    };
  }
  if (initialDelta <= 0) {
    return {
      initialDelta,
      annualSavings: S,
      paybackYears: 0,
      message:
        'Gas dryer has lower (or equal) initial cost and lower estimated operating costs.',
    };
  }
  return {
    initialDelta,
    annualSavings: S,
    paybackYears: initialDelta / S,
    message: `Estimated payback ≈ ${fmt(initialDelta / S, 2)} years (constant prices; excludes maintenance/inflation).`,
  };
}

function parseNonNeg(raw: string, allowZero: boolean): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return NaN;
  if (n < 0) return NaN;
  if (!allowZero && n === 0) return NaN;
  if (n > 1e12) return NaN;
  return n;
}

export function calculateDryerComparison(
  input: DryerCostInput,
): DryerComparisonResult | null {
  const currency = input.currency;
  const warnings: string[] = [
    'Illustrative estimates — actual dryer ratings, cycle times, and utility tariffs vary.',
    'Gas dryers use both natural gas (heat) and electricity (motor/controls).',
    'Long-term projections assume constant prices and exclude maintenance and inflation.',
    'Currency selection changes denomination only (no FX conversion).',
  ];

  const duration = parseNonNeg(input.cycleDuration, true);
  const loads = parseNonNeg(input.loadsPerWeek, true);
  const elecPrice = parseNonNeg(input.electricityPrice, true);
  const gasPriceRaw = parseNonNeg(input.gasPrice, true);
  if (
    duration == null ||
    loads == null ||
    elecPrice == null ||
    gasPriceRaw == null ||
    [duration, loads, elecPrice, gasPriceRaw].some((x) => Number.isNaN(x))
  ) {
    return null;
  }
  if (duration === 0 && loads > 0) {
    // zero duration with loads is invalid for from-power modes; allow if manual
  }

  const hours = convertTimeToHours(duration, input.cycleUnit);
  if (!Number.isFinite(hours) || hours < 0) return null;

  const cyclesPerYear = calculateAnnualLoads(loads);
  const cyclesPerMonth = cyclesPerYear / 12;
  const gasPricePerKWh = convertGasTariffToPerKWh(
    gasPriceRaw,
    input.gasPriceUnit,
  );
  if (!Number.isFinite(gasPricePerKWh)) return null;

  // Electric dryer
  let electricKWh: number;
  if (input.electricMode === 'manual') {
    const m = parseNonNeg(input.electricKWhPerLoad, true);
    if (m == null || Number.isNaN(m)) return null;
    electricKWh = m;
  } else {
    const p = parseNonNeg(input.electricPower, true);
    if (p == null || Number.isNaN(p)) return null;
    if (hours === 0 && p > 0 && loads > 0) return null;
    electricKWh = calculateElectricDryerConsumption(
      convertPowerToKW(p, input.electricPowerUnit),
      hours,
    );
  }
  const electricCostPerLoad = calculateElectricDryerCost(
    electricKWh,
    elecPrice,
  );
  const electric = scaleOperatingCost(
    electricCostPerLoad,
    electricKWh,
    0,
    electricCostPerLoad,
    0,
    cyclesPerYear,
  );

  // Gas dryer electricity
  let gasElecKWh: number;
  if (input.gasElecMode === 'manual') {
    const m = parseNonNeg(input.gasElecKWhPerLoad, true);
    if (m == null || Number.isNaN(m)) return null;
    gasElecKWh = m;
  } else {
    const p = parseNonNeg(input.gasElectricalPower, true);
    if (p == null || Number.isNaN(p)) return null;
    gasElecKWh = calculateGasDryerElectricity(
      convertPowerToKW(p, input.gasElectricalPowerUnit),
      hours,
    );
  }

  // Gas thermal
  let gasKWh: number;
  if (input.gasThermalMode === 'manual') {
    const m = parseNonNeg(input.gasEnergyPerLoad, true);
    if (m == null || Number.isNaN(m)) return null;
    gasKWh = convertGasEnergyToKWh(m, input.gasEnergyUnit);
  } else {
    const p = parseNonNeg(input.gasThermalPower, true);
    if (p == null || Number.isNaN(p)) return null;
    gasKWh = calculateGasDryerGasConsumption(
      convertPowerToKW(p, input.gasThermalPowerUnit),
      hours,
    );
  }

  const gasParts = calculateGasDryerCost({
    elecKWh: gasElecKWh,
    gasKWh,
    elecPrice,
    gasPricePerKWh,
  });
  const gas = scaleOperatingCost(
    gasParts.total,
    gasElecKWh,
    gasKWh,
    gasParts.electricityCost,
    gasParts.gasCost,
    cyclesPerYear,
  );

  const cmp = compareDryerOperatingCosts(electric, gas);
  const longTerm = calculateLongTermDryerCost(
    electric.annualCost,
    gas.annualCost,
  );

  let payback: PaybackResult | null = null;
  if (input.showPurchase) {
    const ep = parseNonNeg(input.electricPurchase, true);
    const gp = parseNonNeg(input.gasPurchase, true);
    const gi = parseNonNeg(input.gasInstallExtra, true) ?? 0;
    if (
      ep != null &&
      gp != null &&
      !Number.isNaN(ep) &&
      !Number.isNaN(gp) &&
      !Number.isNaN(gi)
    ) {
      payback = calculateDryerPaybackPeriod({
        electricPurchase: ep,
        gasPurchase: gp,
        gasInstallExtra: gi,
        annualSavingsElectricMinusGas: cmp.annualCostDifference,
      });
    }
  }

  const cheaperLabel =
    cmp.cheaperDryer === 'gas'
      ? 'Gas dryer has lower estimated annual operating costs.'
      : cmp.cheaperDryer === 'electric'
        ? 'Electric dryer has lower estimated annual operating costs.'
        : 'Estimated operating costs are approximately equal.';

  const formulaSteps = [
    `Cycle time = ${fmt(hours, 4)} h · loads/week = ${fmt(loads, 4)}`,
    `Cycles/year = loads/week × ${DAYS_PER_YEAR}/7 ≈ ${fmt(cyclesPerYear, 4)}`,
    `Electric: ${fmt(electricKWh, 4)} kWh/load × ${fmt(elecPrice, 4)} = ${formatMoney(electricCostPerLoad, currency)}/load`,
    `Gas: elec ${fmt(gasElecKWh, 4)} kWh + gas ${fmt(gasKWh, 4)} kWh thermal → ${formatMoney(gasParts.total, currency)}/load`,
    `Annual: electric ${formatMoney(electric.annualCost, currency)} · gas ${formatMoney(gas.annualCost, currency)}`,
    `Difference (electric − gas) = ${formatMoney(cmp.annualCostDifference, currency)}/year`,
    cheaperLabel,
  ];

  return {
    currency,
    cyclesPerYear,
    cyclesPerMonth,
    electric,
    gas,
    annualCostDifference: cmp.annualCostDifference,
    percentageDifference: cmp.percentageDifference,
    cheaperDryer: cmp.cheaperDryer,
    longTerm: input.showLongTerm ? longTerm : [],
    payback,
    explanation: `${cheaperLabel} Relative difference vs electric baseline: ${
      cmp.percentageDifference == null
        ? 'n/a'
        : `${fmt(cmp.percentageDifference, 2)}%`
    }.`,
    warnings,
    formulaSteps,
  };
}

export { fmt, formatMoney };
export type { SupportedCurrency };
