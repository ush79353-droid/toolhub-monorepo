export const BALANCE_FIELDS = [
  'sittingBalance',
  'risesFromChair',
  'attemptsToArise',
  'immediateStanding',
  'standingBalance',
  'nudged',
  'eyesClosed',
  'turningSteps',
  'turningSteadiness',
  'sittingDown',
] as const;

export const GAIT_FIELDS = [
  'indication',
  'stepLengthRight',
  'stepLengthLeft',
  'footClearanceRight',
  'footClearanceLeft',
  'symmetry',
  'continuity',
  'path',
  'trunk',
  'walkingStance',
] as const;

export type TinettiField =
  | (typeof BALANCE_FIELDS)[number]
  | (typeof GAIT_FIELDS)[number];

export type TinettiItemScore = number;

export type TinettiInput = {
  [K in TinettiField]: TinettiItemScore | null;
};

export type TinettiRiskBand = 'high' | 'moderate' | 'low';

export interface TinettiResult {
  balanceTotal: number;
  gaitTotal: number;
  total: number;
  balanceMax: number;
  gaitMax: number;
  totalMax: number;
  riskBand: TinettiRiskBand;
  riskLabel: string;
  interpretation: string;
  disclaimer: string;
}

export type TinettiFieldErrors = { form?: string };

export function createDefaultInput(): TinettiInput {
  const input = {} as TinettiInput;
  for (const key of [...BALANCE_FIELDS, ...GAIT_FIELDS]) {
    input[key] = null;
  }
  return input;
}

export function createEmptyInput(): TinettiInput {
  return createDefaultInput();
}

export function inputsEqual(a: TinettiInput, b: TinettiInput): boolean {
  return [...BALANCE_FIELDS, ...GAIT_FIELDS].every((k) => a[k] === b[k]);
}