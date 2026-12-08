/**
 * Roofing area/length unit helpers (SI / international foot).
 */

export type AreaUnit = 'm2' | 'ft2' | 'yd2' | 'in2';
export type LengthUnit = 'm' | 'ft' | 'in' | 'cm';

export const AREA_TO_M2: Record<AreaUnit, number> = {
  m2: 1,
  ft2: 0.3048 * 0.3048,
  yd2: 0.9144 * 0.9144,
  in2: 0.0254 * 0.0254,
};

export const LENGTH_TO_M: Record<LengthUnit, number> = {
  m: 1,
  ft: 0.3048,
  in: 0.0254,
  cm: 0.01,
};

export const AREA_OPTIONS: readonly { id: AreaUnit; label: string; symbol: string }[] =
  [
    { id: 'm2', label: 'm²', symbol: 'm²' },
    { id: 'ft2', label: 'ft²', symbol: 'ft²' },
    { id: 'yd2', label: 'yd²', symbol: 'yd²' },
    { id: 'in2', label: 'in²', symbol: 'in²' },
  ];

export const LENGTH_OPTIONS: readonly {
  id: LengthUnit;
  label: string;
}[] = [
  { id: 'm', label: 'm' },
  { id: 'ft', label: 'ft' },
  { id: 'in', label: 'in' },
  { id: 'cm', label: 'cm' },
];

export const PRICE_AREA_OPTIONS = AREA_OPTIONS;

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

export function toMeters(value: number, unit: LengthUnit): number {
  return value * LENGTH_TO_M[unit];
}

export function areaSymbol(unit: AreaUnit): string {
  return AREA_OPTIONS.find((o) => o.id === unit)?.symbol ?? unit;
}

export function formatNum(value: number, digits = 4): string {
  if (!Number.isFinite(value)) return '—';
  if (Object.is(value, -0) || value === 0) return '0';
  const rounded = Number(value.toPrecision(12));
  const fixed = rounded.toFixed(digits);
  return fixed.replace(/\.?0+$/, '') || '0';
}
