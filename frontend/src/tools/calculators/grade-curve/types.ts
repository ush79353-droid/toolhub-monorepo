/**
 * Grade Curve Calculator — linear, ratio, bell, square-root + rescale options.
 */

export type CurveMethod = 'linear' | 'ratios' | 'bell' | 'sqrt';

export type RescaleOption = 'highest' | 'fixed' | 'target-mean';

export const METHOD_OPTIONS: readonly { id: CurveMethod; label: string }[] = [
  { id: 'linear', label: 'Linear rescaling' },
  { id: 'ratios', label: 'Ratios (proportional scaling)' },
  { id: 'bell', label: 'Bell curve' },
  { id: 'sqrt', label: 'Square root' },
] as const;

export const RESCALE_OPTIONS: readonly {
  id: RescaleOption;
  label: string;
}[] = [
  { id: 'highest', label: 'Adjust to highest grade' },
  { id: 'fixed', label: 'Add a fixed number of points' },
  { id: 'target-mean', label: 'Reach a target mean' },
] as const;

export const MIN_STUDENTS = 1;
export const MAX_STUDENTS = 30;
export const DEFAULT_STUDENTS = 4;

export const MODEL_NOTE =
  'Four distinct transforms: linear min–max map, proportional ratios, bell (z-score → target mean/SD), and square-root. Adjustment options configure those transforms. Results above the configured maximum are reported, not silently clamped.';

export const DISCLAIMER =
  'Educational estimate only. Confirm grading-curve policies with your instructor or institution. A bell curve is not required for every class.';

export const GUIDANCE_NOTE =
  'Choose a method and rescale option, set the highest possible grade, enter up to 30 student scores, then review original vs curved grades.';

export interface StudentRow {
  id: string;
  grade: string;
}

export interface GradeCurveInput {
  method: CurveMethod;
  rescale: RescaleOption;
  highestPossible: string;
  /** Linear: optional new minimum (default 0). */
  newMin: string;
  bonusPoints: string;
  targetMean: string;
  /** Bell curve target SD. */
  targetSd: string;
  students: StudentRow[];
}

export interface StudentResult {
  id: string;
  index: number;
  original: number;
  curved: number;
  difference: number;
  note: string | null;
}

export interface ClassStatistics {
  count: number;
  originalMean: number;
  curvedMean: number;
  originalHigh: number;
  curvedHigh: number;
  originalLow: number;
  curvedLow: number;
  originalPopulationSd: number | null;
  originalSampleSd: number | null;
}

export interface GradeCurveResult {
  method: CurveMethod;
  rescale: RescaleOption;
  highestPossible: number;
  students: StudentResult[];
  stats: ClassStatistics;
  warnings: string[];
  summaryText: string;
  explanation: string;
}

export interface GradeCurveFieldErrors {
  form?: string;
  highestPossible?: string;
  newMin?: string;
  bonusPoints?: string;
  targetMean?: string;
  targetSd?: string;
  students?: Record<string, string>;
}

let studentSeq = 0;

export function createStudentRow(grade = ''): StudentRow {
  studentSeq += 1;
  return {
    id: `stu-${Date.now()}-${studentSeq}`,
    grade,
  };
}

export function createDefaultStudents(count = DEFAULT_STUDENTS): StudentRow[] {
  return Array.from({ length: count }, () => createStudentRow(''));
}

export function createDefaultInput(): GradeCurveInput {
  return {
    method: 'linear',
    rescale: 'highest',
    highestPossible: '100',
    newMin: '0',
    bonusPoints: '10',
    targetMean: '75',
    targetSd: '10',
    students: [
      createStudentRow('65'),
      createStudentRow('72'),
      createStudentRow('80'),
      createStudentRow('90'),
    ],
  };
}

export function createEmptyInput(): GradeCurveInput {
  return createDefaultInput();
}

export function createBlankInput(): GradeCurveInput {
  return {
    method: 'linear',
    rescale: 'highest',
    highestPossible: '100',
    newMin: '0',
    bonusPoints: '',
    targetMean: '',
    targetSd: '',
    students: createDefaultStudents(DEFAULT_STUDENTS),
  };
}

/** Rescale options available for a method (all remain visible; inactive ones are disabled in UI). */
export function compatibleRescales(method: CurveMethod): readonly RescaleOption[] {
  if (method === 'bell') return ['highest', 'fixed', 'target-mean'];
  if (method === 'sqrt') return ['highest', 'fixed', 'target-mean'];
  return ['highest', 'fixed', 'target-mean'];
}
