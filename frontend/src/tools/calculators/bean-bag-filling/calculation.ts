/**
 * Bean bag filling — pure SI math.
 * V_rect = LWH; M = V × F × ρ; N_purchase = ⌈M / Wb⌉
 */

import { formatCurrencyValue, type SupportedCurrency } from '@/tools/shared/currency';
import type {
  BeanBagFillingResult,
  BeanBagShape,
  CalcMode,
  DensityUnit,
  FillingMaterial,
  LengthUnit,
  MassUnit,
} from './types';

export const KG_PER_LB = 0.45359237;
export const M3_PER_FT3 = 0.028316846592;
export const L_PER_US_GAL = 3.785411784;

export function convertLengthToMeters(value: number, unit: LengthUnit): number {
  if (unit === 'm') return value;
  if (unit === 'cm') return value / 100;
  if (unit === 'mm') return value / 1000;
  if (unit === 'in') return value * 0.0254;
  return value * 0.3048;
}

export function convertMetersToLength(m: number, unit: LengthUnit): number {
  if (unit === 'm') return m;
  if (unit === 'cm') return m * 100;
  if (unit === 'mm') return m * 1000;
  if (unit === 'in') return m / 0.0254;
  return m / 0.3048;
}

export function convertLength(
  value: number,
  from: LengthUnit,
  to: LengthUnit,
): number {
  return convertMetersToLength(convertLengthToMeters(value, from), to);
}

export function convertVolumeToM3(
  value: number,
  unit: 'cm3' | 'm3' | 'L' | 'ft3' | 'gal',
): number {
  if (unit === 'm3') return value;
  if (unit === 'cm3') return value / 1e6;
  if (unit === 'L') return value / 1000;
  if (unit === 'ft3') return value * M3_PER_FT3;
  return value * (L_PER_US_GAL / 1000);
}

export function convertM3ToVolume(
  m3: number,
  unit: 'cm3' | 'm3' | 'L' | 'ft3' | 'gal',
): number {
  if (unit === 'm3') return m3;
  if (unit === 'cm3') return m3 * 1e6;
  if (unit === 'L') return m3 * 1000;
  if (unit === 'ft3') return m3 / M3_PER_FT3;
  return (m3 * 1000) / L_PER_US_GAL;
}

export function convertMassToKg(value: number, unit: MassUnit): number {
  if (unit === 'kg') return value;
  if (unit === 'g') return value / 1000;
  if (unit === 'lb') return value * KG_PER_LB;
  return value * (KG_PER_LB / 16); // oz
}

export function convertKgToMass(kg: number, unit: MassUnit): number {
  if (unit === 'kg') return kg;
  if (unit === 'g') return kg * 1000;
  if (unit === 'lb') return kg / KG_PER_LB;
  return (kg / KG_PER_LB) * 16;
}

export function convertDensityToKgM3(
  value: number,
  unit: DensityUnit,
): number {
  if (unit === 'kg/m3') return value;
  if (unit === 'g/L') return value; // 1 g/L = 1 kg/m³
  return value * (KG_PER_LB / M3_PER_FT3);
}

export function convertKgM3ToDensity(
  kgM3: number,
  unit: DensityUnit,
): number {
  if (unit === 'kg/m3') return kgM3;
  if (unit === 'g/L') return kgM3;
  return kgM3 * (M3_PER_FT3 / KG_PER_LB);
}

export function calculateRectangularVolume(
  lengthM: number,
  widthM: number,
  heightM: number,
): number {
  return lengthM * widthM * heightM;
}

export function calculateCylindricalVolume(
  radiusM: number,
  heightM: number,
): number {
  return Math.PI * radiusM * radiusM * heightM;
}

export function calculateSphericalVolume(radiusM: number): number {
  return (4 / 3) * Math.PI * radiusM * radiusM * radiusM;
}

export function calculateBeanBagVolume(args: {
  shape: BeanBagShape;
  lengthM?: number;
  widthM?: number;
  heightM?: number;
  diameterM?: number;
  customVolumeM3?: number;
}): number {
  if (args.shape === 'custom') return args.customVolumeM3 ?? NaN;
  if (args.shape === 'cylindrical') {
    const r = (args.diameterM ?? NaN) / 2;
    return calculateCylindricalVolume(r, args.heightM ?? NaN);
  }
  if (args.shape === 'spherical') {
    const r = (args.diameterM ?? NaN) / 2;
    return calculateSphericalVolume(r);
  }
  return calculateRectangularVolume(
    args.lengthM ?? NaN,
    args.widthM ?? NaN,
    args.heightM ?? NaN,
  );
}

export function calculateFillingWeight(
  volumeM3: number,
  fillFraction: number,
  densityKgPerM3: number,
): number {
  return volumeM3 * fillFraction * densityKgPerM3;
}

export function calculatePackageQuantity(
  massKg: number,
  packageWeightKg: number,
): number {
  return massKg / packageWeightKg;
}

export function calculatePurchaseQuantity(exact: number): number {
  return Math.ceil(exact - 1e-12);
}

export function calculateRefillVolume(
  volumeM3: number,
  targetFraction: number,
  currentFraction: number,
): number {
  return volumeM3 * Math.max(0, targetFraction - currentFraction);
}

export function calculateRefillMass(
  refillVolumeM3: number,
  densityKgPerM3: number,
): number {
  return refillVolumeM3 * densityKgPerM3;
}

export function calculateFillingCost(
  purchaseCount: number,
  packagePrice: number,
): number {
  return purchaseCount * packagePrice;
}

