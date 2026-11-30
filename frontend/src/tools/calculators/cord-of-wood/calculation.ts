/**
 * Cord of wood — pure math, cubic feet internal.
 * 1 full cord = 128 ft³ stacked volume (includes air gaps).
 */

import type { SupportedCurrency } from '@/tools/shared/currency';
import {
  FULL_CORD_FT3,
  type CordOfWoodResult,
  type EnergyUnit,
  type LengthUnit,
  type PricingUnit,
  type StackResult,
  type WoodType,
} from './types';

export const FT_PER_IN = 1 / 12;
export const FT_PER_M = 1 / 0.3048;
export const FT_PER_CM = 1 / 30.48;
export const FT_PER_YD = 3;
export const M3_PER_FT3 = 0.028316846592;
export const YD3_PER_FT3 = 1 / 27;
export const FULL_CORD_M3 = FULL_CORD_FT3 * M3_PER_FT3; // 3.624556363776
export const BTU_PER_KWH = 3412.141633;
export const BTU_PER_MMBTU = 1_000_000;

export function convertLengthToFeet(value: number, unit: LengthUnit): number {
  if (unit === 'ft') return value;
  if (unit === 'in') return value * FT_PER_IN;
  if (unit === 'm') return value * FT_PER_M;
  if (unit === 'cm') return value * FT_PER_CM;
  return value * FT_PER_YD;
}

export function convertFeetToLength(ft: number, unit: LengthUnit): number {
  if (unit === 'ft') return ft;
  if (unit === 'in') return ft / FT_PER_IN;
  if (unit === 'm') return ft / FT_PER_M;
  if (unit === 'cm') return ft / FT_PER_CM;
  return ft / FT_PER_YD;
}

export function convertLength(
  value: number,
  from: LengthUnit,
  to: LengthUnit,
): number {
  return convertFeetToLength(convertLengthToFeet(value, from), to);
}

export function convertVolumeFt3ToM3(ft3: number): number {
  return ft3 * M3_PER_FT3;
}

export function convertVolumeFt3ToYd3(ft3: number): number {
  return ft3 * YD3_PER_FT3;
}

export function convertVolume(
  value: number,
  from: 'ft3' | 'm3' | 'yd3',
  to: 'ft3' | 'm3' | 'yd3',
): number {
  let ft3 = value;
  if (from === 'm3') ft3 = value / M3_PER_FT3;
  else if (from === 'yd3') ft3 = value / YD3_PER_FT3;
  if (to === 'ft3') return ft3;
  if (to === 'm3') return convertVolumeFt3ToM3(ft3);
  return convertVolumeFt3ToYd3(ft3);
}

export function calculateStackVolume(
  lengthFt: number,
  heightFt: number,
  widthFt: number,
): number {
  return lengthFt * heightFt * widthFt;
}

export function calculateTotalStackVolume(volumesFt3: number[]): number {
  return volumesFt3.reduce((s, v) => s + v, 0);
}

export function calculateFullCords(volumeFt3: number): number {
  return volumeFt3 / FULL_CORD_FT3;
}

export function calculateCordPercentage(fullCords: number): number {
  return fullCords * 100;
}

/** Reference face cord: 8 ft × 4 ft × (log length in feet). */
export function calculateReferenceFaceCordVolume(
  logLengthInches: number,
): number {
  return 8 * 4 * (logLengthInches / 12);
}

export function calculateFaceCords(
  volumeFt3: number,
  referenceFaceCordVolumeFt3: number,
): number {
  if (!(referenceFaceCordVolumeFt3 > 0)) return NaN;
  return volumeFt3 / referenceFaceCordVolumeFt3;
}

export function calculateFaceCordPercentage(faceCords: number): number {
  return faceCords * 100;
}

