/**
 * Sofa Size Calculator — dimensions, room fit, preliminary delivery checks.
 * Lengths normalized to meters internally.
 */

export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';

export type SofaType =
  | 'armchair'
  | 'loveseat'
  | 'two_seater'
  | 'three_seater'
  | 'four_seater'
  | 'sectional'
  | 'l_shaped'
  | 'chaise'
  | 'sleeper'
  | 'custom';

export type SofaConfig =
  | 'straight'
  | 'l_shaped'
  | 'corner'
  | 'modular'
  | 'custom';

export type Placement =
  | 'against_wall'
  | 'centered'
  | 'facing_tv'
  | 'facing_fireplace'
  | 'corner'
  | 'open_plan'
  | 'custom';

export type ComfortSeat = 'compact' | 'standard' | 'spacious';
export type FitLevel = 'comfortable' | 'limited' | 'does_not_fit' | 'unknown';
export type ClearanceLevel =
  | 'basic_ok'
  | 'needs_route'
  | 'obstruction'
  | 'unknown';

export const LENGTH_UNIT_LABELS: Record<LengthUnit, string> = {
  mm: 'mm',
  cm: 'cm',
  m: 'm',
  in: 'in',
  ft: 'ft',
};

export const SOFA_TYPE_LABELS: Record<SofaType, string> = {
  armchair: 'Armchair',
  loveseat: 'Loveseat',
  two_seater: 'Two-seater sofa',
  three_seater: 'Three-seater sofa',
  four_seater: 'Four-seater sofa',
  sectional: 'Sectional sofa',
  l_shaped: 'L-shaped sofa',
  chaise: 'Chaise lounge sofa',
  sleeper: 'Sleeper sofa',
  custom: 'Custom sofa',
};

export const SOFA_CONFIG_LABELS: Record<SofaConfig, string> = {
  straight: 'Straight sofa',
  l_shaped: 'L-shaped sofa',
  corner: 'Corner sofa',
  modular: 'Modular sofa',
  custom: 'Custom dimensions',
};

export const PLACEMENT_LABELS: Record<Placement, string> = {
  against_wall: 'Against the wall',
  centered: 'Centered in the room',
  facing_tv: 'Facing television',
  facing_fireplace: 'Facing fireplace',
  corner: 'Corner placement',
  open_plan: 'Open-plan layout',
  custom: 'Custom position',
};

export const COMFORT_LABELS: Record<ComfortSeat, string> = {
  compact: 'Compact seating',
  standard: 'Standard seating',
  spacious: 'Spacious seating',
};

/** Indicative starter dimensions in cm (editable; not manufacturer specs). */
export const SOFA_TYPE_DEFAULTS_CM: Record<
  SofaType,
  {
    width: number;
    depth: number;
    height: number;
    seatHeight: number;
    seatDepth: number;
    arm: number;
    seats: number;
    config: SofaConfig;
  }
> = {
  armchair: {
    width: 90,
    depth: 90,
    height: 90,
    seatHeight: 45,
    seatDepth: 55,
    arm: 15,
    seats: 1,
    config: 'straight',
  },
  loveseat: {
    width: 150,
    depth: 90,
    height: 90,
    seatHeight: 45,
    seatDepth: 55,
    arm: 15,
    seats: 2,
    config: 'straight',
  },
  two_seater: {
    width: 160,
    depth: 90,
    height: 90,
    seatHeight: 45,
    seatDepth: 55,
    arm: 15,
    seats: 2,
    config: 'straight',
  },
  three_seater: {
    width: 220,
    depth: 90,
    height: 90,
    seatHeight: 45,
    seatDepth: 55,
    arm: 15,
    seats: 3,
    config: 'straight',
  },
  four_seater: {
    width: 260,
    depth: 95,
    height: 90,
    seatHeight: 45,
    seatDepth: 58,
    arm: 15,
    seats: 4,
    config: 'straight',
  },
  sectional: {
    width: 280,
    depth: 180,
    height: 90,
    seatHeight: 45,
    seatDepth: 55,
    arm: 15,
    seats: 5,
    config: 'modular',
  },
  l_shaped: {
    width: 280,
    depth: 180,
    height: 90,
    seatHeight: 45,
    seatDepth: 55,
    arm: 15,
    seats: 5,
    config: 'l_shaped',
  },
  chaise: {
    width: 200,
    depth: 150,
    height: 90,
    seatHeight: 45,
    seatDepth: 120,
    arm: 15,
    seats: 2,
    config: 'custom',
  },
  sleeper: {
    width: 220,
    depth: 95,
    height: 95,
    seatHeight: 45,
    seatDepth: 55,
    arm: 15,
    seats: 3,
    config: 'straight',
  },
  custom: {
    width: 200,
    depth: 90,
    height: 90,
    seatHeight: 45,
    seatDepth: 55,
    arm: 15,
    seats: 3,
    config: 'custom',
  },
};

export const COMFORT_CM: Record<ComfortSeat, number> = {
  compact: 50,
  standard: 60,
  spacious: 75,
};

