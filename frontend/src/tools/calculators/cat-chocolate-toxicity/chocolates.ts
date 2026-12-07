export type ChocolateTypeId =
  | 'white'
  | 'milk'
  | 'dark_sweet'
  | 'cocoa_60'
  | 'cocoa_72'
  | 'cocoa_86'
  | 'bakers'
  | 'cocoa_powder';

export interface ChocolateType {
  id: ChocolateTypeId;
  label: string;
  /** Methylxanthines (theobromine + caffeine), mg per gram. */
  methylxanthinesMgPerG: number;
  /** Approximate theobromine share of methylxanthines (0–1). */
  theobromineFraction: number;
}

/**
 * Concentrations aligned with Merck Veterinary Manual methylxanthine table
 * and Merck cocoa-% rule (15.5 mg/g × cocoa fraction) for labeled dark bars.
 * Omni FAQ lethal masses for a 4 kg cat track these orders of magnitude.
 */
export const CHOCOLATE_TYPES: readonly ChocolateType[] = [
  {
    id: 'white',
    label: 'White chocolate',
    methylxanthinesMgPerG: 0.04,
    theobromineFraction: 0.75,
  },
  {
    id: 'milk',
    label: 'Milk chocolate',
    methylxanthinesMgPerG: 2.3,
    theobromineFraction: 0.87,
  },
  {
    id: 'dark_sweet',
    label: 'Dark-sweet chocolate',
    methylxanthinesMgPerG: 5.5,
    theobromineFraction: 0.9,
  },
  {
    id: 'cocoa_60',
    label: '60% cocoa',
    methylxanthinesMgPerG: 15.5 * 0.6,
    theobromineFraction: 0.9,
  },
  {
    id: 'cocoa_72',
    label: '72% cocoa',
    methylxanthinesMgPerG: 15.5 * 0.72,
    theobromineFraction: 0.9,
  },
  {
    id: 'cocoa_86',
    label: '86% cocoa',
    methylxanthinesMgPerG: 15.5 * 0.86,
    theobromineFraction: 0.9,
  },
  {
    id: 'bakers',
    label: "Baker's (unsweetened) chocolate",
    methylxanthinesMgPerG: 15.5,
    theobromineFraction: 0.9,
  },
  {
    id: 'cocoa_powder',
    label: 'Cocoa powder',
    methylxanthinesMgPerG: 28.5,
    theobromineFraction: 0.9,
  },
] as const;

export function getChocolateType(id: ChocolateTypeId): ChocolateType {
  const found = CHOCOLATE_TYPES.find((c) => c.id === id);
  if (!found) throw new Error(`Unknown chocolate type: ${id}`);
  return found;
}
