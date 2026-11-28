/** Modified Finnegan NAS scoring — educational single-assessment sum. */

export type CryChoice = 'normal' | 'excessive' | 'continuous';
export type SleepChoice = 'normal' | 'lt3h' | 'lt2h' | 'lt1h';
export type MoroChoice = 'normal' | 'hyperactive' | 'markedly';
export type TremorChoice =
  | 'none'
  | 'mildDisturbed'
  | 'modSevDisturbed'
  | 'mildUndisturbed'
  | 'modSevUndisturbed';
export type TempChoice = 'normal' | 'elevated' | 'high';
export type RespChoice = 'normal' | 'gt60' | 'gt60Retractions';
export type StoolChoice = 'normal' | 'loose' | 'watery';

export interface FinneganInput {
  cry: CryChoice;
  sleep: SleepChoice;
  moro: MoroChoice;
  tremors: TremorChoice;
  increasedTone: boolean;
  excoriations: boolean;
  myoclonicJerks: boolean;
  generalizedConvulsions: boolean;
  temperature: TempChoice;
  respiration: RespChoice;
  sweating: boolean;
  yawning: boolean;
  mottling: boolean;
  nasalStuffiness: boolean;
  sneezing: boolean;
  nasalFlaring: boolean;
  excessiveSucking: boolean;
  poorFeeding: boolean;
  regurgitation: boolean;
  projectileVomiting: boolean;
  stools: StoolChoice;
}

export interface FinneganResult {
  totalScore: number;
  interpretationNote: string;
  disclaimer: string;
  sourceNote: string;
}

export type FinneganFieldErrors = Record<string, never>;

export function createDefaultInput(): FinneganInput {
  return {
    cry: 'normal',
    sleep: 'normal',
    moro: 'normal',
    tremors: 'none',
    increasedTone: false,
    excoriations: false,
    myoclonicJerks: false,
    generalizedConvulsions: false,
    temperature: 'normal',
    respiration: 'normal',
    sweating: false,
    yawning: false,
    mottling: false,
    nasalStuffiness: false,
    sneezing: false,
    nasalFlaring: false,
    excessiveSucking: false,
    poorFeeding: false,
    regurgitation: false,
    projectileVomiting: false,
    stools: 'normal',
  };
}

export function createEmptyInput(): FinneganInput {
  return createDefaultInput();
}

export function inputsEqual(a: FinneganInput, b: FinneganInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
