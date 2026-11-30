/**
 * Bed Size Calculator — regional mattress recommendations from height + comfort.
 * Internal length unit: centimeters. Nominal retail sizes; not manufacturer guarantees.
 */

export type LengthUnit = 'cm' | 'm' | 'in' | 'ft';

export type BedRegion =
  | 'north-america'
  | 'europe'
  | 'united-kingdom'
  | 'australia'
  | 'custom';

export type SleeperCount = 1 | 2;

export type LegroomPreset = 'compact' | 'standard' | 'extra' | 'custom';

export type WidthPreference =
  | 'space-saving'
  | 'standard'
  | 'spacious'
  | 'extra-spacious';

export const LENGTH_UNIT_LABELS: Record<LengthUnit, string> = {
  cm: 'cm',
  m: 'm',
  in: 'in',
  ft: 'ft',
};

export const LENGTH_UNITS: readonly LengthUnit[] = ['cm', 'm', 'in', 'ft'];

export const REGION_LABELS: Record<BedRegion, string> = {
  'north-america': 'North America (USA/Canada)',
  europe: 'Europe',
  'united-kingdom': 'United Kingdom',
  australia: 'Australia',
  custom: 'Custom dimensions',
};

export const LEGROOM_LABELS: Record<LegroomPreset, string> = {
  compact: 'Compact (10 cm)',
  standard: 'Standard comfort (15 cm)',
  extra: 'Extra legroom (20 cm)',
  custom: 'Custom clearance',
};

export const LEGROOM_CM: Record<Exclude<LegroomPreset, 'custom'>, number> = {
  compact: 10,
  standard: 15,
  extra: 20,
};

export const WIDTH_PREF_LABELS: Record<WidthPreference, string> = {
  'space-saving': 'Space saving',
  standard: 'Standard',
  spacious: 'Spacious',
  'extra-spacious': 'Extra spacious',
};

/** Target mattress width (cm) by preference × sleeper count — illustrative. */
export const WIDTH_TARGET_CM: Record<
  WidthPreference,
  Record<SleeperCount, number>
> = {
  'space-saving': { 1: 90, 2: 135 },
  standard: { 1: 100, 2: 152 },
  spacious: { 1: 135, 2: 183 },
  'extra-spacious': { 1: 152, 2: 200 },
};

export const DEFAULT_HEIGHT_CM = 180;
export const DEFAULT_WALKING_CLEARANCE_CM = 60;
export const DEFAULT_FRAME_EXTRA_CM = 5;

export interface BedSize {
  id: string;
  name: string;
  region: BedRegion;
  widthCm: number;
  lengthCm: number;
  specialty?: boolean;
  suitableForAdults: boolean;
}

export interface BedSizeInput {
  region: BedRegion;
  heightUnit: LengthUnit;
  sleeperHeight: string;
  sleeperCount: SleeperCount;
  secondSleeperHeight: string;
  legroomPreset: LegroomPreset;
  customLegroomCm: string;
  widthPreference: WidthPreference;
  showRoomFit: boolean;
  roomUnit: LengthUnit;
  roomWidth: string;
  roomLength: string;
  frameExtraWidth: string;
  frameExtraLength: string;
  walkingClearance: string;
  rotateBed: boolean;
  showCompare: boolean;
  compareBedId: string;
  customWidth: string;
  customLength: string;
  customName: string;
}

export type RoomFitStatus =
  | 'fits-with-clearance'
  | 'fits-geometry-only'
  | 'fits-reduced-clearance'
  | 'does-not-fit'
  | null;

export interface BedSizeResult {
  region: BedRegion;
  heightUnit: LengthUnit;
  sleeperCount: SleeperCount;
  primaryHeightCm: number;
  secondHeightCm: number | null;
  effectiveHeightCm: number;
  extraLegroomCm: number;
  minimumLengthCm: number;
  widthPreference: WidthPreference;
  targetWidthCm: number;
  recommended: BedSize | null;
  alternatives: BedSize[];
  widthPerSleeperCm: number | null;
  mattressAreaM2: number | null;
  mattressAreaIn2: number | null;
  compareBed: BedSize | null;
  compareDiff: {
    widthCm: number;
    lengthCm: number;
    areaM2: number;
    areaIn2: number;
  } | null;
  roomFitStatus: RoomFitStatus;
  roomFitDetail: string | null;
  explanation: string;
  warnings: string[];
  formulaSteps: string[];
}

export type BedSizeFieldErrors = {
  sleeperHeight?: string;
  secondSleeperHeight?: string;
  customLegroomCm?: string;
  roomWidth?: string;
  roomLength?: string;
  frameExtraWidth?: string;
  frameExtraLength?: string;
  walkingClearance?: string;
  customWidth?: string;
  customLength?: string;
  form?: string;
};

export function createEmptyInput(): BedSizeInput {
  return {
    region: 'north-america',
    heightUnit: 'cm',
    sleeperHeight: String(DEFAULT_HEIGHT_CM),
    sleeperCount: 1,
    secondSleeperHeight: '',
    legroomPreset: 'standard',
    customLegroomCm: '',
    widthPreference: 'standard',
    showRoomFit: false,
    roomUnit: 'cm',
    roomWidth: '',
    roomLength: '',
    frameExtraWidth: String(DEFAULT_FRAME_EXTRA_CM),
    frameExtraLength: String(DEFAULT_FRAME_EXTRA_CM),
    walkingClearance: String(DEFAULT_WALKING_CLEARANCE_CM),
    rotateBed: false,
    showCompare: false,
    compareBedId: '',
    customWidth: '',
    customLength: '',
    customName: 'Custom mattress',
  };
}

export function createBlankInput(): BedSizeInput {
  return {
    ...createEmptyInput(),
    sleeperHeight: '',
    secondSleeperHeight: '',
    customLegroomCm: '',
    roomWidth: '',
    roomLength: '',
    frameExtraWidth: '',
    frameExtraLength: '',
    walkingClearance: '',
    customWidth: '',
    customLength: '',
  };
}
