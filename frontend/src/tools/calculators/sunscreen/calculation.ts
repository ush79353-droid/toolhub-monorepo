/**
 * Sunscreen — pure quantity engine (no React / I/O).
 * Mosteller BSA; mass/volume via editable density assumption.
 */

import {
  formatCurrencyValue,
  type SupportedCurrency,
} from '@/tools/shared/currency';

import {
  CM2_PER_M2,
  CM_PER_INCH,
  CM_PER_M,
  COVERAGE_FRACTIONS,
  DISCLAIMER,
  G_PER_OZ,
  LB_PER_KG,
  ML_PER_US_FL_OZ,
  MODEL_NOTE,
  type AgeGroup,
  type BodyCoverage,
  type HeightUnit,
  type PackageUnit,
  type SunscreenResult,
  type WeightUnit,
} from './types';

export function toKg(amount: number, unit: WeightUnit): number {
  return unit === 'kg' ? amount : amount / LB_PER_KG;
}

export function toCm(amount: number, unit: HeightUnit): number {
  switch (unit) {
    case 'cm':
      return amount;
    case 'm':
      return amount * CM_PER_M;
    case 'in':
      return amount * CM_PER_INCH;
    case 'ft':
      return amount * 12 * CM_PER_INCH;
  }
}

/** Mosteller BSA (m²). Labeled estimate for both adult and child. */
export function calculateBodySurfaceArea(
  heightCm: number,
  weightKg: number,
  _ageGroup: AgeGroup
): number {
  if (!(heightCm > 0) || !(weightKg > 0)) {
    throw new Error('Invalid BSA inputs');
  }
  return Math.sqrt((heightCm * weightKg) / 3600);
}

export function coverageFraction(
  coverage: BodyCoverage,
  customPercent: number
): number {
  if (coverage === 'custom') {
    return Math.min(1, Math.max(0, customPercent / 100));
  }
  return COVERAGE_FRACTIONS[coverage];
}

export function calculateExposedBodyArea(
  bsaM2: number,
  fraction: number
): number {
  return bsaM2 * fraction;
}

/** Mass in grams from exposed area (m²) and density mg/cm². */
export function calculateSunscreenPerApplication(
  exposedM2: number,
  densityMgCm2: number
): number {
  const exposedCm2 = exposedM2 * CM2_PER_M2;
  const mg = exposedCm2 * densityMgCm2;
  return mg / 1000;
}

export function convertSunscreenMassToVolume(
  grams: number,
  densityGPerMl: number
): number {
  if (!(densityGPerMl > 0)) throw new Error('Invalid sunscreen density');
  return grams / densityGPerMl;
}

export function convertVolumeToMass(
  ml: number,
  densityGPerMl: number
): number {
  return ml * densityGPerMl;
}

/**
 * Initial at t=0, then every interval while t < outdoorHours.
 * Does not count an application exactly at outdoor end.
 */
export function calculateApplicationCount(
  outdoorHours: number,
  intervalHours: number
): number {
  if (!(outdoorHours > 0)) return 0;
  if (!(intervalHours > 0)) return 1;
  let count = 1;
  let t = intervalHours;
  while (t < outdoorHours - 1e-12) {
    count += 1;
    t += intervalHours;
  }
  return count;
}

export function calculateDailySunscreen(
  perAppGrams: number,
  applications: number
): number {
  return perAppGrams * applications;
}

export function calculateVacationSunscreen(
  dailyGrams: number,
  days: number,
  people: number
): number {
  return dailyGrams * days * people;
}

export function packageSizeToMl(
  size: number,
  unit: PackageUnit,
  densityGPerMl: number
): number {
  switch (unit) {
    case 'ml':
      return size;
    case 'us-fl-oz':
      return size * ML_PER_US_FL_OZ;
    case 'g':
      return convertSunscreenMassToVolume(size, densityGPerMl);
  }
}

export function calculateRequiredPackages(
  requiredMl: number,
  packageMl: number
): number {
  if (!(packageMl > 0)) throw new Error('Invalid package size');
  if (!(requiredMl > 0)) return 0;
  return Math.ceil(requiredMl / packageMl - 1e-12);
}

export function calculateRemainingSunscreen(
  packages: number,
  packageMl: number,
  requiredMl: number
): number {
  return Math.max(0, packages * packageMl - requiredMl);
}

export function outdoorToHours(
  amount: number,
  unit: 'hours' | 'minutes'
): number {
  return unit === 'hours' ? amount : amount / 60;
}

export interface SunscreenCalcParams {
  ageGroup: AgeGroup;
  heightCm: number;
  weightKg: number;
  coverage: BodyCoverage;
  customExposedPercent: number;
  densityMgCm2: number;
  densityGPerMl: number;
  outdoorHours: number;
  reapplicationIntervalHours: number;
  manualApplications: boolean;
  applicationsPerDay: number;
  vacationDays: number;
  people: number;
  packageSize: number;
  packageUnit: PackageUnit;
  includeCost: boolean;
  packagePrice: number;
  currency: SupportedCurrency;
}

