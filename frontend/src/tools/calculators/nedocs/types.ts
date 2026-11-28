/** Weiss NEDOCS (National ED Overcrowding Scale). */

export type TimeUnit = 'hrs' | 'min';

export interface NedocsInput {
  edBedsRaw: string;
  hospitalBedsRaw: string;
  edPatientsRaw: string;
  criticalCareRaw: string;
  admitsRaw: string;
  lastAdmitWaitRaw: string;
  lastAdmitWaitUnit: TimeUnit;
  longestWrWaitRaw: string;
  longestWrWaitUnit: TimeUnit;
}

export interface NedocsResult {
  score: number;
  bandLabel: string;
  disclaimer: string;
  sourceNote: string;
}

export type NedocsFieldErrors = {
  edBedsRaw?: string;
  hospitalBedsRaw?: string;
  edPatientsRaw?: string;
  criticalCareRaw?: string;
  admitsRaw?: string;
  lastAdmitWaitRaw?: string;
  longestWrWaitRaw?: string;
};

export function createDefaultInput(): NedocsInput {
  return {
    edBedsRaw: '',
    hospitalBedsRaw: '',
    edPatientsRaw: '',
    criticalCareRaw: '',
    admitsRaw: '',
    lastAdmitWaitRaw: '',
    lastAdmitWaitUnit: 'hrs',
    longestWrWaitRaw: '',
    longestWrWaitUnit: 'hrs',
  };
}

export function createEmptyInput(): NedocsInput {
  return createDefaultInput();
}

export function inputsEqual(a: NedocsInput, b: NedocsInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
