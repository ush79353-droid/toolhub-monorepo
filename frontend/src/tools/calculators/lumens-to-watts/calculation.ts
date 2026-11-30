/**
 * Pure lumens ↔ watts engine — no React / Mongo / HTTP.
 */

import { formatCurrencyValue } from '@/tools/shared/currency';
import type {
  BulbPowerRow,
  BulbType,
  FluxUnit,
  LumensWattsInput,
  LumensWattsResult,
} from './types';
import {
  BULB_EFFICACY_PRESETS,
  BULB_TYPE_LABELS,
  COMPARISON_BULB_ORDER,
  DAYS_PER_AVG_MONTH,
  DAYS_PER_YEAR,
  LM_PER_KLM,
} from './types';

export function roundN(n: number, digits = 4): number {
  if (!Number.isFinite(n)) return 0;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function roundMoney(n: number): number {
  return roundN(n, 2);
}

export function convertLumensToKilolumens(lumens: number): number {
  if (!Number.isFinite(lumens)) return NaN;
  return lumens / LM_PER_KLM;
}

export function convertKilolumensToLumens(klm: number): number {
  if (!Number.isFinite(klm)) return NaN;
  return klm * LM_PER_KLM;
}

export function normalizeFluxToLumens(
  value: number,
  unit: FluxUnit
): number {
  if (!Number.isFinite(value)) return NaN;
  return unit === 'klm' ? convertKilolumensToLumens(value) : value;
}

export function calculateWattsFromLumens(
  lumens: number,
  efficacy: number
): number {
  if (
    !Number.isFinite(lumens) ||
    !Number.isFinite(efficacy) ||
    efficacy <= 0
  ) {
    return NaN;
  }
  return lumens / efficacy;
}

export function calculateLumensFromWatts(
  watts: number,
  efficacy: number
): number {
  if (
    !Number.isFinite(watts) ||
    !Number.isFinite(efficacy) ||
    efficacy < 0
  ) {
    return NaN;
  }
  return watts * efficacy;
}

export function calculateLuminousEfficacy(
  lumens: number,
  watts: number
): number {
  if (!Number.isFinite(lumens) || !Number.isFinite(watts) || watts <= 0) {
    return NaN;
  }
  return lumens / watts;
}

export function calculateTotalBulbPower(
  powerPerBulb: number,
  bulbCount: number
): number {
  if (
    !Number.isFinite(powerPerBulb) ||
    !Number.isFinite(bulbCount) ||
    powerPerBulb < 0 ||
    bulbCount < 0
  ) {
    return NaN;
  }
  return powerPerBulb * bulbCount;
}

export function calculateDailyEnergy(
  totalWatts: number,
  hoursPerDay: number
): number {
  if (
    !Number.isFinite(totalWatts) ||
    !Number.isFinite(hoursPerDay) ||
    totalWatts < 0 ||
    hoursPerDay < 0
  ) {
    return NaN;
  }
  return (totalWatts * hoursPerDay) / 1000;
}

export function calculateMonthlyEnergy(
  dailyKwh: number,
  days: number
): number {
  if (
    !Number.isFinite(dailyKwh) ||
    !Number.isFinite(days) ||
    dailyKwh < 0 ||
    days < 0
  ) {
    return NaN;
  }
  return dailyKwh * days;
}

export function calculateAnnualEnergy(dailyKwh: number): number {
  if (!Number.isFinite(dailyKwh) || dailyKwh < 0) return NaN;
  return dailyKwh * DAYS_PER_YEAR;
}

export function calculateElectricityCost(
  energyKwh: number,
  rate: number
): number {
  if (
    !Number.isFinite(energyKwh) ||
    !Number.isFinite(rate) ||
    energyKwh < 0 ||
    rate < 0
  ) {
    return NaN;
  }
  return energyKwh * rate;
}

export function calculatePowerSavings(
  oldPower: number,
  newPower: number
): number {
  if (!Number.isFinite(oldPower) || !Number.isFinite(newPower)) return NaN;
  return oldPower - newPower;
}

export function calculateEnergySavingsPercent(
  oldPower: number,
  newPower: number
): number {
  if (
    !Number.isFinite(oldPower) ||
    !Number.isFinite(newPower) ||
    oldPower <= 0
  ) {
    return NaN;
  }
  return ((oldPower - newPower) / oldPower) * 100;
}

export function compareBulbEfficiencies(): {
  label: string;
  value: number;
}[] {
  return COMPARISON_BULB_ORDER.map((key) => ({
    label: BULB_TYPE_LABELS[key],
    value: BULB_EFFICACY_PRESETS[key],
  }));
}

export function compareBulbPowerRequirements(
  targetLumens: number,
  customEfficacies?: Partial<Record<Exclude<BulbType, 'custom'>, number>>
): BulbPowerRow[] {
  if (!Number.isFinite(targetLumens) || targetLumens < 0) return [];
  return COMPARISON_BULB_ORDER.map((bulbType) => {
    const efficacy =
      customEfficacies?.[bulbType] ?? BULB_EFFICACY_PRESETS[bulbType];
    const watts = calculateWattsFromLumens(targetLumens, efficacy);
    return {
      bulbType,
      label: BULB_TYPE_LABELS[bulbType],
      efficacy,
      watts: roundN(watts, 4),
    };
  });
}

export function calculateLumensWatts(
  input: {
    mode: LumensWattsInput['mode'];
    efficacy: number;
    lumens: number;
    watts: number;
    fluxUnit: FluxUnit;
    showEnergy: boolean;
    bulbCount: number;
    dailyUsageHours: number;
    days: number;
    electricityRate: number;
    currency: LumensWattsInput['currency'];
    showSavings: boolean;
    savingsOldEfficacy: number;
    savingsNewEfficacy: number;
    savingsBrightness: number;
    savingsBulbCount: number;
    savingsHours: number;
    savingsRate: number;
    showComparison: boolean;
    comparisonBrightness: number;
    bulbType: BulbType;
  }
): LumensWattsResult {
  const warnings: string[] = [];
  const formulaSteps: string[] = [];

  let lumens = input.lumens;
  let watts = input.watts;
  let efficacy = input.efficacy;

  if (input.mode === 'lumens-to-watts') {
    lumens = normalizeFluxToLumens(input.lumens, input.fluxUnit);
    watts = calculateWattsFromLumens(lumens, efficacy);
    formulaSteps.push(
      `P = Φ / η = ${roundN(lumens, 4)} lm / ${roundN(efficacy, 4)} lm/W = ${roundN(watts, 4)} W`
    );
  } else if (input.mode === 'watts-to-lumens') {
    lumens = calculateLumensFromWatts(watts, efficacy);
    formulaSteps.push(
      `Φ = P × η = ${roundN(watts, 4)} W × ${roundN(efficacy, 4)} lm/W = ${roundN(lumens, 4)} lm`
    );
  } else {
    lumens = normalizeFluxToLumens(input.lumens, input.fluxUnit);
    efficacy = calculateLuminousEfficacy(lumens, watts);
    formulaSteps.push(
      `η = Φ / P = ${roundN(lumens, 4)} lm / ${roundN(watts, 4)} W = ${roundN(efficacy, 4)} lm/W`
    );
  }

  const powerForEnergy =
    input.mode === 'calculate-efficacy' ? watts : watts;

  let totalPowerWatts = 0;
  let dailyEnergyKwh = 0;
  let monthlyEnergyKwh = 0;
  let annualEnergyKwh = 0;
  let dailyCost = 0;
  let monthlyCost = 0;
  let annualCost = 0;

  if (input.showEnergy && Number.isFinite(powerForEnergy)) {
    totalPowerWatts = calculateTotalBulbPower(
      powerForEnergy,
      input.bulbCount
    );
    dailyEnergyKwh = calculateDailyEnergy(
      totalPowerWatts,
      input.dailyUsageHours
    );
    monthlyEnergyKwh = calculateMonthlyEnergy(dailyEnergyKwh, input.days);
    annualEnergyKwh = calculateAnnualEnergy(dailyEnergyKwh);
    dailyCost = calculateElectricityCost(
      dailyEnergyKwh,
      input.electricityRate
    );
    monthlyCost = calculateElectricityCost(
      monthlyEnergyKwh,
      input.electricityRate
    );
    annualCost = calculateElectricityCost(
      annualEnergyKwh,
      input.electricityRate
    );
    formulaSteps.push(
      `Total power = ${roundN(powerForEnergy, 4)} W × ${input.bulbCount} = ${roundN(totalPowerWatts, 4)} W`
    );
    formulaSteps.push(
      `Daily energy = ${roundN(totalPowerWatts, 4)} W × ${input.dailyUsageHours} h / 1000 = ${roundN(dailyEnergyKwh, 6)} kWh`
    );
  }

  const comparisonBrightness = input.showComparison
    ? input.comparisonBrightness
    : Number.isFinite(lumens) && lumens > 0
      ? lumens
      : 1000;

  const comparison = input.showComparison
    ? compareBulbPowerRequirements(comparisonBrightness)
    : compareBulbPowerRequirements(
        Number.isFinite(lumens) && lumens > 0 ? lumens : 1000
      );

  let savings: LumensWattsResult['breakdown']['savings'] = null;
  if (input.showSavings) {
    const oldWatts = calculateWattsFromLumens(
      input.savingsBrightness,
      input.savingsOldEfficacy
    );
    const newWatts = calculateWattsFromLumens(
      input.savingsBrightness,
      input.savingsNewEfficacy
    );
    const powerSaved = calculatePowerSavings(oldWatts, newWatts);
    const savingsPercent = calculateEnergySavingsPercent(oldWatts, newWatts);
    const oldTotal = calculateTotalBulbPower(oldWatts, input.savingsBulbCount);
    const newTotal = calculateTotalBulbPower(newWatts, input.savingsBulbCount);
    const oldDaily = calculateDailyEnergy(oldTotal, input.savingsHours);
    const newDaily = calculateDailyEnergy(newTotal, input.savingsHours);
    const dailyEnergySavedKwh = oldDaily - newDaily;
    const monthlyEnergySavedKwh = dailyEnergySavedKwh * DAYS_PER_AVG_MONTH;
    const annualEnergySavedKwh = dailyEnergySavedKwh * DAYS_PER_YEAR;
    savings = {
      oldWatts: roundN(oldWatts, 4),
      newWatts: roundN(newWatts, 4),
      powerSaved: roundN(powerSaved, 4),
      savingsPercent: roundN(savingsPercent, 4),
      dailyEnergySavedKwh: roundN(dailyEnergySavedKwh, 6),
      monthlyEnergySavedKwh: roundN(monthlyEnergySavedKwh, 6),
      annualEnergySavedKwh: roundN(annualEnergySavedKwh, 6),
      dailyCostSaved: roundMoney(
        calculateElectricityCost(dailyEnergySavedKwh, input.savingsRate)
      ),
      monthlyCostSaved: roundMoney(
        calculateElectricityCost(monthlyEnergySavedKwh, input.savingsRate)
      ),
      annualCostSaved: roundMoney(
        calculateElectricityCost(annualEnergySavedKwh, input.savingsRate)
      ),
    };
    formulaSteps.push(
      `At ${roundN(input.savingsBrightness, 2)} lm: old ${roundN(oldWatts, 2)} W vs new ${roundN(newWatts, 2)} W → save ${roundN(powerSaved, 2)} W (${roundN(savingsPercent, 1)}%)`
    );
  }

  warnings.push(
    'Efficacy values are planning estimates. Check manufacturer photometric data for product-specific performance.'
  );

  const chartEfficacy = compareBulbEfficiencies();
  const chartPower = comparison.map((row) => ({
    label: row.label,
    value: row.watts,
  }));

  const hours = input.showEnergy ? input.dailyUsageHours : 6;
  const rate = input.showEnergy
    ? input.electricityRate
    : input.showSavings
      ? input.savingsRate
      : 30;
  const chartEnergy = comparison.map((row) => ({
    label: row.label,
    value: roundN(calculateDailyEnergy(row.watts, hours), 6),
  }));
  const chartAnnualCost = comparison.map((row) => {
    const daily = calculateDailyEnergy(row.watts, hours);
    return {
      label: row.label,
      value: roundMoney(
        calculateElectricityCost(calculateAnnualEnergy(daily), rate)
      ),
    };
  });

  const primary =
    input.mode === 'lumens-to-watts'
      ? `${roundN(watts, 2)} W`
      : input.mode === 'watts-to-lumens'
        ? `${roundN(lumens, 2)} lm`
        : `${roundN(efficacy, 2)} lm/W`;

  const explanation =
    input.mode === 'lumens-to-watts'
      ? `${roundN(lumens, 1)} lm at ${roundN(efficacy, 1)} lm/W requires about ${primary}.`
      : input.mode === 'watts-to-lumens'
        ? `${roundN(watts, 1)} W at ${roundN(efficacy, 1)} lm/W produces about ${primary}.`
        : `${roundN(lumens, 1)} lm from ${roundN(watts, 1)} W equals about ${primary}.`;

  void input.bulbType;

  return {
    mode: input.mode,
    currency: input.currency,
    breakdown: {
      lumens: roundN(lumens, 6),
      watts: roundN(watts, 6),
      efficacy: roundN(efficacy, 6),
      totalPowerWatts: roundN(totalPowerWatts, 6),
      totalPowerKw: roundN(totalPowerWatts / 1000, 6),
      dailyEnergyKwh: roundN(dailyEnergyKwh, 6),
      monthlyEnergyKwh: roundN(monthlyEnergyKwh, 6),
      annualEnergyKwh: roundN(annualEnergyKwh, 6),
      dailyCost: roundMoney(dailyCost),
      monthlyCost: roundMoney(monthlyCost),
      annualCost: roundMoney(annualCost),
      comparisonTargetLumens: roundN(comparisonBrightness, 4),
      comparison,
      savings,
      chartEfficacy,
      chartPower,
      chartEnergy,
      chartAnnualCost,
    },
    explanation,
    formulaSteps,
    warnings,
  };
}

export function formatResultSummary(
  result: LumensWattsResult,
  pageUrl: string
): string {
  const b = result.breakdown;
  const money = (v: number) => formatCurrencyValue(v, result.currency);
  const lines = [
    'Lumens to Watts Calculator | Omega Calculators',
    '',
    result.explanation,
    `Lumens: ${b.lumens} lm`,
    `Watts: ${b.watts} W`,
    `Efficacy: ${b.efficacy} lm/W`,
  ];
  if (result.breakdown.totalPowerWatts > 0) {
    lines.push(
      `Total load: ${b.totalPowerWatts} W`,
      `Daily: ${b.dailyEnergyKwh} kWh · ${money(b.dailyCost)}`
    );
  }
  if (b.savings) {
    lines.push(
      `Power saved: ${b.savings.powerSaved} W (${b.savings.savingsPercent}%)`,
      `Annual cost saved: ${money(b.savings.annualCostSaved)}`
    );
  }
  lines.push('', pageUrl);
  return lines.join('\n');
}