export interface SofaSizeInput {
  sofaType: SofaType;
  config: SofaConfig;
  unit: LengthUnit;
  overallWidth: string;
  overallDepth: string;
  overallHeight: string;
  seatHeight: string;
  seatDepth: string;
  armLeft: string;
  armRight: string;
  seats: string;
  comfort: ComfortSeat;
  personWidth: string;
  useComfortPreset: boolean;
  // L-shape modules (cm/units same as unit)
  moduleAWidth: string;
  moduleADepth: string;
  moduleBWidth: string;
  moduleBDepth: string;
  overlapWidth: string;
  overlapDepth: string;
  // Room
  showRoom: boolean;
  roomLength: string;
  roomWidth: string;
  roomHeight: string;
  wallClearance: string;
  walkingClearance: string;
  otherFurnitureArea: string;
  placement: Placement;
  rotateSofa: boolean;
  // Delivery
  showDelivery: boolean;
  doorWidth: string;
  doorHeight: string;
  doorFrameClearance: string;
  packWidth: string;
  packDepth: string;
  packHeight: string;
  removableParts: boolean;
  hallWidth: string;
  hallHeight: string;
  hallLength: string;
  stairWidth: string;
  stairHeight: string;
  landingDepth: string;
  landingWidth: string;
  elevCabinW: string;
  elevCabinD: string;
  elevCabinH: string;
  elevDoorW: string;
  elevDoorH: string;
}

export interface RoomFitResult {
  orientationA: FitLevel;
  orientationB: FitLevel;
  best: 'A' | 'B' | 'neither' | 'unknown';
  clearanceA: number;
  clearanceB: number;
  limitingNote: string;
}

export interface SofaSizeBreakdown {
  overallWidthM: number;
  overallDepthM: number;
  overallHeightM: number;
  seatHeightM: number;
  seatDepthM: number;
  armLeftM: number;
  armRightM: number;
  usableSeatWidthM: number;
  seatPerPersonM: number;
  estimatedSeats: number;
  footprintM2: number;
  footprintCm2: number;
  footprintFt2: number;
  roomAreaM2: number | null;
  coveragePercent: number | null;
  remainingAreaM2: number | null;
  roomFit: RoomFitResult | null;
  doorway: ClearanceLevel;
  hallway: ClearanceLevel;
  staircase: ClearanceLevel;
  elevator: ClearanceLevel;
  deliveryNotes: string[];
}

export interface SofaSizeResult {
  unit: LengthUnit;
  sofaType: SofaType;
  config: SofaConfig;
  breakdown: SofaSizeBreakdown;
  explanation: string;
  formulaSteps: string[];
  warnings: string[];
}

export type SofaSizeFieldErrors = {
  form?: string;
  overallWidth?: string;
  overallDepth?: string;
  overallHeight?: string;
  seatHeight?: string;
  seatDepth?: string;
  armLeft?: string;
  armRight?: string;
  seats?: string;
  personWidth?: string;
  moduleAWidth?: string;
  moduleBWidth?: string;
  roomLength?: string;
  roomWidth?: string;
  wallClearance?: string;
};

export function createEmptyInput(): SofaSizeInput {
  const d = SOFA_TYPE_DEFAULTS_CM.three_seater;
  return {
    sofaType: 'three_seater',
    config: d.config,
    unit: 'cm',
    overallWidth: String(d.width),
    overallDepth: String(d.depth),
    overallHeight: String(d.height),
    seatHeight: String(d.seatHeight),
    seatDepth: String(d.seatDepth),
    armLeft: String(d.arm),
    armRight: String(d.arm),
    seats: String(d.seats),
    comfort: 'standard',
    personWidth: String(COMFORT_CM.standard),
    useComfortPreset: true,
    moduleAWidth: '220',
    moduleADepth: '90',
    moduleBWidth: '160',
    moduleBDepth: '90',
    overlapWidth: '90',
    overlapDepth: '90',
    showRoom: true,
    roomLength: '500',
    roomWidth: '400',
    roomHeight: '270',
    wallClearance: '30',
    walkingClearance: '60',
    otherFurnitureArea: '0',
    placement: 'against_wall',
    rotateSofa: false,
    showDelivery: false,
    doorWidth: '80',
    doorHeight: '200',
    doorFrameClearance: '2',
    packWidth: '',
    packDepth: '',
    packHeight: '',
    removableParts: false,
    hallWidth: '100',
    hallHeight: '240',
    hallLength: '300',
    stairWidth: '90',
    stairHeight: '220',
    landingDepth: '120',
    landingWidth: '120',
    elevCabinW: '140',
    elevCabinD: '160',
    elevCabinH: '220',
    elevDoorW: '90',
    elevDoorH: '210',
  };
}

export function createBlankInput(): SofaSizeInput {
  return {
    ...createEmptyInput(),
    overallWidth: '',
    overallDepth: '',
    overallHeight: '',
    seatHeight: '',
    seatDepth: '',
    armLeft: '',
    armRight: '',
    seats: '',
    personWidth: '',
    roomLength: '',
    roomWidth: '',
    roomHeight: '',
  };
}
