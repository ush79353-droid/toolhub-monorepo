/** Educational baby's milk intake — age-band mL/kg/day × weight. */

export type MilkAgeBand =
  | 'newborn'
  | 'under1month'
  | 'months1to3'
  | 'months3to6'
  | 'months6to9'
  | 'months9to12';

export type WeightUnit = 'kg' | 'lb';
export type VolumeUnit = 'mL' | 'fl oz';

export interface BabysMilkIntakeInput {
  ageBand: MilkAgeBand;
  weightRaw: string;
  weightUnit: WeightUnit;
  feedingsRaw: string;
}

export interface BabysMilkIntakeResult {
  dailyMl: number;
  perFeedMl: number | null;
  rateMlPerKg: number;
  disclaimer: string;
  sourceNote: string;
}

export type BabysMilkIntakeFieldErrors = {
  weightRaw?: string;
  feedingsRaw?: string;
};

export const AGE_BAND_OPTIONS: { value: MilkAgeBand; label: string }[] = [
  { value: 'newborn', label: 'Newborn' },
  { value: 'under1month', label: '< 1 month' },
  { value: 'months1to3', label: '1–3 months' },
  { value: 'months3to6', label: '3–6 months' },
  { value: 'months6to9', label: '6–9 months' },
  { value: 'months9to12', label: '9–12 months' },
];

export function createDefaultInput(): BabysMilkIntakeInput {
  return {
    ageBand: 'newborn',
    weightRaw: '',
    weightUnit: 'kg',
    feedingsRaw: '',
  };
}

export function createEmptyInput(): BabysMilkIntakeInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: BabysMilkIntakeInput,
  b: BabysMilkIntakeInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
