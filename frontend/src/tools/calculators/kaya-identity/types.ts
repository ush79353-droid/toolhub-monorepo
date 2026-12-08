export interface KayaIdentityInput {
  population: string;
  gdpPerCapita: string;
  energyIntensity: string;
  carbonFootprint: string;
}

export interface KayaIdentityResult {
  impactCo2: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type KayaIdentityFieldErrors = Partial<
  Record<keyof KayaIdentityInput | 'form', string>
>;

export function createDefaultInput(): KayaIdentityInput {
  return {
    population: '7270000000',
    gdpPerCapita: '10925',
    energyIntensity: '1.43',
    carbonFootprint: '0.001421',
  };
}

export function createEmptyInput(): KayaIdentityInput {
  return createDefaultInput();
}
