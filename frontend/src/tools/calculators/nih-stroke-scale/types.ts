/** NIH Stroke Scale (NIHSS) — 15 scored responses, total 0–42 when fully assessable. */

export type SelectValue = string; // '' = Select; numeric strings; 'UN' = untestable

export interface NihssInput {
  loc1a: SelectValue;
  loc1b: SelectValue;
  loc1c: SelectValue;
  gaze: SelectValue;
  visual: SelectValue;
  facial: SelectValue;
  armLeft: SelectValue;
  armRight: SelectValue;
  legLeft: SelectValue;
  legRight: SelectValue;
  ataxia: SelectValue;
  sensory: SelectValue;
  language: SelectValue;
  dysarthria: SelectValue;
  extinction: SelectValue;
}

export interface NihssResult {
  total: number;
  bandLabel: string;
  disclaimer: string;
  sourceNote: string;
}

export type NihssFieldErrors = Record<string, never>;

export function createDefaultInput(): NihssInput {
  return {
    loc1a: '',
    loc1b: '',
    loc1c: '',
    gaze: '',
    visual: '',
    facial: '',
    armLeft: '',
    armRight: '',
    legLeft: '',
    legRight: '',
    ataxia: '',
    sensory: '',
    language: '',
    dysarthria: '',
    extinction: '',
  };
}

export function createEmptyInput(): NihssInput {
  return createDefaultInput();
}

export function inputsEqual(a: NihssInput, b: NihssInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
