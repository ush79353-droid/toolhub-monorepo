export interface DogHeatCycleInput {
  firstDay: string;
  useCustomLength: boolean;
  cycleLengthMonths: string;
}

export interface DogHeatCycleResult {
  heatEndEarly: string;
  heatEndLate: string;
  nextHeatEarly: string;
  nextHeatLate: string;
  nextHeatCustom: string | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type DogHeatCycleFieldErrors = Partial<
  Record<keyof DogHeatCycleInput | 'form', string>
>;

export function createDefaultInput(): DogHeatCycleInput {
  return {
    firstDay: '',
    useCustomLength: false,
    cycleLengthMonths: '',
  };
}

export function createEmptyInput(): DogHeatCycleInput {
  return createDefaultInput();
}
