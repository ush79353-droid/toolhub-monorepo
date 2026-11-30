/**
 * Hot Tub Cost — pure electricity / heating / operating math.
 * Reuses power conversion + money formatting from electricity-cost.
 */

import {
  convertPower,
  fmt,
  formatMoney,
} from '../electricity-cost/calculation';
import type { SupportedCurrency } from '@/tools/shared/currency';
import {
  AVG_DAYS_PER_MONTH,
  CP_WATER_KJ,
  DAYS_PER_MONTH_SIMPLE,
  DAYS_PER_YEAR_AVG,
  DAYS_PER_YEAR_SIMPLE,
  type HeatingBreakdown,
  type HotTubInput,
  type HotTubResult,
  type PeriodEnergyCost,
  type PowerUnit,
  type TempUnit,
  type UsageUnit,
  type VolumeUnit,
} from './types';

export function convertWattsToKilowatts(watts: number): number {
  return watts / 1000;
}

export function convertKilowattsToWatts(kW: number): number {
  return kW * 1000;
}

export function toKW(value: number, unit: PowerUnit): number {
  return convertPower(value, unit, 'kW');
}

export function convertGallonsUSToLiters(gal: number): number {
  return gal * 3.785411784;
}

export function convertGallonsImpToLiters(gal: number): number {
  return gal * 4.54609;
}

export function convertLitersToGallonsUS(L: number): number {
  return L / 3.785411784;
}

export function toLiters(value: number, unit: VolumeUnit): number {
  if (unit === 'L') return value;
  if (unit === 'gal-us') return convertGallonsUSToLiters(value);
  return convertGallonsImpToLiters(value);
}

export function convertFahrenheitToCelsius(f: number): number {
  return ((f - 32) * 5) / 9;
}

export function convertCelsiusToFahrenheit(c: number): number {
  return (c * 9) / 5 + 32;
}

export function toCelsius(value: number, unit: TempUnit): number {
  return unit === 'C' ? value : convertFahrenheitToCelsius(value);
}

/** Normalize usage input to hours per day. */
export function usageToHoursPerDay(
  value: number,
  unit: UsageUnit,
): number {
  switch (unit) {
    case 'min-day':
      return value / 60;
    case 'h-day':
      return value;
    case 'h-week':
      return value / 7;
    case 'h-month':
      return value / DAYS_PER_MONTH_SIMPLE;
    default:
      return NaN;
  }
}

export function calculateHotTubEnergy(
  powerKW: number,
  hours: number,
): number {
  return powerKW * hours;
}

export function calculateHotTubElectricityCost(
  energyKWh: number,
  rate: number,
): number {
  return energyKWh * rate;
}

export function periodFromDaily(
  dailyEnergy: number,
  rate: number,
  days: number,
): PeriodEnergyCost {
  const energyKWh = dailyEnergy * days;
  return {
    energyKWh,
    cost: calculateHotTubElectricityCost(energyKWh, rate),
  };
}

export function calculateWaterHeatingEnergy(opts: {
  volumeLiters: number;
  initialC: number;
  targetC: number;
  efficiencyDecimal: number;
}): HeatingBreakdown {
  const deltaTC = opts.targetC - opts.initialC;
  if (!(deltaTC > 0)) {
    return {
      deltaTC,
      thermalEnergyKWh: 0,
      electricalEnergyKWh: 0,
      heatingTimeHours: null,
      heatingCost: 0,
      noHeatNeeded: true,
    };
  }
  // m ≈ volume liters (1 L ≈ 1 kg); Q = m·cp·ΔT in kJ; E = Q/3600 kWh
  const thermalKJ = opts.volumeLiters * CP_WATER_KJ * deltaTC;
  const thermalEnergyKWh = thermalKJ / 3600;
  const eta = opts.efficiencyDecimal;
  const electricalEnergyKWh =
    eta > 0 ? thermalEnergyKWh / eta : Number.POSITIVE_INFINITY;
  return {
    deltaTC,
    thermalEnergyKWh,
    electricalEnergyKWh,
    heatingTimeHours: null,
    heatingCost: 0,
    noHeatNeeded: false,
  };
}

