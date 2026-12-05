import { formatCurrencyValue } from '@/tools/shared/currency';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { roundMoneyAmount } from '@/tools/shared/convert-currency';
import {
  DISCLAIMER,
  MATERIALS,
  MODEL_NOTE,
  type MaterialId,
  type PrintingCostResult,
  type WeightMode,
} from './types';

/** A = π × (d/2)² with diameter in cm. */
export function calculateFilamentCrossSection(diameterMm: number): number {
  const diameterCm = diameterMm / 10;
  const radiusCm = diameterCm / 2;
  return Math.PI * radiusCm * radiusCm;
}

/** V = A × L (cm³ when A in cm² and L in cm). */
export function calculateFilamentVolume(
  crossSectionCm2: number,
  lengthCm: number
): number {
  return crossSectionCm2 * lengthCm;
}

/** Weight (g) = Volume (cm³) × Density (g/cm³). */
export function calculateFilamentWeightGrams(
  volumeCm3: number,
  densityGPerCm3: number
): number {
  return volumeCm3 * densityGPerCm3;
}

export function gramsToKilograms(grams: number): number {
  return grams / 1000;
}

export function calculateFilamentWeightKgFromGeometry(
  densityGPerCm3: number,
  diameterMm: number,
  lengthCm: number
): {
  crossSectionCm2: number;
  volumeCm3: number;
  weightGrams: number;
  weightKg: number;
} {
  const crossSectionCm2 = calculateFilamentCrossSection(diameterMm);
  const volumeCm3 = calculateFilamentVolume(crossSectionCm2, lengthCm);
  const weightGrams = calculateFilamentWeightGrams(volumeCm3, densityGPerCm3);
  return {
    crossSectionCm2,
    volumeCm3,
    weightGrams,
    weightKg: gramsToKilograms(weightGrams),
  };
}

export function calculateMaterialCost(
  weightKg: number,
  pricePerKg: number
): number {
  return weightKg * pricePerKg;
}

export function calculatePrintingTimeHours(
  hours: number,
  minutes: number
): number {
  return hours + minutes / 60;
}

export function calculateLaborCost(
  printHours: number,
  costPerHour: number
): number {
  return printHours * costPerHour;
}

export function calculateBaseCost(
  materialCost: number,
  laborCost: number
): number {
  return materialCost + laborCost;
}

export function calculateFinalPrice(
  baseCost: number,
  markupPercent: number
): number {
  return baseCost * (1 + markupPercent / 100);
}

export function formatMoney(
  amount: number,
  currency: SupportedCurrency
): string {
  const rounded = roundMoneyAmount(amount, currency);
  return formatCurrencyValue(rounded ?? amount, currency);
}

function materialLabel(id: MaterialId): string {
  const row = MATERIALS.find((m) => m.id === id);
  return row ? `${row.id} (${row.fullName})` : id;
}

export function generatePrintingCostResult(opts: {
  material: MaterialId;
  density: number;
  diameterMm: number;
  lengthCm: number;
  weightMode: WeightMode;
  weightKg: number;
  pricePerKg: number;
  currency: SupportedCurrency;
  printHours: number;
  costPerHour: number;
  markupPercent: number;
}): PrintingCostResult {
  const geo = calculateFilamentWeightKgFromGeometry(
    opts.density,
    opts.diameterMm,
    opts.lengthCm
  );

  const weightKg =
    opts.weightMode === 'manual' ? opts.weightKg : geo.weightKg;
  const weightGrams =
    opts.weightMode === 'manual' ? opts.weightKg * 1000 : geo.weightGrams;

  const materialCost = calculateMaterialCost(weightKg, opts.pricePerKg);
  const laborCost = calculateLaborCost(opts.printHours, opts.costPerHour);
  const baseCost = calculateBaseCost(materialCost, laborCost);
  const finalPrice = calculateFinalPrice(baseCost, opts.markupPercent);

  const displayMaterialCost = formatMoney(materialCost, opts.currency);
  const displayLaborCost = formatMoney(laborCost, opts.currency);
  const displayBaseCost = formatMoney(baseCost, opts.currency);
  const displayFinalPrice = formatMoney(finalPrice, opts.currency);
  const displayWeight =
    weightKg >= 0.01
      ? `${Number(weightKg.toPrecision(6))} kg`
      : `${Number(weightGrams.toPrecision(6))} g`;

  const summaryText = [
    materialLabel(opts.material),
    `Density ${opts.density} g/cm³ · Ø ${opts.diameterMm} mm · L ${opts.lengthCm} cm`,
    `Weight ${displayWeight} (${opts.weightMode}) · Price ${formatMoney(opts.pricePerKg, opts.currency)}/kg`,
    `Material ${displayMaterialCost} · Labor ${displayLaborCost} (${opts.printHours} h @ ${formatMoney(opts.costPerHour, opts.currency)}/h)`,
    `Base ${displayBaseCost} · Markup ${opts.markupPercent}% · Final ${displayFinalPrice}`,
  ].join('\n');

  return {
    material: opts.material,
    materialLabel: materialLabel(opts.material),
    density: opts.density,
    diameterMm: opts.diameterMm,
    lengthCm: opts.lengthCm,
    crossSectionCm2: geo.crossSectionCm2,
    volumeCm3: geo.volumeCm3,
    weightGrams,
    weightKg,
    weightMode: opts.weightMode,
    pricePerKg: opts.pricePerKg,
    currency: opts.currency,
    materialCost,
    printHours: opts.printHours,
    costPerHour: opts.costPerHour,
    laborCost,
    baseCost,
    markupPercent: opts.markupPercent,
    finalPrice,
    displayMaterialCost,
    displayLaborCost,
    displayBaseCost,
    displayFinalPrice,
    displayWeight,
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: PrintingCostResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}
