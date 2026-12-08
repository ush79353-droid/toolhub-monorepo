import type { OlympicGamesId, OlympicSeason, SustainabilityZone } from './presets';

export interface OlympicGamesSustainabilityInput {
  gamesId: OlympicGamesId | '';
}

export interface OlympicGamesSustainabilityResult {
  gamesName: string;
  season: OlympicSeason;
  ecologicalScore: number;
  socialScore: number;
  economicalScore: number;
  totalScore: number;
  rank: number;
  zone: SustainabilityZone;
  interpretation: string;
  disclaimer: string;
  sourceNote: string;
}

export type OlympicGamesSustainabilityFieldErrors = Partial<
  Record<keyof OlympicGamesSustainabilityInput | 'form', string>
>;

export function createDefaultInput(): OlympicGamesSustainabilityInput {
  return { gamesId: '' };
}

export function createEmptyInput(): OlympicGamesSustainabilityInput {
  return createDefaultInput();
}
