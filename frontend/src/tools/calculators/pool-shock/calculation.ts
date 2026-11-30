/**
 * Pure pool-shock chlorine dosage engine — no React / Mongo / HTTP.
 * Theoretical dilute-water estimates only.
 */

import { formatCurrencyValue } from '@/tools/shared/currency';
import {
  calculatePoolVolumeLiters,
  convertLitersToVolumeUnit,
  convertVolumeToLiters,
  roundN,
} from '../pool-salt/calculation';
import type { PoolShockResult, ShockType } from './types';
import {
  LB_PER_KG,
  L_PER_US_GAL,
  ML_PER_L,
  OZ_PER_G,
  US_FLOZ_PER_L,
} from './types';

export {
  calculatePoolVolumeLiters,
  convertLitersToVolumeUnit,
  convertVolumeToLiters,
  roundN,
};

export function roundMoney(n: number): number {
  return roundN(n, 2);
}

export function calculateCombinedChlorine(
  totalChlorinePpm: number,
  freeChlorinePpm: number
): number {
  if (
    !Number.isFinite(totalChlorinePpm) ||
    !Number.isFinite(freeChlorinePpm)
  ) {
    return NaN;
  }
  return Math.max(0, totalChlorinePpm - freeChlorinePpm);
}

export function calculateBreakpointDemandPpm(
  combinedChlorinePpm: number,
  factor: number
): number {
  if (
    !Number.isFinite(combinedChlorinePpm) ||
    !Number.isFinite(factor) ||
    combinedChlorinePpm < 0 ||
    factor <= 0
  ) {
    return NaN;
  }
  return combinedChlorinePpm * factor;
}

/** Available chlorine mass (g) for dilute water. */
export function calculateAvailableChlorineMassG(
  volumeLiters: number,
  chlorineIncreasePpm: number
): number {
  if (
    !Number.isFinite(volumeLiters) ||
    !Number.isFinite(chlorineIncreasePpm) ||
    volumeLiters <= 0 ||
    chlorineIncreasePpm < 0
  ) {
    return NaN;
  }
  return (volumeLiters * chlorineIncreasePpm) / 1000;
}

export function calculateGranularProductMassG(
  chlorineMassG: number,
  availableChlorinePercent: number
): number {
  if (
    !Number.isFinite(chlorineMassG) ||
    !Number.isFinite(availableChlorinePercent) ||
    chlorineMassG < 0 ||
    availableChlorinePercent <= 0 ||
    availableChlorinePercent > 100
  ) {
    return NaN;
  }
  return chlorineMassG / (availableChlorinePercent / 100);
}

export function calculateLiquidProductVolumeL(
  chlorineMassG: number,
  availableChlorineGL: number
): number {
  if (
    !Number.isFinite(chlorineMassG) ||
    !Number.isFinite(availableChlorineGL) ||
    chlorineMassG < 0 ||
    availableChlorineGL <= 0
  ) {
    return NaN;
  }
  return chlorineMassG / availableChlorineGL;
}

/** Convert % by mass + density (g/L solution) → available Cl g/L. */
export function availableChlorineGLFromPercentDensity(
  percentByMass: number,
  densityGL: number
): number {
  if (
    !Number.isFinite(percentByMass) ||
    !Number.isFinite(densityGL) ||
    percentByMass <= 0 ||
    percentByMass > 100 ||
    densityGL <= 0
  ) {
    return NaN;
  }
  return densityGL * (percentByMass / 100);
}

export function gToOz(g: number): number {
  return g * OZ_PER_G;
}

export function kgToLb(kg: number): number {
  return kg * LB_PER_KG;
}

