export type WeightUnit = 'kg' | 'lb';
export type SpeedUnit = 'km/h' | 'mph';
export type DistanceUnit = 'km' | 'mi';
export type EggTypeKm = 2 | 5 | 10;

export interface PokemonGoWeightLossInput {
  weight: string;
  weightUnit: WeightUnit;
  eggTypeKm: EggTypeKm;
  eggCount: string;
  speed: string;
  speedUnit: SpeedUnit;
}

export interface PokemonGoWeightLossResult {
  distanceKm: number;
  timeHours: number;
  timeMinutesTotal: number;
  calories: number;
  weightLostKg: number;
  weightLostLb: number;
  speedKmh: number;
  weightKg: number;
  disclaimer: string;
}

export type PokemonGoFieldErrors = {
  weight?: string;
  eggCount?: string;
  speed?: string;
  form?: string;
};

export function createDefaultInput(): PokemonGoWeightLossInput {
  return {
    weight: '',
    weightUnit: 'kg',
    eggTypeKm: 2,
    eggCount: '',
    speed: '5',
    speedUnit: 'km/h',
  };
}

export function createEmptyInput(): PokemonGoWeightLossInput {
  return {
    weight: '',
    weightUnit: 'kg',
    eggTypeKm: 2,
    eggCount: '',
    speed: '',
    speedUnit: 'km/h',
  };
}

export function inputsEqual(
  a: PokemonGoWeightLossInput,
  b: PokemonGoWeightLossInput,
): boolean {
  return (
    a.weight === b.weight &&
    a.weightUnit === b.weightUnit &&
    a.eggTypeKm === b.eggTypeKm &&
    a.eggCount === b.eggCount &&
    a.speed === b.speed &&
    a.speedUnit === b.speedUnit
  );
}
