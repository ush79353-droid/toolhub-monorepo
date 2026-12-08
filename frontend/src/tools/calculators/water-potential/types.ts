export interface WaterPotentialInput {
  osmoticBar: string;
  pressureBar: string;
  gravitationalBar: string;
  matricBar: string;
  humidityBar: string;
  atmosphericBar: string;
}

export interface WaterPotentialResult {
  totalBar: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type WaterPotentialFieldErrors = Partial<
  Record<keyof WaterPotentialInput | 'form', string>
>;

export function createDefaultInput(): WaterPotentialInput {
  return {
    osmoticBar: '0',
    pressureBar: '0',
    gravitationalBar: '0',
    matricBar: '0',
    humidityBar: '0',
    atmosphericBar: '0',
  };
}

export function createEmptyInput(): WaterPotentialInput {
  return createDefaultInput();
}
