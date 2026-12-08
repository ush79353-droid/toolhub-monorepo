/**
 * Concrete length / volume conversions (SI + international foot).
 */

export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft' | 'yd';
export type VolumeUnit = 'm3' | 'ft3' | 'yd3' | 'L';

export const LENGTH_TO_M: Record<LengthUnit, number> = {
  mm: 0.001,
  cm: 0.01,
  m: 1,
  in: 0.0254,
  ft: 0.3048,
  yd: 0.9144,
};

export const VOLUME_TO_M3: Record<VolumeUnit, number> = {
  m3: 1,
  ft3: 0.3048 ** 3,
  yd3: 0.9144 ** 3,
  L: 0.001,
};

export const LENGTH_OPTIONS: readonly { id: LengthUnit; label: string }[] = [
  { id: 'mm', label: 'mm' },
  { id: 'cm', label: 'cm' },
  { id: 'm', label: 'm' },
  { id: 'in', label: 'in' },
  { id: 'ft', label: 'ft' },
  { id: 'yd', label: 'yd' },
];

export function toMeters(value: number, unit: LengthUnit): number {
  return value * LENGTH_TO_M[unit];
}

export function fromM3(valueM3: number, unit: VolumeUnit): number {
  return valueM3 / VOLUME_TO_M3[unit];
}

export function formatNum(value: number, digits = 4): string {
  if (!Number.isFinite(value)) return '—';
  if (Object.is(value, -0) || value === 0) return '0';
  const rounded = Number(value.toPrecision(12));
  const fixed = rounded.toFixed(digits);
  return fixed.replace(/\.?0+$/, '') || '0';
}

/** Typical ready-mix / Portland cement concrete bulk density (documented). */
export const TYPICAL_CONCRETE_DENSITY_KG_M3 = 2400;
