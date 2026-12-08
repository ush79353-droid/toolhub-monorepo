import type { UserScale } from './models';

export interface AiWaterFootprintInput {
  modelId: string;
  queriesPerDay: string;
  userScale: UserScale | '';
}

export interface AiWaterFootprintResult {
  users: number;
  waterMlPerDay: number;
  energyWhPerDay: number;
  showersPerYear: number;
  bottlesPerYear: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type AiWaterFootprintFieldErrors = Partial<
  Record<keyof AiWaterFootprintInput | 'form', string>
>;

export function createDefaultInput(): AiWaterFootprintInput {
  return {
    modelId: 'chatgpt',
    queriesPerDay: '8',
    userScale: '',
  };
}

export function createEmptyInput(): AiWaterFootprintInput {
  return createDefaultInput();
}
