export interface NoisePollutionInput {
  /** Sound level text (dBA). Empty until the user enters a value. */
  levelDba: string;
}

export interface NoisePollutionResult {
  levelDba: number;
  /** Allowable exposure duration in hours (exact model value before display split). */
  hours: number;
  hoursPart: number;
  minutesPart: number;
  secondsPart: number;
  formattedDuration: string;
  formulaNote: string;
  disclaimer: string;
}

export type NoisePollutionFieldErrors = {
  form?: string;
  levelDba?: string;
};

export function createDefaultInput(): NoisePollutionInput {
  return { levelDba: '' };
}

export function createEmptyInput(): NoisePollutionInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: NoisePollutionInput,
  b: NoisePollutionInput,
): boolean {
  return a.levelDba === b.levelDba;
}
