/**
 * Paper length / mass conversions (SI + international inch/foot).
 */

export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';
export type WeightUnit = 'mg' | 'g' | 'kg' | 'oz' | 'lb';

export const LENGTH_TO_M: Record<LengthUnit, number> = {
  mm: 0.001,
  cm: 0.01,
  m: 1,
  in: 0.0254,
  ft: 0.3048,
};

/** Grams → target unit. */
export const G_TO_UNIT: Record<WeightUnit, number> = {
  mg: 1000,
  g: 1,
  kg: 0.001,
  oz: 1 / 28.349523125,
  lb: 1 / 453.59237,
};

export const LENGTH_OPTIONS: readonly { id: LengthUnit; label: string }[] = [
  { id: 'mm', label: 'mm' },
  { id: 'cm', label: 'cm' },
  { id: 'm', label: 'm' },
  { id: 'in', label: 'in' },
  { id: 'ft', label: 'ft' },
];

export const WEIGHT_OPTIONS: readonly { id: WeightUnit; label: string }[] = [
  { id: 'g', label: 'g' },
  { id: 'kg', label: 'kg' },
  { id: 'mg', label: 'mg' },
  { id: 'lb', label: 'lb' },
  { id: 'oz', label: 'oz' },
];

export function toMeters(value: number, unit: LengthUnit): number {
  return value * LENGTH_TO_M[unit];
}

export function fromMeters(meters: number, unit: LengthUnit): number {
  return meters / LENGTH_TO_M[unit];
}

export function convertLength(
  value: number,
  from: LengthUnit,
  to: LengthUnit,
): number {
  return fromMeters(toMeters(value, from), to);
}

export function gramsToUnit(grams: number, unit: WeightUnit): number {
  return grams * G_TO_UNIT[unit];
}

export function formatNum(value: number, digits = 4): string {
  if (!Number.isFinite(value)) return '—';
  if (Object.is(value, -0) || value === 0) return '0';
  const rounded = Number(value.toPrecision(12));
  const fixed = rounded.toFixed(digits);
  return fixed.replace(/\.?0+$/, '') || '0';
}

export function formatWeight(grams: number, unit: WeightUnit): string {
  const v = gramsToUnit(grams, unit);
  const abs = Math.abs(v);
  const digits = abs >= 100 ? 2 : abs >= 1 ? 4 : 6;
  return `${formatNum(v, digits)} ${unit}`;
}
