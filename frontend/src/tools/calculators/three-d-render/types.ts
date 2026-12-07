/**
 * 3D Render Calculator — dual mode render-time / machine estimation.
 */

export type RenderMode = 'total-time' | 'machines-needed';

export type TimeUnit = 'seconds' | 'minutes' | 'hours' | 'days';

export const TIME_UNITS: readonly {
  id: TimeUnit;
  label: string;
  short: string;
}[] = [
  { id: 'seconds', label: 'Seconds', short: 's' },
  { id: 'minutes', label: 'Minutes', short: 'min' },
  { id: 'hours', label: 'Hours', short: 'h' },
  { id: 'days', label: 'Days', short: 'd' },
];

export const MODE_OPTIONS: readonly {
  id: RenderMode;
  label: string;
}[] = [
  { id: 'total-time', label: 'Total render time' },
  { id: 'machines-needed', label: 'Number of machines needed' },
];

export type DeadlineStatus =
  | 'achievable'
  | 'at-risk'
  | 'not-achievable'
  | 'n/a';

export const MODEL_NOTE =
  'Assumes frames are independently distributable across identical machines. Real farms differ by hardware, queue complexity, queue, and queue.';

export const DISCLAIMER =
  'Planning estimate only. Electricity figures are approximate and are not a utility bill. Historical studio anecdotes in the guide are illustrative, not verified production telemetry.';

export const GUIDANCE_NOTE =
  'Choose what to solve for, enter time per frame and frame count, then review duration, machine needs, animation summary, and optional electricity cost.';

export const SECONDS_PER: Record<TimeUnit, number> = {
  seconds: 1,
  minutes: 60,
  hours: 3_600,
  days: 86_400,
};

/** Soft ceiling to keep math finite in the browser. */
export const MAX_FRAMES = 50_000_000;
export const MAX_MACHINES = 1_000_000;

export interface ThreeDRenderInput {
  mode: RenderMode;
  timePerFrame: string;
  timeUnit: TimeUnit;
  frames: string;
  machines: string;
  /** datetime-local string YYYY-MM-DDTHH:mm */
  startTime: string;
  finishTime: string;
  resultTimeUnit: TimeUnit;
  /** Electricity section (optional; does not block main calc). */
  powerWatts: string;
  electricityPrice: string;
  utilizationPercent: string;
  summaryOpen: boolean;
  electricityOpen: boolean;
}

export interface FrameDistribution {
  machinesWithExtra: number;
  framesHigh: number;
  machinesBase: number;
  framesBase: number;
  maxFramesPerMachine: number;
  completionSeconds: number;
}

export interface ElectricityResult {
  powerPerMachineW: number;
  machineCount: number;
  combinedPowerKw: number;
  operatingHours: number;
  utilizationPercent: number;
  energyKwh: number;
  pricePerKwh: number;
  estimatedCost: number;
}

export interface ThreeDRenderResult {
  mode: RenderMode;
  timePerFrameSeconds: number;
  timePerFrameDisplay: number;
  timeUnit: TimeUnit;
  frames: number;
  machinesUsed: number;
  workloadSeconds: number;
  totalRenderSeconds: number;
  totalRenderDisplay: number;
  resultTimeUnit: TimeUnit;
  humanDuration: string;
  availableSeconds: number | null;
  requiredMachines: number | null;
  maxTimePerFrameSeconds: number | null;
  distribution: FrameDistribution;
  startMs: number | null;
  finishMs: number | null;
  completionMs: number | null;
  deadlineStatus: DeadlineStatus;
  electricity: ElectricityResult | null;
  summaryText: string;
}

export interface ThreeDRenderFieldErrors {
  form?: string;
  timePerFrame?: string;
  frames?: string;
  machines?: string;
  startTime?: string;
  finishTime?: string;
  powerWatts?: string;
  electricityPrice?: string;
  utilizationPercent?: string;
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

/** Local datetime-local value from a Date. */
export function toDatetimeLocalValue(d: Date): string {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}T${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

export function createDefaultInput(): ThreeDRenderInput {
  const start = new Date();
  start.setSeconds(0, 0);
  const finish = new Date(start.getTime() + 10 * 3_600_000);
  return {
    mode: 'total-time',
    timePerFrame: '10',
    timeUnit: 'minutes',
    frames: '600',
    machines: '5',
    startTime: toDatetimeLocalValue(start),
    finishTime: toDatetimeLocalValue(finish),
    resultTimeUnit: 'hours',
    powerWatts: '500',
    electricityPrice: '0.20',
    utilizationPercent: '100',
    summaryOpen: false,
    electricityOpen: false,
  };
}

export function createEmptyInput(): ThreeDRenderInput {
  return createDefaultInput();
}

export function createBlankInput(): ThreeDRenderInput {
  const start = new Date();
  start.setSeconds(0, 0);
  const finish = new Date(start.getTime() + 10 * 3_600_000);
  return {
    mode: 'total-time',
    timePerFrame: '',
    timeUnit: 'minutes',
    frames: '',
    machines: '1',
    startTime: toDatetimeLocalValue(start),
    finishTime: toDatetimeLocalValue(finish),
    resultTimeUnit: 'hours',
    powerWatts: '',
    electricityPrice: '',
    utilizationPercent: '100',
    summaryOpen: false,
    electricityOpen: false,
  };
}
