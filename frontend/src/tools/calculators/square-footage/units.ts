/**
 * Length → meters, area → square meters (exact SI / international foot).
 * 1 ft = 0.3048 m exactly → 1 m² = 1/0.3048² ft².
 */

export type LengthUnit = 'm' | 'cm' | 'mm' | 'km' | 'ft' | 'in' | 'yd';
export type AreaUnit = 'm2' | 'ft2' | 'yd2' | 'in2' | 'acre' | 'ha';

/** Meters per length unit. */
export const LENGTH_TO_M: Record<LengthUnit, number> = {
  m: 1,
  cm: 0.01,
  mm: 0.001,
  km: 1000,
  ft: 0.3048,
  in: 0.0254,
  yd: 0.9144,
};

/** Square meters per area unit. */
export const AREA_TO_M2: Record<AreaUnit, number> = {
  m2: 1,
  ft2: 0.3048 * 0.3048,
  yd2: 0.9144 * 0.9144,
  in2: 0.0254 * 0.0254,
  acre: 4046.8564224,
  ha: 10_000,
};

export const LENGTH_OPTIONS: readonly { id: LengthUnit; label: string }[] = [
  { id: 'm', label: 'meters' },
  { id: 'cm', label: 'centimeters' },
  { id: 'mm', label: 'millimeters' },
  { id: 'km', label: 'kilometers' },
  { id: 'ft', label: 'feet' },
  { id: 'in', label: 'inches' },
  { id: 'yd', label: 'yards' },
];

export const AREA_OPTIONS: readonly { id: AreaUnit; label: string; symbol: string }[] =
  [
    { id: 'm2', label: 'square meters', symbol: 'm²' },
    { id: 'ft2', label: 'square feet', symbol: 'ft²' },
    { id: 'yd2', label: 'square yards', symbol: 'yd²' },
    { id: 'in2', label: 'square inches', symbol: 'in²' },
    { id: 'acre', label: 'acres', symbol: 'ac' },
    { id: 'ha', label: 'hectares', symbol: 'ha' },
  ];

export function normalizeLengthToMeters(
  value: number,
  unit: LengthUnit,
): number {
  return value * LENGTH_TO_M[unit];
}

export function convertLength(
  value: number,
  from: LengthUnit,
  to: LengthUnit,
): number {
  return normalizeLengthToMeters(value, from) / LENGTH_TO_M[to];
}

export function convertArea(
  value: number,
  from: AreaUnit,
  to: AreaUnit,
): number {
  return (value * AREA_TO_M2[from]) / AREA_TO_M2[to];
}

export function convertSquareMetersTo(
  areaM2: number,
  to: AreaUnit,
): number {
  return areaM2 / AREA_TO_M2[to];
}

export function convertToSquareMeters(
  value: number,
  from: AreaUnit,
): number {
  return value * AREA_TO_M2[from];
}

export function areaSymbol(unit: AreaUnit): string {
  return AREA_OPTIONS.find((o) => o.id === unit)?.symbol ?? unit;
}

export function formatAreaNumber(value: number): string {
  if (!Number.isFinite(value)) return '—';
  if (Object.is(value, -0) || value === 0) return '0';
  const abs = Math.abs(value);
  if (abs !== 0 && (abs < 1e-6 || abs >= 1e9)) {
    return value.toExponential(6);
  }
  const rounded = Number(value.toPrecision(12));
  return String(rounded);
}

export function formatMoney(value: number): string {
  if (!Number.isFinite(value)) return '—';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(value);
}
