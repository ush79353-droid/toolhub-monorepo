/** DUDIT (Drug Use Disorders Identification Test) — educational screen. */

export type Sex = 'female' | 'male';
export type DuditFreq = 0 | 1 | 2 | 3 | 4;
export type DuditBinary = 0 | 2 | 4;

export interface DuditInput {
  sex: Sex;
  /** Items 1–9; null = unanswered (Select). */
  q1: DuditFreq | null;
  q2: DuditFreq | null;
  q3: DuditFreq | null;
  q4: DuditFreq | null;
  q5: DuditFreq | null;
  q6: DuditFreq | null;
  q7: DuditFreq | null;
  q8: DuditFreq | null;
  q9: DuditFreq | null;
  q10: DuditBinary | null;
  q11: DuditBinary | null;
}

export interface DuditResult {
  total: number;
  interpretation: string;
  disclaimer: string;
  sourceNote: string;
}

export type DuditFieldErrors = {
  form?: string;
  q1?: string;
  q2?: string;
  q3?: string;
  q4?: string;
  q5?: string;
  q6?: string;
  q7?: string;
  q8?: string;
  q9?: string;
  q10?: string;
  q11?: string;
};

export const FREQ_OPTIONS: { value: DuditFreq; label: string }[] = [
  { value: 0, label: 'Never' },
  { value: 1, label: 'Once a month or less often' },
  { value: 2, label: '2–4 times a month' },
  { value: 3, label: '2–3 times a week' },
  { value: 4, label: '4 times a week or more often' },
];

export const BINARY_OPTIONS: { value: DuditBinary; label: string }[] = [
  { value: 0, label: 'No' },
  { value: 2, label: 'Yes, but not in the past year' },
  { value: 4, label: 'Yes, in the past year' },
];

export const ITEM_LABELS: Record<
  'q1' | 'q2' | 'q3' | 'q4' | 'q5' | 'q6' | 'q7' | 'q8' | 'q9' | 'q10' | 'q11',
  string
> = {
  q1: 'How often do you use drugs other than alcohol?',
  q2: 'Do you use more than one type of drug on the same occasion?',
  q3: 'How many times do you take drugs on a typical day when you use drugs?',
  q4: 'How often are you influenced heavily by drugs?',
  q5: 'Over the past year, have you felt that your longing for drugs was so strong that you could not resist it?',
  q6: 'Has it happened, over the past year, that you have not been able to stop taking drugs once you started?',
  q7: 'How often over the past year have you taken drugs and then neglected to do something you should have done?',
  q8: 'How often over the past year have you needed to take a drug the morning after heavy drug use the day before?',
  q9: 'How often over the past year have you had guilt feelings or a bad conscience because you used drugs?',
  q10: 'Have you or anyone else been hurt (mentally or physically) because you used drugs?',
  q11: 'Has a relative or a friend, a doctor or a nurse, or anyone else, been worried about your drug use or said that you should stop using drugs?',
};

export function createDefaultInput(): DuditInput {
  return {
    sex: 'female',
    q1: null,
    q2: null,
    q3: null,
    q4: null,
    q5: null,
    q6: null,
    q7: null,
    q8: null,
    q9: null,
    q10: null,
    q11: null,
  };
}

export function createEmptyInput(): DuditInput {
  return createDefaultInput();
}

export function inputsEqual(a: DuditInput, b: DuditInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
