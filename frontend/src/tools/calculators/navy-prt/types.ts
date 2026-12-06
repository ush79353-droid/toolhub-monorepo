import type { AgeBand, CardioEvent, Elevation, Sex } from './scoring-tables';

export type { AgeBand, CardioEvent, Elevation, Sex };

export interface NavyPrtInput {
  sex: Sex;
  ageYears: string;
  elevation: Elevation;
  pushUps: string;
  plankMin: string;
  plankSec: string;
  cardio: CardioEvent;
  cardioMin: string;
  cardioSec: string;
}

export interface NavyPrtEventScore {
  key: 'pushUps' | 'plank' | 'cardio';
  label: string;
  points: number;
  passed: boolean;
}

export interface NavyPrtPerformanceRank {
  category: string;
  level: string;
  label: string;
}

export interface NavyPrtResult {
  total: number;
  average: number;
  events: NavyPrtEventScore[];
  allEventsPassed: boolean;
  passed: boolean;
  performance: NavyPrtPerformanceRank;
  ageBand: AgeBand;
  elevation: Elevation;
  cardioLabel: string;
  standardsLabel: string;
  disclaimer: string;
  standardsNote: string;
}

export type NavyPrtFieldErrors = {
  form?: string;
  ageYears?: string;
  pushUps?: string;
  plank?: string;
  cardio?: string;
};

export function createDefaultInput(): NavyPrtInput {
  return {
    sex: 'male',
    ageYears: '',
    elevation: 'below5000',
    pushUps: '',
    plankMin: '',
    plankSec: '',
    cardio: 'run15Mi',
    cardioMin: '',
    cardioSec: '',
  };
}

export function createEmptyInput(): NavyPrtInput {
  return createDefaultInput();
}

export function inputsEqual(a: NavyPrtInput, b: NavyPrtInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}