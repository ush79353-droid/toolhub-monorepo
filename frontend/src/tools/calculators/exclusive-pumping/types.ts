/** Exclusive pumping — intake estimate + freezer-stash timeline. */

export type MilkAgeBand =
  | 'newborn'
  | 'under1month'
  | 'months1to3'
  | 'months3to6'
  | 'months6to9'
  | 'months9to12';

export type WeightUnit = 'kg' | 'lb';
export type VolumeUnit = 'fl_oz' | 'mL';
export type BufferOption = '1oz' | '2oz' | 'none';

export interface ExclusivePumpingInput {
  ageBand: MilkAgeBand;
  weightRaw: string;
  weightUnit: WeightUnit;
  feedingsRaw: string;
  estimateVolumeUnit: VolumeUnit;
  pumpedRaw: string;
  consumedRaw: string;
  knownVolumeUnit: VolumeUnit;
  buffer: BufferOption;
  ageNowMosRaw: string;
  ageTargetMosRaw: string;
  stashRaw: string;
  stashUnit: VolumeUnit;
}

export interface ExclusivePumpingResult {
  estimatedDailyFlOz: number | null;
  estimatedPerFeedFlOz: number | null;
  estimatedDailyMl: number | null;
  estimatedPerFeedMl: number | null;
  dailySurplusFlOz: number | null;
  volumeNeededFlOz: number | null;
  volumeStillNeededFlOz: number | null;
  pumpingDays: number | null;
  horizonDays: number | null;
  stashSufficient: boolean;
  zeroPumping: boolean;
  deficitNote: string | null;
  disclaimer: string;
  sourceNote: string;
}

export type ExclusivePumpingFieldErrors = {
  weightRaw?: string;
  feedingsRaw?: string;
  pumpedRaw?: string;
  consumedRaw?: string;
  ageNowMosRaw?: string;
  ageTargetMosRaw?: string;
  stashRaw?: string;
};

export const AGE_BAND_OPTIONS: { value: MilkAgeBand; label: string }[] = [
  { value: 'newborn', label: 'Newborn' },
  { value: 'under1month', label: '< 1 month' },
  { value: 'months1to3', label: '1–3 months' },
  { value: 'months3to6', label: '3–6 months' },
  { value: 'months6to9', label: '6–9 months' },
  { value: 'months9to12', label: '9–12 months' },
];

export function createDefaultInput(): ExclusivePumpingInput {
  return {
    ageBand: 'newborn',
    weightRaw: '',
    weightUnit: 'lb',
    feedingsRaw: '',
    estimateVolumeUnit: 'fl_oz',
    pumpedRaw: '',
    consumedRaw: '',
    knownVolumeUnit: 'fl_oz',
    buffer: '1oz',
    ageNowMosRaw: '',
    ageTargetMosRaw: '',
    stashRaw: '0',
    stashUnit: 'fl_oz',
  };
}

export function createEmptyInput(): ExclusivePumpingInput {
  return {
    ...createDefaultInput(),
    stashRaw: '',
    buffer: '1oz',
  };
}

export function inputsEqual(
  a: ExclusivePumpingInput,
  b: ExclusivePumpingInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
