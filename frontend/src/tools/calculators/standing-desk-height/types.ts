/**
 * Standing Desk Height Calculator — standing/sitting starting heights + MET calories.
 * Anthropometric ratio is a documented estimate (0.63), not a universal prescription.
 */

export type HeightUnit = 'cm' | 'm' | 'in' | 'ftin';
export type WeightUnit = 'kg' | 'lb';
export type TimeUnit = 'hours' | 'minutes';
export type DeskMethod = 'measured-elbow' | 'estimated';
export type CalcFocus = 'standing' | 'sitting' | 'calories';

export const STAND_ELBOW_RATIO = 0.63;
export const STANDING_MET = 1.5;
export const SITTING_MET = 1.3;
export const LB_PER_KG = 2.2046226218;
export const KG_PER_LB = 0.45359237;

export const COMPARISON_HEIGHTS_CM = [150, 160, 170, 180, 190, 200] as const;

export interface StandingDeskHeightInput {
  focus: CalcFocus;
  heightUnit: HeightUnit;
  heightValue: string;
  heightFt: string;
  heightIn: string;
  heightIncludesShoes: boolean;
  shoeHeightCm: string;
  method: DeskMethod;
  measuredElbowCm: string;
  measuredElbowUnit: HeightUnit;
  personalAdjustmentCm: string;
  seatHeightCm: string;
  seatedElbowAboveSeatCm: string;
  sittingAdjustmentCm: string;
  weightValue: string;
  weightUnit: WeightUnit;
  standingDuration: string;
  standingDurationUnit: TimeUnit;
  showSchedule: boolean;
  workdayHours: string;
  scheduleStandingHours: string;
  scheduleSittingHours: string;
  breakHours: string;
}

export interface StandingDeskHeightResult {
  focus: CalcFocus;
  statureCm: number;
  adjustedStatureCm: number;
  standingDeskCm: number;
  standingDeskIn: number;
  standingFeetInches: { feet: number; inches: number };
  standingRangeLowCm: number;
  standingRangeHighCm: number;
  standingMethod: DeskMethod;
  standingIsEstimate: boolean;
  sittingDeskCm: number | null;
  sittingRangeLowCm: number | null;
  sittingRangeHighCm: number | null;
  totalStandingKcal: number | null;
  estimatedSittingKcal: number | null;
  additionalStandingKcal: number | null;
  kcalPerHour: number | null;
  weightKg: number | null;
  hoursStanding: number | null;
  standingMet: number;
  sittingMet: number;
  schedule: {
    workdayHours: number;
    standingHours: number;
    sittingHours: number;
    breakHours: number;
    positionChanges: number;
    totalKcal: number;
    sittingOnlyKcal: number;
    differenceKcal: number;
  } | null;
  comparisonRows: { heightCm: number; deskCm: number }[];
  interpretation: string;
  tips: string[];
  modelNote: string;
}

export type StandingDeskHeightFieldErrors = Partial<
  Record<string, string> & { form?: string }
>;

export function createEmptyInput(): StandingDeskHeightInput {
  return {
    focus: 'standing',
    heightUnit: 'cm',
    heightValue: '170',
    heightFt: '5',
    heightIn: '7',
    heightIncludesShoes: true,
    shoeHeightCm: '0',
    method: 'estimated',
    measuredElbowCm: '',
    measuredElbowUnit: 'cm',
    personalAdjustmentCm: '0',
    seatHeightCm: '45',
    seatedElbowAboveSeatCm: '25',
    sittingAdjustmentCm: '0',
    weightValue: '70',
    weightUnit: 'kg',
    standingDuration: '3',
    standingDurationUnit: 'hours',
    showSchedule: false,
    workdayHours: '8',
    scheduleStandingHours: '2',
    scheduleSittingHours: '6',
    breakHours: '0',
  };
}

export function createBlankInput(): StandingDeskHeightInput {
  return {
    ...createEmptyInput(),
    heightValue: '',
    heightFt: '',
    heightIn: '',
    measuredElbowCm: '',
    weightValue: '',
    standingDuration: '',
    seatHeightCm: '',
    seatedElbowAboveSeatCm: '',
  };
}

export type ExamplePreset = {
  id: string;
  label: string;
  focus: CalcFocus;
  heightValue?: string;
  heightUnit?: HeightUnit;
  method?: DeskMethod;
  measuredElbowCm?: string;
  weightValue?: string;
  standingDuration?: string;
};

export const EXAMPLE_PRESETS: readonly ExamplePreset[] = [
  {
    id: 'ex1',
    label: '170 cm standing',
    focus: 'standing',
    heightValue: '170',
    heightUnit: 'cm',
    method: 'estimated',
  },
  {
    id: 'ex2',
    label: 'Measured elbow',
    focus: 'standing',
    heightValue: '170',
    heightUnit: 'cm',
    method: 'measured-elbow',
    measuredElbowCm: '108',
  },
  {
    id: 'ex3',
    label: '3h standing kcal',
    focus: 'calories',
    weightValue: '70',
    standingDuration: '3',
  },
];

export const MODEL_NOTE =
  'Standing starting height uses measured elbow when selected, otherwise stature × 0.63 (Omega Standing Desk v1 heuristic, aligned with common office anthropometry summaries). Not an official ISO/OSHA prescription or medical advice. Prefer measured elbow height and fine-tune for comfort.';
