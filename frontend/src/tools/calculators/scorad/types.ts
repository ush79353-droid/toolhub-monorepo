/** SCORAD — SCORing Atopic Dermatitis. */

export type Intensity = 0 | 1 | 2 | 3;

export interface ScoradInput {
  headNeckRaw: string;
  upperLimbsRaw: string;
  anteriorTrunkRaw: string;
  backRaw: string;
  lowerLimbsRaw: string;
  genitalsRaw: string;
  erythema: Intensity;
  edema: Intensity;
  oozing: Intensity;
  excoriation: Intensity;
  lichenification: Intensity;
  dryness: Intensity;
  pruritusRaw: string;
  sleeplessnessRaw: string;
}

export interface ScoradResult {
  scorad: number;
  areaA: number;
  intensityB: number;
  symptomsC: number;
  severity: 'mild' | 'moderate' | 'severe';
  severityLabel: string;
  formulaNote: string;
  disclaimer: string;
}

export type ScoradFieldErrors = {
  headNeckRaw?: string;
  upperLimbsRaw?: string;
  anteriorTrunkRaw?: string;
  backRaw?: string;
  lowerLimbsRaw?: string;
  genitalsRaw?: string;
  pruritusRaw?: string;
  sleeplessnessRaw?: string;
};

export function createDefaultInput(): ScoradInput {
  return {
    headNeckRaw: '0',
    upperLimbsRaw: '0',
    anteriorTrunkRaw: '0',
    backRaw: '0',
    lowerLimbsRaw: '0',
    genitalsRaw: '0',
    erythema: 0,
    edema: 0,
    oozing: 0,
    excoriation: 0,
    lichenification: 0,
    dryness: 0,
    pruritusRaw: '0',
    sleeplessnessRaw: '0',
  };
}

export function createEmptyInput(): ScoradInput {
  return createDefaultInput();
}

export function inputsEqual(a: ScoradInput, b: ScoradInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