export function calculateFirewoodCost(params: {
  fullCords: number;
  faceCords: number;
  volumeFt3: number;
  price: number;
  pricingUnit: PricingUnit;
  delivery: number;
  stackingFee: number;
  otherFees: number;
  taxRatePercent: number;
}): {
  woodCost: number;
  tax: number;
  total: number;
} {
  const { pricingUnit, price, fullCords, faceCords, volumeFt3 } = params;
  let woodCost = 0;
  if (pricingUnit === 'cord') woodCost = fullCords * price;
  else if (pricingUnit === 'face-cord') woodCost = faceCords * price;
  else if (pricingUnit === 'cubic-foot') woodCost = volumeFt3 * price;
  else woodCost = convertVolumeFt3ToM3(volumeFt3) * price;

  const fees =
    params.delivery + params.stackingFee + params.otherFees;
  const taxable = woodCost + fees;
  const tax = taxable * (params.taxRatePercent / 100);
  return { woodCost, tax, total: taxable + tax };
}

export function calculateFirewoodWeight(
  fullCords: number,
  weightPerCordLb: number,
): number {
  return fullCords * weightPerCordLb;
}

export function energyToBtu(value: number, unit: EnergyUnit): number {
  if (unit === 'btu') return value;
  if (unit === 'mmbtu') return value * BTU_PER_MMBTU;
  return value * BTU_PER_KWH;
}

export function calculateHeatingEnergy(
  fullCords: number,
  energyPerCord: number,
  energyUnit: EnergyUnit,
): number {
  return fullCords * energyToBtu(energyPerCord, energyUnit);
}

export function calculateUsefulEnergy(
  energyBtu: number,
  efficiencyPercent: number,
): number {
  return energyBtu * (efficiencyPercent / 100);
}

export function fmt(n: number, digits = 4): string {
  if (!Number.isFinite(n)) return '—';
  const rounded = Number(n.toFixed(digits));
  if (Object.is(rounded, -0) || rounded === 0) return '0';
  return String(rounded);
}