export function fmt(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return '—';
  return n.toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export function formatMoney(
  amount: number,
  currency: SupportedCurrency,
): string {
  return formatCurrencyValue(amount, currency);
}

export function formatMass(kg: number, unit: MassUnit, digits = 2): string {
  return `${fmt(convertKgToMass(kg, unit), digits)} ${unit}`;
}

export interface NumericBeanBagInput {
  mode: CalcMode;
  shape: BeanBagShape;
  fillingMaterial: FillingMaterial;
  lengthM: number | null;
  widthM: number | null;
  heightM: number | null;
  diameterM: number | null;
  customVolumeM3: number | null;
  densityKgPerM3: number;
  targetFillFraction: number;
  currentFillFraction: number | null;
  packageWeightKg: number;
  packagePrice: number | null;
  currency: SupportedCurrency;
  lengthUnit: LengthUnit;
  packageMassUnit: MassUnit;
}

export function calculateBeanBagFilling(
  input: NumericBeanBagInput,
): BeanBagFillingResult | null {
  const {
    mode,
    shape,
    fillingMaterial,
    lengthM,
    widthM,
    heightM,
    diameterM,
    customVolumeM3,
    densityKgPerM3,
    targetFillFraction,
    currentFillFraction,
    packageWeightKg,
    packagePrice,
    currency,
    lengthUnit,
    packageMassUnit,
  } = input;

  if (!(densityKgPerM3 > 0) || !(packageWeightKg > 0)) return null;
  if (targetFillFraction < 0 || targetFillFraction > 1) return null;

  const geometricVolumeM3 = calculateBeanBagVolume({
    shape,
    lengthM: lengthM ?? undefined,
    widthM: widthM ?? undefined,
    heightM: heightM ?? undefined,
    diameterM: diameterM ?? undefined,
    customVolumeM3: customVolumeM3 ?? undefined,
  });
  if (!Number.isFinite(geometricVolumeM3) || !(geometricVolumeM3 > 0)) {
    return null;
  }
  if (geometricVolumeM3 > 1e6) return null;

  const warnings: string[] = [
    'Results are estimates. Real bean bag capacity depends on shape, fabric, seams, compression, and bulk density.',
    'Bulk density of loose filling differs from solid material density; use your supplier’s value when available.',
  ];
  const formulaSteps: string[] = [];

  formulaSteps.push(
    `Geometric V ≈ ${fmt(geometricVolumeM3, 6)} m³ (${fmt(geometricVolumeM3 * 1000, 2)} L).`,
  );

  let requiredFillVolumeM3: number;
  let requiredFillMassKg: number;
  let refillVolumeM3: number | null = null;
  let refillMassKg: number | null = null;

  if (mode === 'refill') {
    if (currentFillFraction == null) return null;
    if (currentFillFraction < 0 || currentFillFraction > 1) return null;
    refillVolumeM3 = calculateRefillVolume(
      geometricVolumeM3,
      targetFillFraction,
      currentFillFraction,
    );
    refillMassKg = calculateRefillMass(refillVolumeM3, densityKgPerM3);
    requiredFillVolumeM3 = refillVolumeM3;
    requiredFillMassKg = refillMassKg;
    formulaSteps.push(
      `Refill ΔF = max(0, ${fmt(targetFillFraction, 2)} − ${fmt(currentFillFraction, 2)}); V_refill = ${fmt(refillVolumeM3 * 1000, 2)} L; M = ${fmt(refillMassKg, 3)} kg.`,
    );
    if (currentFillFraction >= targetFillFraction) {
      warnings.push(
        'Current fill already meets or exceeds the target — additional filling is zero.',
      );
    }
    warnings.push(
      'Current fill percentage is an estimate unless you measured remaining beads carefully.',
    );
  } else {
    requiredFillVolumeM3 = geometricVolumeM3 * targetFillFraction;
    requiredFillMassKg = calculateFillingWeight(
      geometricVolumeM3,
      targetFillFraction,
      densityKgPerM3,
    );
    formulaSteps.push(
      `M = V × F × ρ = ${fmt(geometricVolumeM3, 4)} × ${fmt(targetFillFraction, 2)} × ${fmt(densityKgPerM3, 2)} = ${fmt(requiredFillMassKg, 3)} kg.`,
    );
  }

  const exactPackageCount = calculatePackageQuantity(
    requiredFillMassKg,
    packageWeightKg,
  );
  const purchasePackageCount =
    requiredFillMassKg <= 0
      ? 0
      : calculatePurchaseQuantity(exactPackageCount);

  formulaSteps.push(
    `Exact packages = ${fmt(exactPackageCount, 3)}; purchase ⌈N⌉ = ${purchasePackageCount}.`,
  );

  let estimatedCost: number | null = null;
  if (packagePrice != null && packagePrice >= 0) {
    estimatedCost = calculateFillingCost(purchasePackageCount, packagePrice);
  }

  if (shape === 'rectangular' || shape === 'cylindrical' || shape === 'spherical') {
    warnings.push(
      'Flexible or tapered bags may have less usable volume than this geometric bounding approximation.',
    );
  }

  return {
    shape,
    fillingMaterial,
    mode,
    geometricVolumeM3,
    geometricVolumeLiters: geometricVolumeM3 * 1000,
    geometricVolumeCm3: geometricVolumeM3 * 1e6,
    targetFillPercent: targetFillFraction * 100,
    currentFillPercent:
      currentFillFraction == null ? null : currentFillFraction * 100,
    requiredFillVolumeM3,
    requiredFillMassKg,
    packageWeightKg,
    exactPackageCount,
    purchasePackageCount,
    refillVolumeM3,
    refillMassKg,
    estimatedCost,
    currency,
    densityKgPerM3,
    formulaSteps,
    warnings,
    lengthUnit,
    packageMassUnit,
  };
}
