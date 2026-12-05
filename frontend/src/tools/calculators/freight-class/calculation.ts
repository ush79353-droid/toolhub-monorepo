import { formatCurrencyValue, type SupportedCurrency } from '@/tools/shared/currency';
import { roundMoneyAmount } from '@/tools/shared/convert-currency';
import { lookupFreightClassByDensity } from './nmfc-table';
import {
  DISCLAIMER,
  LENGTH_UNITS,
  MASS_UNITS,
  MODEL_NOTE,
  type FreightClassResult,
  type LengthUnit,
  type MassUnit,
} from './types';

const M_PER_FT = 0.3048;
const M3_TO_FT3 = 1 / M_PER_FT ** 3;
const KG_TO_LB = 1 / 0.45359237;

export function convertLength(
  value: number,
  from: LengthUnit,
  to: LengthUnit
): number {
  const fromRow = LENGTH_UNITS.find((u) => u.value === from);
  const toRow = LENGTH_UNITS.find((u) => u.value === to);
  if (!fromRow || !toRow) throw new Error('Unknown length unit');
  return (value * fromRow.toMeters) / toRow.toMeters;
}

export function convertWeight(
  value: number,
  from: MassUnit,
  to: MassUnit
): number {
  const fromRow = MASS_UNITS.find((u) => u.value === from);
  const toRow = MASS_UNITS.find((u) => u.value === to);
  if (!fromRow || !toRow) throw new Error('Unknown mass unit');
  return (value * fromRow.toKg) / toRow.toKg;
}

export function lengthToMeters(value: number, unit: LengthUnit): number {
  return convertLength(value, unit, 'm');
}

export function massToKg(value: number, unit: MassUnit): number {
  return convertWeight(value, unit, 'kg');
}

export function calculatePalletVolume(
  lengthM: number,
  widthM: number,
  heightM: number
): { m3: number; ft3: number } {
  const m3 = lengthM * widthM * heightM;
  return { m3, ft3: m3 * M3_TO_FT3 };
}

export function calculateFreightDensity(
  weightLb: number,
  volumeFt3: number
): number | null {
  if (!(volumeFt3 > 0) || !(weightLb >= 0) || !Number.isFinite(weightLb)) {
    return null;
  }
  return weightLb / volumeFt3;
}

export function determineFreightClass(densityLbFt3: number): {
  freightClass: number;
  densityBandLabel: string;
} | null {
  return lookupFreightClassByDensity(densityLbFt3);
}

/** Total = (weightLb / 100) × rate per 100 lb (CWT). */
export function calculateFreightCost(
  weightLb: number,
  ratePerCwt: number
): number | null {
  if (!(weightLb > 0) || !(ratePerCwt >= 0) || !Number.isFinite(ratePerCwt)) {
    return null;
  }
  return (weightLb / 100) * ratePerCwt;
}

export function formatNum(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return '—';
  if (Math.abs(n) >= 1000) return n.toFixed(1);
  if (Math.abs(n) >= 10) return n.toFixed(digits);
  if (Math.abs(n) >= 1) return n.toFixed(Math.max(digits, 3));
  return n.toPrecision(4);
}

export function formatMoney(
  amount: number,
  currency: SupportedCurrency
): string {
  const rounded = roundMoneyAmount(amount, currency);
  return formatCurrencyValue(rounded ?? amount, currency);
}

export function generateFreightClassResult(args: {
  lengthM: number;
  widthM: number;
  heightM: number;
  massKg: number;
  ratePerCwt: number | null;
  currency: SupportedCurrency;
}): FreightClassResult {
  const vol = calculatePalletVolume(args.lengthM, args.widthM, args.heightM);
  const weightLb = args.massKg * KG_TO_LB;
  const density = calculateFreightDensity(weightLb, vol.ft3)!;
  const klass = determineFreightClass(density)!;

  const totalFreightCost =
    args.ratePerCwt != null
      ? calculateFreightCost(weightLb, args.ratePerCwt)
      : null;

  const classExplanation = `Density ${formatNum(density, 2)} lb/ft³ falls in the “${klass.densityBandLabel}” band → estimated class ${klass.freightClass}. Denser freight usually maps to a lower class number under density-only tables.`;

  const summaryText = [
    `Est. class ${klass.freightClass}`,
    `${formatNum(density, 2)} lb/ft³`,
    `${formatNum(vol.ft3, 2)} ft³`,
    `${formatNum(weightLb, 1)} lb`,
    totalFreightCost != null
      ? `Cost ${formatMoney(totalFreightCost, args.currency)}`
      : null,
  ]
    .filter(Boolean)
    .join(' · ');

  return {
    lengthM: args.lengthM,
    widthM: args.widthM,
    heightM: args.heightM,
    massKg: args.massKg,
    volumeM3: vol.m3,
    volumeFt3: vol.ft3,
    weightLb,
    densityLbFt3: density,
    freightClass: klass.freightClass,
    densityBandLabel: klass.densityBandLabel,
    classExplanation,
    ratePerCwt: args.ratePerCwt,
    currency: args.currency,
    totalFreightCost,
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: FreightClassResult,
  pageUrl: string
): string {
  return [
    result.summaryText,
    `Volume ${formatNum(result.volumeFt3, 2)} ft³ (${formatNum(result.volumeM3, 4)} m³)`,
    `Density = weight ÷ volume (lb/ft³)`,
    CLASS_NOTICE_SHORT,
    pageUrl,
  ].join('\n');
}

const CLASS_NOTICE_SHORT =
  'Density-based estimate only—confirm NMFC/carrier classification.';