export function formatMoney(amount: number, currency: SupportedCurrency): string {
  try {
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${fmt(amount, 2)} ${currency}`;
  }
}

export interface NumericCordInput {
  stacks: {
    id: string;
    lengthFt: number;
    heightFt: number;
    widthFt: number;
  }[];
  referenceLogLengthIn: number;
  cost:
    | {
        price: number;
        pricingUnit: PricingUnit;
        delivery: number;
        stackingFee: number;
        otherFees: number;
        taxRatePercent: number;
        currency: SupportedCurrency;
      }
    | null;
  weightPerCordLb: number | null;
  woodType: WoodType;
  energy:
    | {
        energyPerCord: number;
        energyUnit: EnergyUnit;
        efficiencyPercent: number | null;
      }
    | null;
}

export function calculateCordWoodResults(
  input: NumericCordInput,
): CordOfWoodResult | null {
  if (!(input.referenceLogLengthIn > 0)) return null;
  if (input.stacks.length === 0) return null;

  const stackResults: StackResult[] = [];
  const warnings: string[] = [];
  const formulaSteps: string[] = [];

  for (const s of input.stacks) {
    if (!(s.lengthFt > 0 && s.heightFt > 0 && s.widthFt > 0)) return null;
    const volumeFt3 = calculateStackVolume(s.lengthFt, s.heightFt, s.widthFt);
    stackResults.push({
      id: s.id,
      volumeFt3,
      volumeM3: convertVolumeFt3ToM3(volumeFt3),
    });
    formulaSteps.push(
      `Stack ${s.id}: V = ${fmt(s.lengthFt, 3)} × ${fmt(s.heightFt, 3)} × ${fmt(s.widthFt, 3)} = ${fmt(volumeFt3, 4)} ft³.`,
    );
  }

  const totalVolumeFt3 = calculateTotalStackVolume(
    stackResults.map((s) => s.volumeFt3),
  );
  const totalVolumeM3 = convertVolumeFt3ToM3(totalVolumeFt3);
  const totalVolumeYd3 = convertVolumeFt3ToYd3(totalVolumeFt3);
  const fullCords = calculateFullCords(totalVolumeFt3);
  const fullCordPercentage = calculateCordPercentage(fullCords);
  const referenceFaceCordVolumeFt3 = calculateReferenceFaceCordVolume(
    input.referenceLogLengthIn,
  );
  const faceCords = calculateFaceCords(
    totalVolumeFt3,
    referenceFaceCordVolumeFt3,
  );
  const faceCordPercentage = calculateFaceCordPercentage(faceCords);

  formulaSteps.push(
    `Vtotal = ${fmt(totalVolumeFt3, 4)} ft³ (${fmt(totalVolumeM3, 6)} m³).`,
  );
  formulaSteps.push(
    `Full cords C = ${fmt(totalVolumeFt3, 4)} / 128 = ${fmt(fullCords, 6)} (${fmt(fullCordPercentage, 2)}%).`,
  );
  formulaSteps.push(
    `Reference face cord Vf = 8 × 4 × (${fmt(input.referenceLogLengthIn, 2)}/12) = ${fmt(referenceFaceCordVolumeFt3, 4)} ft³.`,
  );
  formulaSteps.push(
    `Face cords F = ${fmt(totalVolumeFt3, 4)} / ${fmt(referenceFaceCordVolumeFt3, 4)} = ${fmt(faceCords, 6)}.`,
  );

  warnings.push(
    'A cord measures stacked volume including air gaps—not solid wood mass. Species does not change cord volume.',
  );
  warnings.push(
    'Face cords depend on the selected reference log length and are estimates, not a fixed legal unit everywhere.',
  );

  let woodCost: number | null = null;
  let delivery = 0;
  let stackingFee = 0;
  let otherFees = 0;
  let tax = 0;
  let estimatedTotalCost: number | null = null;
  let currency: SupportedCurrency = 'USD';

  if (input.cost) {
    currency = input.cost.currency;
    delivery = input.cost.delivery;
    stackingFee = input.cost.stackingFee;
    otherFees = input.cost.otherFees;
    const priced = calculateFirewoodCost({
      fullCords,
      faceCords,
      volumeFt3: totalVolumeFt3,
      price: input.cost.price,
      pricingUnit: input.cost.pricingUnit,
      delivery,
      stackingFee,
      otherFees,
      taxRatePercent: input.cost.taxRatePercent,
    });
    woodCost = priced.woodCost;
    tax = priced.tax;
    estimatedTotalCost = priced.total;
    formulaSteps.push(
      `Wood cost = ${fmt(woodCost, 2)}; tax on wood+fees = ${fmt(tax, 2)}; total = ${fmt(estimatedTotalCost, 2)}.`,
    );
  }

  let estimatedWeightLb: number | null = null;
  if (input.weightPerCordLb != null && input.weightPerCordLb > 0) {
    estimatedWeightLb = calculateFirewoodWeight(
      fullCords,
      input.weightPerCordLb,
    );
    warnings.push(
      'Weight uses your editable lb/cord assumption—actual weight varies with species, moisture, bark, and stacking.',
    );
  }

  let estimatedEnergyBtu: number | null = null;
  let usefulEnergyBtu: number | null = null;
  if (input.energy && input.energy.energyPerCord > 0) {
    estimatedEnergyBtu = calculateHeatingEnergy(
      fullCords,
      input.energy.energyPerCord,
      input.energy.energyUnit,
    );
    if (
      input.energy.efficiencyPercent != null &&
      input.energy.efficiencyPercent > 0
    ) {
      usefulEnergyBtu = calculateUsefulEnergy(
        estimatedEnergyBtu,
        input.energy.efficiencyPercent,
      );
    }
    warnings.push(
      'Heating energy is based on your entered value per cord; useful heat depends on stove efficiency and is not stored fuel energy.',
    );
  }

  const explanation = `Stacked volume ${fmt(totalVolumeFt3, 2)} ft³ equals ${fmt(fullCords, 4)} full cord(s) (128 ft³ each) and about ${fmt(faceCords, 4)} reference face cord(s) at ${fmt(input.referenceLogLengthIn, 0)} in log depth.`;

  return {
    stacks: stackResults,
    totalVolumeFt3,
    totalVolumeM3,
    totalVolumeYd3,
    fullCords,
    fullCordPercentage,
    referenceLogLengthIn: input.referenceLogLengthIn,
    referenceFaceCordVolumeFt3,
    faceCords,
    faceCordPercentage,
    woodCost,
    delivery,
    stackingFee,
    otherFees,
    tax,
    estimatedTotalCost,
    currency,
    estimatedWeightLb,
    estimatedEnergyBtu,
    usefulEnergyBtu,
    woodType: input.woodType,
    explanation,
    warnings,
    formulaSteps,
  };
}
