/**
 * Length / volume / mass conversions for aquarium glass estimates (SI base).
 */

export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';

export const LENGTH_TO_M: Record<LengthUnit, number> = {
  mm: 0.001,
  cm: 0.01,
  m: 1,
  in: 0.0254,
  ft: 0.3048,
};

export const LENGTH_OPTIONS: readonly { id: LengthUnit; label: string }[] = [
  { id: 'in', label: 'in' },
  { id: 'cm', label: 'cm' },
  { id: 'mm', label: 'mm' },
  { id: 'm', label: 'm' },
  { id: 'ft', label: 'ft' },
];

/** US gallon (liquid). */
export const M3_PER_US_GAL = 0.003785411784;
export const KG_PER_LB = 0.45359237;
export const G = 9.80665;

export function toMeters(value: number, unit: LengthUnit): number {
  return value * LENGTH_TO_M[unit];
}

export function fromMeters(meters: number, unit: LengthUnit): number {
  return meters / LENGTH_TO_M[unit];
}

export function formatNum(value: number, digits = 4): string {
  if (!Number.isFinite(value)) return '—';
  if (Object.is(value, -0) || value === 0) return '0';
  const rounded = Number(value.toPrecision(12));
  const fixed = rounded.toFixed(digits);
  return fixed.replace(/\.?0+$/, '') || '0';
}