export function calculateSunscreen(
  params: SunscreenCalcParams
): SunscreenResult {
  const bsa = calculateBodySurfaceArea(
    params.heightCm,
    params.weightKg,
    params.ageGroup
  );
  const fraction = coverageFraction(
    params.coverage,
    params.customExposedPercent
  );
  const exposed = calculateExposedBodyArea(bsa, fraction);
  const perAppG = calculateSunscreenPerApplication(
    exposed,
    params.densityMgCm2
  );
  const perAppMl = convertSunscreenMassToVolume(
    perAppG,
    params.densityGPerMl
  );

  const applications = params.manualApplications
    ? params.applicationsPerDay
    : calculateApplicationCount(
        params.outdoorHours,
        params.reapplicationIntervalHours
      );

  const dailyG = calculateDailySunscreen(perAppG, applications);
  const dailyMl = convertSunscreenMassToVolume(dailyG, params.densityGPerMl);
  const totalG = calculateVacationSunscreen(
    dailyG,
    params.vacationDays,
    params.people
  );
  const totalMl = convertSunscreenMassToVolume(totalG, params.densityGPerMl);

  const packageMl = packageSizeToMl(
    params.packageSize,
    params.packageUnit,
    params.densityGPerMl
  );
  const packagesNeeded = calculateRequiredPackages(totalMl, packageMl);
  const remainingMl = calculateRemainingSunscreen(
    packagesNeeded,
    packageMl,
    totalMl
  );
  const remainingGrams = convertVolumeToMass(
    remainingMl,
    params.densityGPerMl
  );

  let costPerApplication: number | null = null;
  let costPerDay: number | null = null;
  let totalPackageCost: number | null = null;
  let consumptionValue: number | null = null;

  if (params.includeCost && params.packagePrice >= 0 && packageMl > 0) {
    totalPackageCost = packagesNeeded * params.packagePrice;
    const pricePerMl = params.packagePrice / packageMl;
    costPerApplication = perAppMl * pricePerMl;
    costPerDay = dailyMl * pricePerMl;
    consumptionValue = totalMl * pricePerMl;
  }

  const recommendations: string[] = [];
  if (params.ageGroup === 'child') {
    recommendations.push(
      'Child BSA uses the same Mosteller estimate—verify with a clinician for infants; under 6 months prioritize shade/clothing.'
    );
  }
  if (fraction < 1) {
    recommendations.push(
      `Coverage fraction ${(fraction * 100).toFixed(0)}% is an illustrative regional estimate—not a precise anatomical map.`
    );
  }
  if (Math.abs(params.densityGPerMl - 1) < 1e-9) {
    recommendations.push(
      'Volume uses 1 g/mL density assumption—adjust if your product label implies otherwise.'
    );
  }
  if (!params.manualApplications) {
    recommendations.push(
      'Application count follows the outdoor interval schedule; swimming, sweating, or towel drying may require earlier reapplication.'
    );
  }
  if (recommendations.length === 0) {
    recommendations.push(
      'SPF rating does not reduce how much skin you must cover or how often you reapply.'
    );
  }

  return {
    ageGroup: params.ageGroup,
    bodySurfaceAreaM2: bsa,
    exposedFraction: fraction,
    exposedAreaM2: exposed,
    sunscreenPerApplicationGrams: perAppG,
    sunscreenPerApplicationMl: perAppMl,
    applicationsPerDay: applications,
    sunscreenPerDayGrams: dailyG,
    sunscreenPerDayMl: dailyMl,
    totalSunscreenGrams: totalG,
    totalSunscreenMl: totalMl,
    packagesNeeded,
    remainingMl,
    remainingGrams,
    costPerApplication,
    costPerDay,
    totalPackageCost,
    consumptionValue,
    recommendations: recommendations.slice(0, 5),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
    currency: params.currency,
  };
}

export function formatMoney(
  amount: number,
  currency: SupportedCurrency
): string {
  return formatCurrencyValue(amount, currency);
}

export function formatGrams(g: number): string {
  if (Math.abs(g) >= 100) return `${g.toFixed(1)} g`;
  if (Math.abs(g) >= 10) return `${g.toFixed(2)} g`;
  return `${g.toFixed(3)} g`;
}

export function formatMl(ml: number): string {
  if (Math.abs(ml) >= 100) return `${ml.toFixed(1)} mL`;
  if (Math.abs(ml) >= 10) return `${ml.toFixed(2)} mL`;
  return `${ml.toFixed(3)} mL`;
}

export function formatResultSummary(
  result: SunscreenResult,
  pageUrl: string
): string {
  const lines = [
    'Sunscreen Calculator — Omega Calculators',
    `Estimated Body Surface Area: ${result.bodySurfaceAreaM2.toFixed(2)} m²`,
    `Sunscreen Per Application: ${formatGrams(result.sunscreenPerApplicationGrams)} (≈ ${formatMl(result.sunscreenPerApplicationMl)})`,
    `Applications Per Day: ${result.applicationsPerDay}`,
    `Daily Sunscreen Requirement: ${formatGrams(result.sunscreenPerDayGrams)}`,
    `Total for period: ${formatGrams(result.totalSunscreenGrams)} · packages: ${result.packagesNeeded}`,
  ];
  if (result.totalPackageCost != null) {
    lines.push(
      `Package purchase cost: ${formatMoney(result.totalPackageCost, result.currency)}`
    );
  }
  lines.push(result.modelNote, result.disclaimer, pageUrl);
  return lines.join('\n');
}

export { G_PER_OZ, ML_PER_US_FL_OZ };
