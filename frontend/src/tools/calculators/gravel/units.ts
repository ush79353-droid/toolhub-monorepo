/**
 * Gravel area / length / depth / volume / mass conversions (SI + international foot).
 */

export type AreaUnit = 'm2' | 'ft2' | 'yd2' | 'in2' | 'acre' | 'ha';
export type LengthUnit = 'm' | 'cm' | 'mm' | 'ft' | 'in' | 'yd';
export type DepthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';
export type VolumeUnit = 'm3' | 'ft3' | 'yd3' | 'L';
export type PriceUnit = 'kg' | 'tonne' | 'shortTon' | 'm3' | 'yd3';

export const AREA_TO_M2: Record<AreaUnit, number> = {
  m2: 1,
  ft2: 0.3048 * 0.3048,
  yd2: 0.9144 * 0.9144,
  in2: 0.0254 * 0.0254,
  acre: 4046.8564224,
  ha: 10_000,
};

export const LENGTH_TO_M: Record<LengthUnit, number> = {
  m: 1,
  cm: 0.01,
  mm: 0.001,
  ft: 0.3048,
  in: 0.0254,
  yd: 0.9144,
};

export const DEPTH_TO_M: Record<DepthUnit, number> = {
  mm: 0.001,
  cm: 0.01,
  m: 1,
  in: 0.0254,
  ft: 0.3048,
};

export const VOLUME_TO_M3: Record<VolumeUnit, number> = {
  m3: 1,
  ft3: 0.3048 ** 3,
  yd3: 0.9144 ** 3,
  L: 0.001,
};

export const KG_PER_LB = 1 / 2.20462262;
export const KG_PER_SHORT_TON = 907.18474;
export const KG_PER_TONNE = 1000;

export const AREA_OPTIONS: readonly { id: AreaUnit; label: string }[] = [
  { id: 'm2', label: 'm²' },
  { id: 'ft2', label: 'ft²' },
  { id: 'yd2', label: 'yd²' },
  { id: 'in2', label: 'in²' },
  { id: 'acre', label: 'acres' },
  { id: 'ha', label: 'ha' },
];

export const LENGTH_OPTIONS: readonly { id: LengthUnit; label: string }[] = [
  { id: 'm', label: 'm' },
  { id: 'cm', label: 'cm' },
  { id: 'mm', label: 'mm' },
  { id: 'ft', label: 'ft' },
  { id: 'in', label: 'in' },
  { id: 'yd', label: 'yd' },
];

export const DEPTH_OPTIONS: readonly { id: DepthUnit; label: string }[] = [
  { id: 'mm', label: 'mm' },
  { id: 'cm', label: 'cm' },
  { id: 'm', label: 'm' },
  { id: 'in', label: 'in' },
  { id: 'ft', label: 'ft' },
];

export const PRICE_OPTIONS: readonly { id: PriceUnit; label: string }[] = [
  { id: 'kg', label: '/kg' },
  { id: 'tonne', label: '/metric ton' },
  { id: 'shortTon', label: '/US short ton' },
  { id: 'm3', label: '/m³' },
  { id: 'yd3', label: '/yd³' },
];

export function toM2(value: number, unit: AreaUnit): number {
  return value * AREA_TO_M2[unit];
}

export function fromM2(valueM2: number, unit: AreaUnit): number {
  return valueM2 / AREA_TO_M2[unit];
}

export function convertArea(
  value: number,
  from: AreaUnit,
  to: AreaUnit,
): number {
  return fromM2(toM2(value, from), to);
}

export function toMeters(value: number, unit: LengthUnit | DepthUnit): number {
  if (unit in LENGTH_TO_M) return value * LENGTH_TO_M[unit as LengthUnit];
  return value * DEPTH_TO_M[unit as DepthUnit];
}

export function depthToMeters(value: number, unit: DepthUnit): number {
  return value * DEPTH_TO_M[unit];
}

export function fromM3(valueM3: number, unit: VolumeUnit): number {
  return valueM3 / VOLUME_TO_M3[unit];
}

export function kgToLb(kg: number): number {
  return kg * 2.20462262;
}

export function kgToTonne(kg: number): number {
  return kg / KG_PER_TONNE;
}

export function kgToShortTon(kg: number): number {
  return kg / KG_PER_SHORT_TON;
}

/** kg/m³ → lb/ft³ */
export function densityKgM3ToLbFt3(kgPerM3: number): number {
  return kgPerM3 * (0.3048 ** 3) * 2.20462262;
}

export function formatNum(value: number, digits = 4): string {
  if (!Number.isFinite(value)) return '—';
  if (Object.is(value, -0) || value === 0) return '0';
  const rounded = Number(value.toPrecision(12));
  const fixed = rounded.toFixed(digits);
  return fixed.replace(/\.?0+$/, '') || '0';
}
