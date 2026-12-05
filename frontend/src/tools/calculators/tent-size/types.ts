/**
 * Tent Size Calculator — planning estimates for event tent floor area.
 * Not a certified floor plan, occupancy permit, or rental inventory guarantee.
 */

export type SeatingArrangement =
  | 'theater'
  | 'banquet'
  | 'cocktail'
  | 'classroom'
  | 'conference'
  | 'rectangular-dining'
  | 'custom';

export type AreaUnit = 'sqft' | 'sqm';
export type LengthUnit = 'ft' | 'm';
export type DanceFloorMode = 'dancers' | 'dimensions';

export const SQFT_PER_SQM = 10.76391041671;
export const FT_PER_M = 1 / 0.3048;
export const M_PER_FT = 0.3048;
export const SQM_PER_SQFT = 0.09290304;

export const DEFAULT_AREA_PER_GUEST_SQFT: Record<
  Exclude<SeatingArrangement, 'custom'>,
  number
> = {
  theater: 8,
  cocktail: 7,
  banquet: 12,
  classroom: 15,
  conference: 20,
  'rectangular-dining': 10,
};

export interface TentCatalogEntry {
  widthFt: number;
  lengthFt: number;
  areaSqFt: number;
  label: string;
}

/** Example catalog — not guaranteed rental inventory. */
export const EXAMPLE_TENT_CATALOG: readonly TentCatalogEntry[] = [
  { widthFt: 10, lengthFt: 10, areaSqFt: 100, label: '10 × 10 ft' },
  { widthFt: 10, lengthFt: 20, areaSqFt: 200, label: '10 × 20 ft' },
  { widthFt: 20, lengthFt: 20, areaSqFt: 400, label: '20 × 20 ft' },
  { widthFt: 20, lengthFt: 30, areaSqFt: 600, label: '20 × 30 ft' },
  { widthFt: 20, lengthFt: 40, areaSqFt: 800, label: '20 × 40 ft' },
  { widthFt: 30, lengthFt: 30, areaSqFt: 900, label: '30 × 30 ft' },
  { widthFt: 30, lengthFt: 40, areaSqFt: 1200, label: '30 × 40 ft' },
  { widthFt: 30, lengthFt: 50, areaSqFt: 1500, label: '30 × 50 ft' },
  { widthFt: 40, lengthFt: 40, areaSqFt: 1600, label: '40 × 40 ft' },
  { widthFt: 40, lengthFt: 60, areaSqFt: 2400, label: '40 × 60 ft' },
  { widthFt: 40, lengthFt: 80, areaSqFt: 3200, label: '40 × 80 ft' },
  { widthFt: 40, lengthFt: 100, areaSqFt: 4000, label: '40 × 100 ft' },
];

export const MODEL_NOTE =
  'Planning estimates only. Area-per-guest and service footprints are editable assumptions—not venue standards. Poles, aisles, accessibility, fire exits, and local occupancy rules can reduce usable area. Confirm final layout with a qualified tent rental or event professional.';

export const DISCLAIMER =
  'Independent Omega Calculators tool. Not a building permit, fire-code analysis, or inventory guarantee.';

export interface TentSizeInput {
  seatingOpen: boolean;
  serviceOpen: boolean;
  extrasOpen: boolean;
  advancedOpen: boolean;

  seating: SeatingArrangement;
  guests: string;
  customAreaPerGuest: string;
  areaUnit: AreaUnit;
  overrideAreaPerGuest: boolean;
  overrideAreaPerGuestValue: string;

  bars: string;
  buffets: string;
  waiterStations: string;
  areaPerBar: string;
  areaPerBuffet: string;
  areaPerWaiter: string;

  needDanceFloor: boolean;
  danceFloorMode: DanceFloorMode;
  dancers: string;
  areaPerDancer: string;
  danceLength: string;
  danceWidth: string;
  danceLengthUnit: LengthUnit;

  needStage: boolean;
  stageLength: string;
  stageWidth: string;
  stageLengthUnit: LengthUnit;

  needDj: boolean;
  djLength: string;
  djWidth: string;
  djLengthUnit: LengthUnit;

  needPhoto: boolean;
  photoLength: string;
  photoWidth: string;
  photoLengthUnit: LengthUnit;

  needEntrance: boolean;
  entranceArea: string;
  entranceAreaUnit: AreaUnit;

