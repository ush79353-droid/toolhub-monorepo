export interface DailyLightIntegralInput {
  lightHours: string;
  ppfd: string;
  dli: string;
}

export interface DailyLightIntegralResult {
  lightHours: number;
  ppfd: number;
  dli: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type DailyLightIntegralFieldErrors = Partial<
  Record<keyof DailyLightIntegralInput | 'form', string>
>;

export function createDefaultInput(): DailyLightIntegralInput {
  return { lightHours: '', ppfd: '', dli: '' };
}

export function createEmptyInput(): DailyLightIntegralInput {
  return createDefaultInput();
}
