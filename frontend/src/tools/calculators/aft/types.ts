import type { AgeBand, AftStandard, AlternateKind } from './scoring-tables';

export type WeightUnit = 'lb' | 'kg';
export type Sex = 'male' | 'female';

export interface AftInput {
  ageBand: AgeBand;
  standard: AftStandard;
  sex: Sex;
  deadlift: string;
  deadliftUnit: WeightUnit;
  pushUps: string;
  sdcMin: string;
  sdcSec: string;
  plankMin: string;
  plankSec: string;
  runMin: string;
  runSec: string;
  medicalAlternate: boolean;
  alternateKind: AlternateKind;
  altMin: string;
  altSec: string;
}

export interface AftEventScore {
  key: string;
  label: string;
  points: number | null;
  passed: boolean;
  detail?: string;
}

export interface AftResult {
  total: number;
  minRequired: number;
  events: AftEventScore[];
  allEventsPassed: boolean;
  standardPassed: boolean;
  standardsLabel: string;
  disclaimer: string;
}

export type AftFieldErrors = {
  form?: string;
  deadlift?: string;
  pushUps?: string;
  sdc?: string;
  plank?: string;
  run?: string;
  alternate?: string;
};

export function createDefaultInput(): AftInput {
  return {
    ageBand: '22-26',
    standard: 'general',
    sex: 'male',
    deadlift: '',
    deadliftUnit: 'lb',
    pushUps: '',
    sdcMin: '',
    sdcSec: '',
    plankMin: '',
    plankSec: '',
    runMin: '',
    runSec: '',
    medicalAlternate: false,
    alternateKind: 'walk',
    altMin: '',
    altSec: '',
  };
}

export function createEmptyInput(): AftInput {
  return createDefaultInput();
}

export function inputsEqual(a: AftInput, b: AftInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