  needEquipment: boolean;
  equipmentArea: string;
  equipmentAreaUnit: AreaUnit;

  needCustom: boolean;
  customSpaceName: string;
  customSpaceArea: string;
  customSpaceAreaUnit: AreaUnit;

  contingencyPercent: string;
  displayUnit: AreaUnit;
}

export interface TentRecommendation {
  widthFt: number;
  lengthFt: number;
  areaSqFt: number;
  label: string;
  unusedSqFt: number;
}

export interface TentSizeResult {
  guests: number;
  seating: SeatingArrangement;
  areaPerGuestSqFt: number;
  guestAreaSqFt: number;
  barAreaSqFt: number;
  buffetAreaSqFt: number;
  waiterAreaSqFt: number;
  serviceAreaSqFt: number;
  danceFloorSqFt: number;
  stageSqFt: number;
  djBoothSqFt: number;
  photoBoothSqFt: number;
  entranceSqFt: number;
  equipmentSqFt: number;
  customAreaSqFt: number;
  additionalAreaSqFt: number;
  subtotalSqFt: number;
  contingencyPercent: number;
  contingencyAreaSqFt: number;
  totalRequiredSqFt: number;
  totalRequiredSqM: number;
  recommended: TentRecommendation | null;
  alternatives: TentRecommendation[];
  customSuggestionLabel: string | null;
  displayUnit: AreaUnit;
  modelNote: string;
  disclaimer: string;
}

export type TentFieldErrors = Partial<
  Record<keyof TentSizeInput | 'general', string>
>;

export function createEmptyInput(): TentSizeInput {
  return {
    seatingOpen: true,
    serviceOpen: true,
    extrasOpen: true,
    advancedOpen: false,
    seating: 'banquet',
    guests: '50',
    customAreaPerGuest: '12',
    areaUnit: 'sqft',
    overrideAreaPerGuest: false,
    overrideAreaPerGuestValue: '12',
    bars: '0',
    buffets: '0',
    waiterStations: '0',
    areaPerBar: '100',
    areaPerBuffet: '100',
    areaPerWaiter: '20',
    needDanceFloor: false,
    danceFloorMode: 'dancers',
    dancers: '20',
    areaPerDancer: '4.5',
    danceLength: '20',
    danceWidth: '20',
    danceLengthUnit: 'ft',
    needStage: false,
    stageLength: '12',
    stageWidth: '8',
    stageLengthUnit: 'ft',
    needDj: false,
    djLength: '8',
    djWidth: '6',
    djLengthUnit: 'ft',
    needPhoto: false,
    photoLength: '8',
    photoWidth: '8',
    photoLengthUnit: 'ft',
    needEntrance: false,
    entranceArea: '100',
    entranceAreaUnit: 'sqft',
    needEquipment: false,
    equipmentArea: '50',
    equipmentAreaUnit: 'sqft',
    needCustom: false,
    customSpaceName: 'Other space',
    customSpaceArea: '50',
    customSpaceAreaUnit: 'sqft',
    contingencyPercent: '0',
    displayUnit: 'sqft',
  };
}

export function createBlankInput(): TentSizeInput {
  return {
    ...createEmptyInput(),
    guests: '',
    customAreaPerGuest: '',
    overrideAreaPerGuestValue: '',
    bars: '',
    buffets: '',
    waiterStations: '',
    areaPerBar: '',
    areaPerBuffet: '',
    areaPerWaiter: '',
    dancers: '',
    areaPerDancer: '',
    danceLength: '',
    danceWidth: '',
    stageLength: '',
    stageWidth: '',
    djLength: '',
    djWidth: '',
    photoLength: '',
    photoWidth: '',
    entranceArea: '',
    equipmentArea: '',
    customSpaceArea: '',
    contingencyPercent: '',
  };
}

export const EXAMPLE_PATCH: Partial<TentSizeInput> = {
  seating: 'banquet',
  guests: '50',
  overrideAreaPerGuest: false,
  bars: '1',
  buffets: '1',
  waiterStations: '1',
  areaPerBar: '100',
  areaPerBuffet: '100',
  areaPerWaiter: '20',
  needDanceFloor: false,
  needStage: false,
  needDj: false,
  needPhoto: false,
  needEntrance: false,
  needEquipment: false,
  needCustom: false,
  contingencyPercent: '0',
  displayUnit: 'sqft',
};
