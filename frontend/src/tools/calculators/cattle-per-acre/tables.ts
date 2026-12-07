export type PrecipitationZoneId =
  | 'p250_350'
  | 'p350_450'
  | 'p450_550'
  | 'p550_650'
  | 'irrigation';

export type PastureConditionId = 'excellent' | 'good' | 'fair' | 'poor';

export type CattleTypeId =
  | 'cow_1000'
  | 'cow_1300'
  | 'cow_1400'
  | 'cow_1500'
  | 'yearling'
  | 'heifer_700'
  | 'bull_1700'
  | 'custom';

/** Alberta Forage Manual / Omni AUM per acre table. */
export const FORAGE_AUM_PER_AC: Record<
  PrecipitationZoneId,
  Record<PastureConditionId, number>
> = {
  p250_350: { excellent: 0.75, good: 0.5, fair: 0.4, poor: 0.25 },
  p350_450: { excellent: 1.25, good: 0.8, fair: 0.6, poor: 0.4 },
  p450_550: { excellent: 2.0, good: 1.4, fair: 1.1, poor: 0.7 },
  p550_650: { excellent: 3.3, good: 2.2, fair: 1.6, poor: 1.1 },
  irrigation: { excellent: 7.5, good: 5.0, fair: 3.75, poor: 2.5 },
};

export const PRECIPITATION_OPTIONS: readonly {
  id: PrecipitationZoneId;
  label: string;
}[] = [
  { id: 'p250_350', label: '250–350 mm' },
  { id: 'p350_450', label: '350–450 mm' },
  { id: 'p450_550', label: '450–550 mm' },
  { id: 'p550_650', label: '550–650 mm' },
  { id: 'irrigation', label: 'Irrigation' },
];

export const PASTURE_CONDITION_OPTIONS: readonly {
  id: PastureConditionId;
  label: string;
}[] = [
  { id: 'excellent', label: 'Excellent' },
  { id: 'good', label: 'Good' },
  { id: 'fair', label: 'Fair' },
  { id: 'poor', label: 'Poor' },
];

/** Animal units verified against Omni cattle-per-acre defaults (1 ac scenario). */
export const CATTLE_TYPES: readonly {
  id: CattleTypeId;
  label: string;
  animalUnits: number | null;
}[] = [
  {
    id: 'cow_1000',
    label: 'Cow, 1000 lbs with calf to 4 months',
    animalUnits: 1,
  },
  {
    id: 'cow_1300',
    label: 'Cow, 1300 lbs with calf to 4 months',
    animalUnits: 1.3,
  },
  {
    id: 'cow_1400',
    label: 'Cow, 1400 lbs with calf to 4 months',
    animalUnits: 1.4,
  },
  {
    id: 'cow_1500',
    label: 'Cow, 1500 lbs with calf to 4 months',
    animalUnits: 1.5,
  },
  { id: 'yearling', label: 'Yearling steer', animalUnits: 0.85 },
  { id: 'heifer_700', label: 'Heifers, 700 lbs', animalUnits: 0.8 },
  { id: 'bull_1700', label: 'Bulls, mature (1700 lbs)', animalUnits: 1.7 },
  { id: 'custom', label: 'Custom', animalUnits: null },
];

/** NRCS Animal Unit Month forage mass (lb). */
export const LB_PER_AUM = 915;
export const KG_PER_LB = 0.45359237;
/** Omni display kg/ac for 0.8 AUM/ac (Good, 350–450 mm). */
export const KG_PER_AUM_DISPLAY = 335.66 / 0.8;
