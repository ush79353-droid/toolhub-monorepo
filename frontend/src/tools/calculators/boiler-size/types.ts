/** Preliminary boiler output (kW) estimate. */

export type BoilerType = 'combi' | 'heatOnly' | 'system';
export type PropertyAge =
  | 'pre1900'
  | '1920s'
  | '1950s'
  | '1990s'
  | '2000s';

export interface BoilerSizeInput {
  boilerType: BoilerType | '';
  propertyAge: PropertyAge | '';
  bedrooms: string;
  bathrooms: string;
}

export interface BoilerSizeResult {
  boilerType: BoilerType;
  propertyAge: PropertyAge;
  heatingKw: number;
  dhwKw: number | null;
  minimumKw: number;
  formattedMinimum: string;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type BoilerSizeFieldErrors = {
  form?: string;
  boilerType?: string;
  propertyAge?: string;
  bedrooms?: string;
  bathrooms?: string;
};

export function createDefaultInput(): BoilerSizeInput {
  return {
    boilerType: '',
    propertyAge: '',
    bedrooms: '',
    bathrooms: '',
  };
}

export function createEmptyInput(): BoilerSizeInput {
  return createDefaultInput();
}

export function inputsEqual(a: BoilerSizeInput, b: BoilerSizeInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
