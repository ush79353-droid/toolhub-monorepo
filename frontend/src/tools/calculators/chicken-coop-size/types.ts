/** Minimum coop floor area from daytime location (Omni worksheet). */

export type DayLocation = 'run' | 'coop' | 'yard';
export type AreaUnit = 'ft2' | 'm2';

export interface ChickenCoopSizeInput {
  dayLocation: DayLocation;
  regularCount: string;
  bantamCount: string;
  areaUnit: AreaUnit;
}

export interface ChickenCoopSizeResult {
  areaFt2: number;
  areaM2: number;
  displayArea: number;
  areaUnit: AreaUnit;
  regularRateFt2: number;
  bantamRateFt2: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type ChickenCoopSizeFieldErrors = {
  form?: string;
  regularCount?: string;
  bantamCount?: string;
};

export function createDefaultInput(): ChickenCoopSizeInput {
  return {
    dayLocation: 'run',
    regularCount: '',
    bantamCount: '',
    areaUnit: 'ft2',
  };
}

export function createEmptyInput(): ChickenCoopSizeInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: ChickenCoopSizeInput,
  b: ChickenCoopSizeInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
