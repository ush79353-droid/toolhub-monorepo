/** PECARN pediatric blunt head trauma rule (Kuppermann et al.). */

export type AgeGroup = 'under2' | 'age2plus';
export type YesNo = '' | 'yes' | 'no';

export interface PecarnInput {
  ageGroup: AgeGroup;
  highRiskPresent: YesNo;
  intermediatePresent: YesNo;
}

export interface PecarnResult {
  pathway: 'high' | 'intermediate' | 'low';
  recommendation: string;
  riskNote: string;
  disclaimer: string;
  sourceNote: string;
}

export type PecarnFieldErrors = Record<string, never>;

export function createDefaultInput(): PecarnInput {
  return {
    ageGroup: 'under2',
    highRiskPresent: '',
    intermediatePresent: '',
  };
}

export function createEmptyInput(): PecarnInput {
  return createDefaultInput();
}

export function inputsEqual(a: PecarnInput, b: PecarnInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
