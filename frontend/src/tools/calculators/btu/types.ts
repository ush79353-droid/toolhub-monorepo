/**
 * BTU Calculator — AC sizing + general heating/cooling estimate.
 */

export type AreaUnit = 'sqm' | 'sqft';
export type LengthUnit = 'm' | 'ft';
export type TempDiffUnit = 'c' | 'f';

export type AcRoomType =
  | 'bedroom'
  | 'living'
  | 'kitchen'
  | 'office'
  | 'dining'
  | 'other';

export type AcInsulation = 'poor' | 'average' | 'good' | 'excellent';
export type AcSunExposure = 'low' | 'average' | 'high';
export type AcClimate = 'cold' | 'moderate' | 'hot' | 'very-hot';

export type GeneralInsulation = 'poor' | 'normal' | 'good' | 'excellent';

export interface AcBtuInput {
  size: string;
  sizeUnit: AreaUnit;
  ceilingHeight: string;
  ceilingUnit: LengthUnit;
  people: string;
  roomType: AcRoomType;
  insulation: AcInsulation;
  sunExposure: AcSunExposure;
  climate: AcClimate;
}

export interface GeneralBtuInput {
  width: string;
  length: string;
  ceilingHeight: string;
  lengthUnit: LengthUnit;
  insulation: GeneralInsulation;
  tempDiff: string;
  tempUnit: TempDiffUnit;
}

export interface BtuCalculatorInput {
  ac: AcBtuInput;
  general: GeneralBtuInput;
}

export interface AcBtuResult {
  areaSqFt: number;
  ceilingFt: number;
  people: number;
  roomType: AcRoomType;
  insulation: AcInsulation;
  sunExposure: AcSunExposure;
  climate: AcClimate;
  baseBtu: number;
  heightFactor: number;
  adjustedBaseBtu: number;
  occupancyBtu: number;
  insulationFactor: number;
  sunFactor: number;
  climateFactor: number;
  roomTypeFactor: number;
  rawBtu: number;
  estimatedBtuPerHour: number;
  summaryText: string;
  explanation: string;
}

export interface GeneralBtuResult {
  widthM: number;
  lengthM: number;
  ceilingM: number;
  volumeM3: number;
  tempDiffC: number;
  insulation: GeneralInsulation;
  thermalCoefficient: number;
  watts: number;
  rawBtuPerHour: number;
  estimatedBtuPerHour: number;
  summaryText: string;
  explanation: string;
}

export interface BtuFieldErrors {
  form?: string;
  acSize?: string;
  acCeiling?: string;
  acPeople?: string;
  genWidth?: string;
  genLength?: string;
  genCeiling?: string;
  genTempDiff?: string;
}

export const MODEL_NOTE =
  'Simplified preliminary BTU estimates only. Not ACCA Manual J or a licensed HVAC load calculation.';

export const DISCLAIMER =
  'Actual heating and cooling needs vary with windows, orientation, envelope, appliances, ventilation, and local climate. Use as a starting guide.';

export const GUIDANCE_NOTE =
  'Two independent estimators: room AC sizing (area × factors) and a general volume × temperature-difference thermal load.';

export function createDefaultAcInput(): AcBtuInput {
  return {
    size: '18',
    sizeUnit: 'sqm',
    ceilingHeight: '3',
    ceilingUnit: 'm',
    people: '2',
    roomType: 'bedroom',
    insulation: 'average',
    sunExposure: 'average',
    climate: 'moderate',
  };
}

export function createDefaultGeneralInput(): GeneralBtuInput {
  return {
    width: '5',
    length: '5',
    ceilingHeight: '3',
    lengthUnit: 'm',
    insulation: 'normal',
    tempDiff: '25',
    tempUnit: 'c',
  };
}

export function createDefaultInput(): BtuCalculatorInput {
  return {
    ac: createDefaultAcInput(),
    general: createDefaultGeneralInput(),
  };
}

export function createEmptyInput(): BtuCalculatorInput {
  return createDefaultInput();
}

export function createBlankAcInput(): AcBtuInput {
  return {
    ...createDefaultAcInput(),
    size: '',
    ceilingHeight: '',
    people: '',
  };
}

export function createBlankGeneralInput(): GeneralBtuInput {
  return {
    ...createDefaultGeneralInput(),
    width: '',
    length: '',
    ceilingHeight: '',
    tempDiff: '',
  };
}