export function calculateHotTubHeatingTime(
  electricalEnergyKWh: number,
  heaterPowerKW: number,
): number | null {
  if (!(heaterPowerKW > 0)) return null;
  if (!(electricalEnergyKWh > 0)) return 0;
  return electricalEnergyKWh / heaterPowerKW;
}

export function calculateHotTubSavings(opts: {
  currentMonthlyKWh: number;
  improvedMonthlyKWh: number;
  rate: number;
}): {
  energySavedKWh: number;
  monthlySavings: number;
  yearlySavings: number;
  reductionPercent: number;
} {
  const energySavedKWh = opts.currentMonthlyKWh - opts.improvedMonthlyKWh;
  const monthlySavings = energySavedKWh * opts.rate;
  const reductionPercent =
    opts.currentMonthlyKWh > 0
      ? (energySavedKWh / opts.currentMonthlyKWh) * 100
      : 0;
  return {
    energySavedKWh,
    monthlySavings,
    yearlySavings: monthlySavings * 12,
    reductionPercent,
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

function applyBillExtras(
  energyCost: number,
  fixedCharge: number,
  taxPercent: number,
): number {
  const withFixed = energyCost + fixedCharge;
  return withFixed * (1 + taxPercent / 100);
}

export function calculateHotTub(input: HotTubInput): HotTubResult | null {
  const warnings: string[] = [
    'Illustrative estimates — actual use depends on insulation, weather, setpoints, and manufacturer ratings.',
    '1 liter ≈ 1 kg water mass for heating estimates.',
    'Monthly (30-day) and yearly (365-day) projections are shown alongside average-year months (365.2425/12).',
    'Currency selection changes denomination only (no FX).',
    'Do not double-count standby if your standby meter already includes heater/pump loads.',
  ];

  const rate = parseNonNeg(input.electricityRate, true);
  if (rate == null || Number.isNaN(rate)) return null;

  const fixedCharge = parseNonNeg(input.fixedUtilityCharge, true) ?? 0;
  const taxPercent = parseNonNeg(input.taxPercent, true) ?? 0;
  if (Number.isNaN(fixedCharge) || Number.isNaN(taxPercent) || taxPercent > 100)
    return null;

  // —— Basic path (also used as core energy for basic mode) ——
  const powerRaw = parseNonNeg(input.power, true);
  const usageRaw = parseNonNeg(input.usage, true);
  if (
    powerRaw == null ||
    usageRaw == null ||
    Number.isNaN(powerRaw) ||
    Number.isNaN(usageRaw)
  ) {
    return null;
  }

  const powerKW = toKW(powerRaw, input.powerUnit);
  const hoursPerDay = usageToHoursPerDay(usageRaw, input.usageUnit);
  if (!Number.isFinite(hoursPerDay) || hoursPerDay < 0) return null;
  if (input.usageUnit === 'h-day' && hoursPerDay > 24) return null;
  if (input.usageUnit === 'min-day' && usageRaw > 24 * 60) return null;

  const dailyEnergy = calculateHotTubEnergy(powerKW, hoursPerDay);
  const dailyCostEnergy = calculateHotTubElectricityCost(dailyEnergy, rate);

  // Daily cost is energy-only; fixed charge / tax apply on monthly & yearly aggregates.
  const daily: PeriodEnergyCost = {
    energyKWh: dailyEnergy,
    cost: dailyCostEnergy,
  };
  const weekly = periodFromDaily(dailyEnergy, rate, 7);
  const monthly30Raw = periodFromDaily(
    dailyEnergy,
    rate,
    DAYS_PER_MONTH_SIMPLE,
  );
  const monthlyAvgRaw = periodFromDaily(
    dailyEnergy,
    rate,
    AVG_DAYS_PER_MONTH,
  );
  const yearly365Raw = periodFromDaily(
    dailyEnergy,
    rate,
    DAYS_PER_YEAR_SIMPLE,
  );
  const yearlyAvgRaw = periodFromDaily(
    dailyEnergy,
    rate,
    DAYS_PER_YEAR_AVG,
  );

  const monthly30: PeriodEnergyCost = {
    energyKWh: monthly30Raw.energyKWh,
    cost: applyBillExtras(monthly30Raw.cost, fixedCharge, taxPercent),
  };
  const monthlyAvg: PeriodEnergyCost = {
    energyKWh: monthlyAvgRaw.energyKWh,
    cost: applyBillExtras(monthlyAvgRaw.cost, fixedCharge, taxPercent),
  };
  const yearly365: PeriodEnergyCost = {
    energyKWh: yearly365Raw.energyKWh,
    cost: applyBillExtras(yearly365Raw.cost, fixedCharge * 12, taxPercent),
  };
  const yearlyAvg: PeriodEnergyCost = {
    energyKWh: yearlyAvgRaw.energyKWh,
    cost: applyBillExtras(yearlyAvgRaw.cost, fixedCharge * 12, taxPercent),
  };

  let heaterEnergyMonthlyKWh = 0;
  let pumpEnergyMonthlyKWh = 0;
  let equipmentEnergyMonthlyKWh = 0;
  let standbyEnergyMonthlyKWh = 0;
  let waterHeatUpKWh = 0;
  let heating: HeatingBreakdown | null = null;

  if (input.mode === 'advanced') {
    const vol = parseNonNeg(input.volume, false);
    const t0 = parseNonNeg(input.initialTemp, true);
    const t1 = parseNonNeg(input.targetTemp, true);
    const effPct = parseNonNeg(input.heaterEfficiency, false);
    const heaterP = parseNonNeg(input.heaterPower, false);
    const heaterH = parseNonNeg(input.heaterHoursPerDay, true);
    const heaterDays = parseNonNeg(input.heaterDaysPerMonth, false);
    if (
      [vol, t0, t1, effPct, heaterP, heaterH, heaterDays].some(
        (x) => x == null || Number.isNaN(x!),
      ) ||
      effPct! > 100
    ) {
      return null;
    }

    const liters = toLiters(vol!, input.volumeUnit);
    const initialC = toCelsius(t0!, input.tempUnit);
    const targetC = toCelsius(t1!, input.tempUnit);
    const eta = effPct! / 100;
    const heaterKW = toKW(heaterP!, input.heaterPowerUnit);

    heating = calculateWaterHeatingEnergy({
      volumeLiters: liters,
      initialC,
      targetC,
      efficiencyDecimal: eta,
    });
    heating.heatingTimeHours = calculateHotTubHeatingTime(
      heating.electricalEnergyKWh,
      heaterKW,
    );
    heating.heatingCost = calculateHotTubElectricityCost(
      heating.electricalEnergyKWh,
      rate,
    );

    // Recurring heater electrical input (rated input × hours) — do NOT multiply by efficiency again
    const heaterDaily = calculateHotTubEnergy(heaterKW, heaterH!);
    heaterEnergyMonthlyKWh = heaterDaily * heaterDays!;

    // Optional one-time / scheduled heat-up events (thermal→electric)
    if (input.includeWaterHeatUp && !heating.noHeatNeeded) {
      let events = 0;
      if (input.heatingFrequency === 'initial-only') events = 1;
      else if (input.heatingFrequency === 'weekly') events = 52.1775 / 12;
      else if (input.heatingFrequency === 'per-use') {
        const e = parseNonNeg(input.heatEventsPerMonth, true);
        if (e == null || Number.isNaN(e)) return null;
        events = e;
      } else {
        const e = parseNonNeg(input.heatEventsPerMonth, true);
        if (e == null || Number.isNaN(e)) return null;
        events = e;
      }
      waterHeatUpKWh = heating.electricalEnergyKWh * events;
      // If user also runs heater hours, they may overlap — warn; we add heat-up only when frequency is not covered by hours.
      // Spec: separate initial heat-up from maintenance hours. Add heat-up as separate line; user can zero heater hours.
      heaterEnergyMonthlyKWh += waterHeatUpKWh;
    }

    const pumpP = parseNonNeg(input.pumpPower, true);
    const pumpH = parseNonNeg(input.pumpHoursPerDay, true);
    const pumpDays = parseNonNeg(input.pumpDaysPerMonth, false);
    if (
      [pumpP, pumpH, pumpDays].some((x) => x == null || Number.isNaN(x!))
    ) {
      return null;
    }
    if (pumpH! > 24) return null;
    pumpEnergyMonthlyKWh =
      calculateHotTubEnergy(toKW(pumpP!, input.pumpPowerUnit), pumpH!) *
      pumpDays!;

    for (const eq of input.equipment) {
      const p = parseNonNeg(eq.power, true);
      const h = parseNonNeg(eq.hoursPerDay, true);
      const d = parseNonNeg(eq.daysPerMonth, false);
      if ([p, h, d].some((x) => x == null || Number.isNaN(x!))) return null;
      if (h! > 24) return null;
      equipmentEnergyMonthlyKWh +=
        calculateHotTubEnergy(toKW(p!, eq.powerUnit), h!) * d!;
    }

    if (input.includeStandby) {
      if (input.standbyMode === 'power') {
        const sp = parseNonNeg(input.standbyPower, true);
        if (sp == null || Number.isNaN(sp)) return null;
        standbyEnergyMonthlyKWh =
          calculateHotTubEnergy(toKW(sp, input.standbyPowerUnit), 24) *
          DAYS_PER_MONTH_SIMPLE;
      } else {
        const sk = parseNonNeg(input.standbyKWhPerDay, true);
        if (sk == null || Number.isNaN(sk)) return null;
        standbyEnergyMonthlyKWh = sk * DAYS_PER_MONTH_SIMPLE;
      }
    }
  }

  let totalEnergyMonthlyKWh: number;
  let electricityCostMonthly: number;

  if (input.mode === 'basic') {
    totalEnergyMonthlyKWh = monthly30.energyKWh;
    electricityCostMonthly = monthly30.cost;
  } else {
    totalEnergyMonthlyKWh =
      heaterEnergyMonthlyKWh +
      pumpEnergyMonthlyKWh +
      equipmentEnergyMonthlyKWh +
      standbyEnergyMonthlyKWh;

    let energyCharge: number;
    if (input.rateMode === 'tou') {
      const peakR = parseNonNeg(input.peakRate, true);
      const offR = parseNonNeg(input.offPeakRate, true);
      const peakPct = parseNonNeg(input.peakPercent, true);
      if (
        [peakR, offR, peakPct].some((x) => x == null || Number.isNaN(x!)) ||
        peakPct! > 100
      ) {
        return null;
      }
      const ePeak = totalEnergyMonthlyKWh * (peakPct! / 100);
      const eOff = totalEnergyMonthlyKWh - ePeak;
      energyCharge = ePeak * peakR! + eOff * offR!;
    } else {
      energyCharge = totalEnergyMonthlyKWh * rate;
    }
    electricityCostMonthly = applyBillExtras(
      energyCharge,
      fixedCharge,
      taxPercent,
    );
  }

  const water = parseNonNeg(input.waterCostMonthly, true) ?? 0;
  const chem = parseNonNeg(input.chemicalCostMonthly, true) ?? 0;
  const filt = parseNonNeg(input.filterCostMonthly, true) ?? 0;
  const other = parseNonNeg(input.otherCostMonthly, true) ?? 0;
  if ([water, chem, filt, other].some((x) => Number.isNaN(x))) return null;
  const additionalMonthly =
    input.mode === 'advanced' ? water + chem + filt + other : 0;
  const totalOperatingMonthly =
    electricityCostMonthly + additionalMonthly;
  const electricityCostYearly = electricityCostMonthly * 12;
  const totalOperatingYearly = totalOperatingMonthly * 12;

  let savings: HotTubResult['savings'] = null;
  if (input.showSavings) {
    const cur = parseNonNeg(input.currentMonthlyKWh, true);
    const imp = parseNonNeg(input.improvedMonthlyKWh, true);
    if (
      cur != null &&
      imp != null &&
      !Number.isNaN(cur) &&
      !Number.isNaN(imp)
    ) {
      savings = calculateHotTubSavings({
        currentMonthlyKWh: cur,
        improvedMonthlyKWh: imp,
        rate,
      });
    } else if (input.reductionPercent.trim() && cur != null && !Number.isNaN(cur)) {
      const red = parseNonNeg(input.reductionPercent, true);
      if (red == null || Number.isNaN(red) || red > 100) return null;
      const improved = cur * (1 - red / 100);
      savings = calculateHotTubSavings({
        currentMonthlyKWh: cur,
        improvedMonthlyKWh: improved,
        rate,
      });
    }
  }

  const chartPoints =
    input.mode === 'basic'
      ? [
          { label: 'Daily', value: daily.cost },
          { label: 'Weekly', value: weekly.cost },
          { label: 'Monthly', value: monthly30.cost },
          { label: 'Yearly', value: yearly365.cost },
        ]
      : [
          { label: 'Heater', value: heaterEnergyMonthlyKWh },
          { label: 'Pump', value: pumpEnergyMonthlyKWh },
          { label: 'Equipment', value: equipmentEnergyMonthlyKWh },
          { label: 'Standby', value: standbyEnergyMonthlyKWh },
        ];

  const formulaSteps = [
    `Power = ${fmt(powerKW, 4)} kW · usage ≈ ${fmt(hoursPerDay, 4)} h/day`,
    `Daily energy = P × t = ${fmt(dailyEnergy, 4)} kWh · cost ≈ ${formatMoney(daily.cost, input.currency)}`,
    `Monthly (30-day) energy ≈ ${fmt(monthly30.energyKWh, 2)} kWh · cost ≈ ${formatMoney(monthly30.cost, input.currency)}`,
    `Yearly (365-day) energy ≈ ${fmt(yearly365.energyKWh, 2)} kWh · cost ≈ ${formatMoney(yearly365.cost, input.currency)}`,
  ];
  if (heating && input.mode === 'advanced') {
    formulaSteps.push(
      heating.noHeatNeeded
        ? 'Target ≤ initial temperature — no positive heat-up energy.'
        : `Heat-up: ΔT=${fmt(heating.deltaTC, 2)}°C · thermal≈${fmt(heating.thermalEnergyKWh, 2)} kWh · electric≈${fmt(heating.electricalEnergyKWh, 2)} kWh` +
            (heating.heatingTimeHours != null
              ? ` · time≈${fmt(heating.heatingTimeHours, 2)} h`
              : ''),
    );
  }

  return {
    currency: input.currency,
    mode: input.mode,
    powerKW,
    hoursPerDay,
    daily,
    weekly,
    monthly30,
    monthlyAvg,
    yearly365,
    yearlyAvg,
    heaterEnergyMonthlyKWh,
    pumpEnergyMonthlyKWh,
    equipmentEnergyMonthlyKWh,
    standbyEnergyMonthlyKWh,
    waterHeatUpKWh,
    totalEnergyMonthlyKWh,
    electricityCostMonthly,
    electricityCostYearly,
    additionalMonthly,
    totalOperatingMonthly,
    totalOperatingYearly,
    heating,
    chartPoints,
    savings,
    explanation:
      input.mode === 'basic'
        ? `Estimated ${fmt(dailyEnergy, 2)} kWh/day (${formatMoney(daily.cost, input.currency)}) at ${fmt(powerKW, 3)} kW for ${fmt(hoursPerDay, 2)} h/day.`
        : `Estimated monthly electricity ≈ ${fmt(totalEnergyMonthlyKWh, 1)} kWh · ${formatMoney(electricityCostMonthly, input.currency)}; total operating ≈ ${formatMoney(totalOperatingMonthly, input.currency)}.`,
    warnings,
    formulaSteps,
  };
}

export { fmt, formatMoney };
export type { SupportedCurrency };