export function calculatePoolShock(input: {
  mode: PoolShockResult['mode'];
  shockType: ShockType;
  volumeLiters: number;
  tacPpm: number;
  facPpm: number;
  chlorineIncreasePpm: number;
  granularPercent: number;
  liquidAvailableGL: number;
  currency: PoolShockResult['currency'];
  packageSize: number;
  packageUnit: 'kg' | 'g' | 'L' | 'mL';
  pricePerPackage: number | null;
  helperVolumeLiters: number | null;
}): PoolShockResult {
  const warnings = [
    'Results are theoretical dilute-water estimates—not product-label dosing instructions.',
    'Never mix chlorine products, acids, or ammonia-containing chemicals.',
    'Retest water and follow the manufacturer label and local guidance before swimming.',
    'Breakpoint demand is not a fixed multiple of combined chlorine in every pool.',
  ];
  const formulaSteps: string[] = [];

  const cacPpm = calculateCombinedChlorine(input.tacPpm, input.facPpm);
  const chlorineIncreasePpm = Math.max(0, input.chlorineIncreasePpm);
  const availableChlorineG = calculateAvailableChlorineMassG(
    input.volumeLiters,
    chlorineIncreasePpm
  );

  formulaSteps.push(
    `CC = max(0, TC − FC) = max(0, ${input.tacPpm} − ${input.facPpm}) = ${roundN(cacPpm, 4)} ppm`
  );
  formulaSteps.push(
    `Available Cl (g) = V(L) × Δppm / 1000 = ${roundN(input.volumeLiters, 4)} × ${roundN(chlorineIncreasePpm, 4)} / 1000 = ${roundN(availableChlorineG, 6)} g`
  );

  let productMassG: number | null = null;
  let productVolumeL: number | null = null;

  if (input.shockType === 'cal-hypo') {
    productMassG = calculateGranularProductMassG(
      availableChlorineG,
      input.granularPercent
    );
    formulaSteps.push(
      `Product mass = Cl mass / fraction = ${roundN(availableChlorineG, 6)} / ${input.granularPercent / 100} = ${roundN(productMassG, 6)} g`
    );
  } else {
    productVolumeL = calculateLiquidProductVolumeL(
      availableChlorineG,
      input.liquidAvailableGL
    );
    formulaSteps.push(
      `Product volume = Cl mass / (g/L) = ${roundN(availableChlorineG, 6)} / ${input.liquidAvailableGL} = ${roundN(productVolumeL, 6)} L`
    );
  }

  const availableChlorineKg = availableChlorineG / 1000;
  const availableChlorineOz = gToOz(availableChlorineG);
  const availableChlorineLb = kgToLb(availableChlorineKg);

  const productMassKg = productMassG != null ? productMassG / 1000 : null;
  const productMassOz = productMassG != null ? gToOz(productMassG) : null;
  const productMassLb =
    productMassKg != null ? kgToLb(productMassKg) : null;
  const productVolumeMl =
    productVolumeL != null ? productVolumeL * ML_PER_L : null;
  const productVolumeFlOz =
    productVolumeL != null ? productVolumeL * US_FLOZ_PER_L : null;
  const productVolumeGal =
    productVolumeL != null ? productVolumeL / L_PER_US_GAL : null;

  let packagesExact: number | null = null;
  let packagesToBuy: number | null = null;
  let purchaseCost: number | null = null;

  if (input.pricePerPackage != null && input.packageSize > 0) {
    let neededInPackageUnit: number | null = null;
    if (input.shockType === 'cal-hypo' && productMassG != null) {
      neededInPackageUnit =
        input.packageUnit === 'kg'
          ? productMassG / 1000
          : input.packageUnit === 'g'
            ? productMassG
            : null;
    } else if (input.shockType === 'liquid-chlorine' && productVolumeL != null) {
      neededInPackageUnit =
        input.packageUnit === 'L'
          ? productVolumeL
          : input.packageUnit === 'mL'
            ? productVolumeL * 1000
            : null;
    }
    if (neededInPackageUnit != null) {
      packagesExact = neededInPackageUnit / input.packageSize;
      packagesToBuy =
        packagesExact <= 0 ? 0 : Math.ceil(packagesExact - 1e-12);
      purchaseCost = roundMoney(packagesToBuy * input.pricePerPackage);
    }
  }

  const chartChlorine = [
    { label: 'Free (FC)', value: roundN(input.facPpm, 4) },
    { label: 'Combined (CC)', value: roundN(cacPpm, 4) },
    { label: 'Total (TC)', value: roundN(input.tacPpm, 4) },
  ];

  const productChartValue =
    input.shockType === 'cal-hypo'
      ? roundN(productMassG ?? 0, 4)
      : roundN(productVolumeMl ?? 0, 4);

  const explanation =
    input.shockType === 'cal-hypo'
      ? `For a ${roundN(chlorineIncreasePpm, 2)} ppm available-chlorine increase in ${roundN(input.volumeLiters, 0)} L, about ${roundN(productMassG ?? 0, 2)} g of ${input.granularPercent}% cal-hypo is a theoretical estimate.`
      : `For a ${roundN(chlorineIncreasePpm, 2)} ppm available-chlorine increase in ${roundN(input.volumeLiters, 0)} L, about ${roundN(productVolumeL ?? 0, 3)} L of liquid chlorine (${input.liquidAvailableGL} g/L available Cl) is a theoretical estimate.`;

  if (input.mode === 'breakpoint') {
    warnings.unshift(
      `Breakpoint mode uses an illustrative factor on combined chlorine—it is not a guaranteed treatment dose.`
    );
  }

  return {
    mode: input.mode,
    shockType: input.shockType,
    currency: input.currency,
    breakdown: {
      volumeLiters: roundN(input.volumeLiters, 6),
      tacPpm: roundN(input.tacPpm, 6),
      facPpm: roundN(input.facPpm, 6),
      cacPpm: roundN(cacPpm, 6),
      chlorineIncreasePpm: roundN(chlorineIncreasePpm, 6),
      availableChlorineG: roundN(availableChlorineG, 6),
      availableChlorineKg: roundN(availableChlorineKg, 6),
      availableChlorineOz: roundN(availableChlorineOz, 6),
      availableChlorineLb: roundN(availableChlorineLb, 6),
      productMassG: productMassG != null ? roundN(productMassG, 6) : null,
      productMassKg: productMassKg != null ? roundN(productMassKg, 6) : null,
      productMassOz: productMassOz != null ? roundN(productMassOz, 6) : null,
      productMassLb: productMassLb != null ? roundN(productMassLb, 6) : null,
      productVolumeL:
        productVolumeL != null ? roundN(productVolumeL, 6) : null,
      productVolumeMl:
        productVolumeMl != null ? roundN(productVolumeMl, 4) : null,
      productVolumeFlOz:
        productVolumeFlOz != null ? roundN(productVolumeFlOz, 4) : null,
      productVolumeGal:
        productVolumeGal != null ? roundN(productVolumeGal, 6) : null,
      packagesExact: packagesExact != null ? roundN(packagesExact, 6) : null,
      packagesToBuy,
      purchaseCost,
      helperVolumeLiters: input.helperVolumeLiters,
      chartChlorine,
      chartIncrease: [
        {
          label: 'Δ Cl (ppm)',
          value: roundN(chlorineIncreasePpm, 4),
        },
      ],
      chartProduct: [
        {
          label:
            input.shockType === 'cal-hypo' ? 'Product (g)' : 'Product (mL)',
          value: productChartValue,
        },
      ],
    },
    explanation,
    formulaSteps,
    warnings,
  };
}

export function formatResultSummary(
  result: PoolShockResult,
  pageUrl: string
): string {
  const b = result.breakdown;
  const money = (v: number) => formatCurrencyValue(v, result.currency);
  const lines = [
    'Pool Shock Calculator | Omega Calculators',
    '',
    result.explanation,
    `Volume: ${b.volumeLiters} L`,
    `TC ${b.tacPpm} · FC ${b.facPpm} · CC ${b.cacPpm} ppm`,
    `Estimated Cl increase: ${b.chlorineIncreasePpm} ppm`,
    `Available Cl required: ${b.availableChlorineG} g`,
  ];
  if (b.productMassG != null) {
    lines.push(`Cal-hypo product ≈ ${b.productMassG} g (${b.productMassLb} lb)`);
  }
  if (b.productVolumeL != null) {
    lines.push(
      `Liquid product ≈ ${b.productVolumeL} L (${b.productVolumeFlOz} fl oz)`
    );
  }
  if (b.purchaseCost != null) {
    lines.push(`Whole packages ≈ ${b.packagesToBuy} · ${money(b.purchaseCost)}`);
  }
  lines.push(
    '',
    'Estimate only — follow product label and retest before swimming.',
    '',
    pageUrl
  );
  return lines.join('\n');
}
