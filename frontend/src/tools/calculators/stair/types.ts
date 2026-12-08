/**
 * Stair Calculator — basic + comprehensive geometry (rise, run, stringer, angle).
 */

export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';
export type RunMode = 'one-run' | 'total-run';
export type RiseMode = 'fixed-rise' | 'fixed-steps';
export type TreadMode = 'no-tread' | 'has-tread';
export type HeadroomMode = 'none' | 'restricted';
export type MountMode = 'standard' | 'flush';
export type StairPanel = 'basic' | 'comprehensive';

export interface StairInput {
  panel: StairPanel;
  // Shared / basic
  runMode: RunMode;
  oneRun: string;
  oneRunUnit: LengthUnit;
  totalRun: string;
  totalRunUnit: LengthUnit;
  totalRise: string;
  totalRiseUnit: LengthUnit;
  // Comprehensive
  riseMode: RiseMode;
  fixedRise: string;
  fixedRiseUnit: LengthUnit;
  fixedSteps: string;
  treadMode: TreadMode;
  treadDepth: string;
  treadDepthUnit: LengthUnit;
  headroomMode: HeadroomMode;
  headroom: string;
  headroomUnit: LengthUnit;
  floorThickness: string;
  floorThicknessUnit: LengthUnit;
  mountMode: MountMode;
}

export interface StairResult {
  panel: StairPanel;
  riserCount: number;
  treadCount: number;
  individualRiseMm: number;
  individualRunMm: number;
  totalRiseMm: number;
  totalRunMm: number;
  stringerLengthMm: number;
  angleDegrees: number;
  riseMode?: RiseMode;
  targetRiseMm?: number | null;
  treadMode?: TreadMode;
  treadDepthMm?: number | null;
  headroomMode?: HeadroomMode;
  headroomMm?: number | null;
  floorThicknessMm?: number | null;
  estimatedOpeningMm?: number | null;
  mountMode?: MountMode;
  displayUnit: LengthUnit;
  formulaText: string;
  summaryText: string;
  assumptionsNote: string;
}

export interface StairFieldErrors {
  form?: string;
  oneRun?: string;
  totalRun?: string;
  totalRise?: string;
  fixedRise?: string;
  fixedSteps?: string;
  treadDepth?: string;
  headroom?: string;
  floorThickness?: string;
}

/** Comfortable default riser used when Basic mode auto-picks riser count (~7"). */
export const IDEAL_RISER_MM = 178;

export const MODEL_NOTE =
  'Geometry uses riser count N and tread count N−1 (upper landing is the final walking surface). Stringer = √(rise² + run²). Angle = atan(rise/run).';

export const DISCLAIMER =
  'Planning estimate only. Verify local building codes and consult a qualified professional before construction. Headroom/opening figures are geometric estimates, not code compliance checks.';

export const GUIDANCE_NOTE =
  'Enter total rise and either one tread run or total horizontal run. Comprehensive mode adds fixed rise/steps, tread, headroom, and mount options.';

export const EMPTY_RESULT_MESSAGE =
  'Enter stair dimensions, then Calculate.';

export const LENGTH_UNIT_LABEL: Record<LengthUnit, string> = {
  mm: 'mm',
  cm: 'cm',
  m: 'm',
  in: 'inches',
  ft: 'feet',
};

export function createDefaultInput(): StairInput {
  return {
    panel: 'basic',
    runMode: 'one-run',
    oneRun: '25',
    oneRunUnit: 'cm',
    totalRun: '420',
    totalRunUnit: 'cm',
    totalRise: '3.5',
    totalRiseUnit: 'm',
    riseMode: 'fixed-rise',
    fixedRise: '20',
    fixedRiseUnit: 'cm',
    fixedSteps: '18',
    treadMode: 'no-tread',
    treadDepth: '25',
    treadDepthUnit: 'cm',
    headroomMode: 'none',
    headroom: '200',
    headroomUnit: 'cm',
    floorThickness: '20',
    floorThicknessUnit: 'cm',
    mountMode: 'standard',
  };
}

export function createBlankInput(): StairInput {
  return {
    ...createDefaultInput(),
    oneRun: '',
    totalRun: '',
    totalRise: '',
    fixedRise: '',
    fixedSteps: '',
    treadDepth: '',
    headroom: '',
    floorThickness: '',
  };
}

export const FRACTION_ROWS: readonly {
  sixteenths: string;
  eighths: string;
  fourths: string;
  halves: string;
  decimal: number;
}[] = [
  { sixteenths: '1/16', eighths: '', fourths: '', halves: '', decimal: 0.0625 },
  { sixteenths: '2/16', eighths: '1/8', fourths: '', halves: '', decimal: 0.125 },
  { sixteenths: '3/16', eighths: '', fourths: '', halves: '', decimal: 0.1875 },
  { sixteenths: '4/16', eighths: '2/8', fourths: '1/4', halves: '', decimal: 0.25 },
  { sixteenths: '5/16', eighths: '', fourths: '', halves: '', decimal: 0.3125 },
  { sixteenths: '6/16', eighths: '3/8', fourths: '', halves: '', decimal: 0.375 },
  { sixteenths: '7/16', eighths: '', fourths: '', halves: '', decimal: 0.4375 },
  { sixteenths: '8/16', eighths: '4/8', fourths: '2/4', halves: '1/2', decimal: 0.5 },
  { sixteenths: '9/16', eighths: '', fourths: '', halves: '', decimal: 0.5625 },
  { sixteenths: '10/16', eighths: '5/8', fourths: '', halves: '', decimal: 0.625 },
  { sixteenths: '11/16', eighths: '', fourths: '', halves: '', decimal: 0.6875 },
  { sixteenths: '12/16', eighths: '6/8', fourths: '3/4', halves: '', decimal: 0.75 },
  { sixteenths: '13/16', eighths: '', fourths: '', halves: '', decimal: 0.8125 },
  { sixteenths: '14/16', eighths: '7/8', fourths: '', halves: '', decimal: 0.875 },
  { sixteenths: '15/16', eighths: '', fourths: '', halves: '', decimal: 0.9375 },
  { sixteenths: '16/16', eighths: '8/8', fourths: '4/4', halves: '2/2', decimal: 1 },
];
