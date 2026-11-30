/**
 * Desk Height Calculator — sitting/standing ergonomic starting estimates.
 * Estimates use documented stature ratios; measured elbow heights override.
 */

export type HeightUnitMode = 'cm' | 'ftin';
export type DeskPosition = 'sitting' | 'standing';
export type DeskType = 'fixed' | 'adjustable' | 'sitstand';

export const POSITION_LABELS: Record<DeskPosition, string> = {
  sitting: 'Sitting',
  standing: 'Standing',
};

export const UNIT_LABELS: Record<HeightUnitMode, string> = {
  cm: 'Centimeters',
  ftin: 'Feet and inches',
};

export const DESK_TYPE_LABELS: Record<DeskType, string> = {
  fixed: 'Fixed desk',
  adjustable: 'Height-adjustable desk',
  sitstand: 'Sit-stand desk',
};

export interface DeskHeightInput {
  unitMode: HeightUnitMode;
  heightCm: string;
  heightFt: string;
  heightIn: string;
  position: DeskPosition;
  showAdvanced: boolean;
  seatedElbowCm: string;
  standingElbowCm: string;
  chairSeatCm: string;
  lowerLegCm: string;
  seatedEyeCm: string;
  standingEyeCm: string;
  keyboardThicknessCm: string;
  showDeskFit: boolean;
  deskMinCm: string;
  deskMaxCm: string;
  deskType: DeskType;
  monitorVisibleCm: string;
  viewingDistanceCm: string;
}

export interface HeightRangeCm {
  mid: number;
  low: number;
  high: number;
  source: 'measured' | 'estimated';
}

export interface DeskFitResult {
  sittingReachable: boolean | null;
  standingReachable: boolean | null;
  bothReachable: boolean | null;
  message: string;
}

export interface DeskHeightResult {
  statureCm: number;
  position: DeskPosition;
  keyboardThicknessCm: number;
  chair: HeightRangeCm | null;
  desk: HeightRangeCm;
  monitorTop: HeightRangeCm;
  elbowFloor: HeightRangeCm;
  eyeFloor: HeightRangeCm;
  footNote: string;
  postureTips: string[];
  deskFit: DeskFitResult | null;
  modelNote: string;
  explanation: string;
  formulaSteps: string[];
  warnings: string[];
}

export type DeskHeightFieldErrors = {
  form?: string;
  height?: string;
  seatedElbowCm?: string;
  standingElbowCm?: string;
  chairSeatCm?: string;
  lowerLegCm?: string;
  seatedEyeCm?: string;
  standingEyeCm?: string;
  keyboardThicknessCm?: string;
  deskMinCm?: string;
  deskMaxCm?: string;
  monitorVisibleCm?: string;
  viewingDistanceCm?: string;
};

export function createEmptyInput(): DeskHeightInput {
  return {
    unitMode: 'cm',
    heightCm: '170',
    heightFt: '5',
    heightIn: '7',
    position: 'sitting',
    showAdvanced: false,
    seatedElbowCm: '',
    standingElbowCm: '',
    chairSeatCm: '',
    lowerLegCm: '',
    seatedEyeCm: '',
    standingEyeCm: '',
    keyboardThicknessCm: '2',
    showDeskFit: false,
    deskMinCm: '65',
    deskMaxCm: '125',
    deskType: 'sitstand',
    monitorVisibleCm: '',
    viewingDistanceCm: '',
  };
}

export function createBlankInput(): DeskHeightInput {
  return {
    ...createEmptyInput(),
    heightCm: '',
    heightFt: '',
    heightIn: '',
    seatedElbowCm: '',
    standingElbowCm: '',
    chairSeatCm: '',
    lowerLegCm: '',
    seatedEyeCm: '',
    standingEyeCm: '',
    keyboardThicknessCm: '',
    deskMinCm: '',
    deskMaxCm: '',
    monitorVisibleCm: '',
    viewingDistanceCm: '',
  };
}
