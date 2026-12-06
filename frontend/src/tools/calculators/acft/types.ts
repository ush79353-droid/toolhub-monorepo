import type { DemandCategory } from './scoring-tables';

export type WeightUnit = 'lb' | 'kg';
export type DistanceUnit = 'm' | 'ft';
export type CoreEvent = 'legTuck' | 'plank';

export interface AcftInput {
  demand: DemandCategory;
  coreEvent: CoreEvent;
  deadlift: string;
  deadliftUnit: WeightUnit;
  powerThrow: string;
  powerThrowUnit: DistanceUnit;
  pushUps: string;
  sdcMin: string;
  sdcSec: string;
  legTucks: string;
  plankMin: string;
  plankSec: string;
  runMin: string;
  runSec: string;
}

export interface AcftEventScore {
  key: string;
  label: string;
  points: number;
  passed: boolean;
}

export interface AcftResult {
  total: number;
  minRequired: number;
  events: AcftEventScore[];
  allEventsPassed: boolean;
  categoryPassed: boolean;
  disclaimer: string;
}

export type AcftFieldErrors = {
  form?: string;
  deadlift?: string;
  powerThrow?: string;
  pushUps?: string;
  sdc?: string;
  core?: string;
  run?: string;
};

export function createDefaultInput(): AcftInput {
  return {
    demand: 'significant',
    coreEvent: 'legTuck',
    deadlift: '',
    deadliftUnit: 'lb',
    powerThrow: '',
    powerThrowUnit: 'm',
    pushUps: '',
    sdcMin: '',
    sdcSec: '',
    legTucks: '',
    plankMin: '',
    plankSec: '',
    runMin: '',
    runSec: '',
  };
}

export function createEmptyInput(): AcftInput {
  return createDefaultInput();
}

export function inputsEqual(a: AcftInput, b: AcftInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
