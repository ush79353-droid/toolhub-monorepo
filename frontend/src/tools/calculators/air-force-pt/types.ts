import type { AgeBand, Sex } from './scoring-tables';

export type CircUnit = 'cm' | 'in';
export type AerobicMode = 'run' | 'walk';

export interface AfptInput {
  ageBand: AgeBand;
  sex: Sex;
  circumference: string;
  circUnit: CircUnit;
  pushUps: string;
  sitUps: string;
  aerobic: AerobicMode;
  runMin: string;
  runSec: string;
  /** Midpoint age years for VO2 walk formula (band representative). */
  walkWeightLb: string;
  walkHr: string;
  walkMin: string;
  walkSec: string;
}

export interface AfptResult {
  composite: number;
  bodyComposition: number;
  pushUps: number;
  sitUps: number;
  aerobicPoints: number;
  aerobicLabel: string;
  category: 'Excellent' | 'Satisfactory' | 'Unsatisfactory';
  componentsMet: boolean;
  passed: boolean;
  standardsLabel: string;
  disclaimer: string;
  walkVo2?: number;
}

export type AfptFieldErrors = {
  circumference?: string;
  pushUps?: string;
  sitUps?: string;
  run?: string;
  walk?: string;
};

export function createDefaultInput(): AfptInput {
  return {
    ageBand: '<30',
    sex: 'male',
    circumference: '',
    circUnit: 'cm',
    pushUps: '',
    sitUps: '',
    aerobic: 'run',
    runMin: '',
    runSec: '',
    walkWeightLb: '',
    walkHr: '',
    walkMin: '',
    walkSec: '',
  };
}

export function createEmptyInput(): AfptInput {
  return createDefaultInput();
}

export function inputsEqual(a: AfptInput, b: AfptInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
