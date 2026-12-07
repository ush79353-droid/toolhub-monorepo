export type FcrProductType = 'meat' | 'egg' | 'milk';

export interface FcrInput {
  totalFeedKg: string;
  productType: FcrProductType;
  startingWeightKg: string;
  finalWeightKg: string;
  milkWeightKg: string;
  eggsWeightKg: string;
  numEggs: string;
  weightBoughtKg: string;
  costPerKg: string;
  showEconomic: boolean;
  totalFeedEconomicKg: string;
  totalAnimalsWeightKg: string;
  byProductsWeightKg: string;
  showTechnical: boolean;
  totalFeedTechnicalKg: string;
  numAnimals: string;
}

export interface FcrResult {
  productType: FcrProductType;
  totalProductKg: number | null;
  fcr: number;
  fcrLabel: string;
  totalCostFeed: number | null;
  expectedReturnKg: number | null;
  economicFcr: number | null;
  technicalFcr: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type FcrFieldErrors = Partial<Record<keyof FcrInput | 'form', string>>;

export function createDefaultInput(): FcrInput {
  return {
    totalFeedKg: '',
    productType: 'meat',
    startingWeightKg: '',
    finalWeightKg: '',
    milkWeightKg: '',
    eggsWeightKg: '',
    numEggs: '',
    weightBoughtKg: '',
    costPerKg: '',
    showEconomic: false,
    totalFeedEconomicKg: '',
    totalAnimalsWeightKg: '',
    byProductsWeightKg: '',
    showTechnical: false,
    totalFeedTechnicalKg: '',
    numAnimals: '',
  };
}

export function createEmptyInput(): FcrInput {
  return createDefaultInput();
}
