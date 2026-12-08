export interface PlasticFootprintInput {
  petBottlesPerWeek: string;
  bagsPerWeek: string;
  foodWrappersPerWeek: string;
  yogurtPerWeek: string;
  cottonSwabsPerWeek: string;
  detergentPerHalfYear: string;
  bathBottlesPerHalfYear: string;
  refillPerHalfYear: string;
  toothbrushesPerYear: string;
  toothpastePerYear: string;
  takeAwayBoxPerWeek: string;
  takeAwayCupPerWeek: string;
  strawsPerMonth: string;
  cutleryPerMonth: string;
  platesPerMonth: string;
  otherKgPerYear: string;
}

export interface PlasticFootprintResult {
  kgPerYear: number;
  lbPerYear: number;
  lifetimeKg: number;
  interpretation: string;
  disclaimer: string;
}

export type PlasticFootprintFieldErrors = Partial<
  Record<keyof PlasticFootprintInput | 'form', string>
>;

export function createDefaultInput(): PlasticFootprintInput {
  return {
    petBottlesPerWeek: '0',
    bagsPerWeek: '0',
    foodWrappersPerWeek: '0',
    yogurtPerWeek: '0',
    cottonSwabsPerWeek: '0',
    detergentPerHalfYear: '0',
    bathBottlesPerHalfYear: '0',
    refillPerHalfYear: '0',
    toothbrushesPerYear: '0',
    toothpastePerYear: '0',
    takeAwayBoxPerWeek: '0',
    takeAwayCupPerWeek: '0',
    strawsPerMonth: '0',
    cutleryPerMonth: '0',
    platesPerMonth: '0',
    otherKgPerYear: '0',
  };
}

export function createEmptyInput(): PlasticFootprintInput {
  return createDefaultInput();
}
