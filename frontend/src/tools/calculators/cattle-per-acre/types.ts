import type {
  CattleTypeId,
  PastureConditionId,
  PrecipitationZoneId,
} from './tables';

export type ForageMode = 'estimate' | 'manual';

export interface CattlePerAcreInput {
  cattleTypeId: CattleTypeId;
  customAnimalUnits: string;
  pastureAcres: string;
  forageMode: ForageMode;
  precipitationId: PrecipitationZoneId;
  conditionId: PastureConditionId;
  manualAumPerAc: string;
  utilizationPercent: string;
}

export interface CattlePerAcreResult {
  estimatedAumPerAc: number;
  estimatedKgPerAc: number;
  monthlyForageKgPerAc: number;
  totalForageKg: number;
  totalForageAum: number;
  totalCattle: number;
  cattlePerAc: number;
  animalUnits: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type CattlePerAcreFieldErrors = Partial<
  Record<
    'pastureAcres' | 'customAnimalUnits' | 'manualAumPerAc' | 'utilizationPercent' | 'form',
    string
  >
>;

export function createDefaultInput(): CattlePerAcreInput {
  return {
    cattleTypeId: 'cow_1000',
    customAnimalUnits: '1',
    pastureAcres: '',
    forageMode: 'estimate',
    precipitationId: 'p350_450',
    conditionId: 'good',
    manualAumPerAc: '',
    utilizationPercent: '50',
  };
}

export function createEmptyInput(): CattlePerAcreInput {
  return createDefaultInput();
}
