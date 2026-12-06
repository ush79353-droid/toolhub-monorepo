import type { AgeBand } from './scoring-tables';

export type Sex = 'male' | 'female';

export interface ApftInput {
  sex: Sex;
  ageYears: string;
  pushUps: string;
  sitUps: string;
  runMin: string;
  runSec: string;
}

export interface ApftEventScore {
  key: 'pushUps' | 'sitUps' | 'run';
  label: string;
  points: number;
  passed: boolean;
}

export interface ApftResult {
  total: number;
  events: ApftEventScore[];
  allEventsPassed: boolean;
  passed: boolean;
  ageBand: AgeBand;
  standardsLabel: string;
  disclaimer: string;
}

export type ApftFieldErrors = {
  form?: string;
  ageYears?: string;
  pushUps?: string;
  sitUps?: string;
  run?: string;
};

export function createDefaultInput(): ApftInput {
  return {
    sex: 'male',
    ageYears: '',
    pushUps: '',
    sitUps: '',
    runMin: '',
    runSec: '',
  };
}

export function createEmptyInput(): ApftInput {
  return createDefaultInput();
}

export function inputsEqual(a: ApftInput, b: ApftInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}