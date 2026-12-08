import { findOlympicGames } from './presets';
import type {
  OlympicGamesSustainabilityInput,
  OlympicGamesSustainabilityResult,
} from './types';

const DISCLAIMER =
  'This is only one conceptual model for Olympic sustainability. Outcomes may not match real-world impact.';

const SOURCE_NOTE =
  'Scores from Omni’s Olympic Sustainability Model dataset (Müller et al., Nature Sustainability 2021; Paris 2024 as published by Omni).';

function zonePhrase(zone: OlympicGamesSustainabilityResult['zone']): string {
  switch (zone) {
    case 'red':
      return 'red zone — extremely not sustainable';
    case 'orange':
      return 'orange zone — not very sustainable';
    case 'yellow':
      return 'yellow zone — quite sustainable';
  }
}

function ordinal(n: number): string {
  const v = n % 100;
  if (v >= 11 && v <= 13) return `${n}th`;
  switch (n % 10) {
    case 1:
      return `${n}st`;
    case 2:
      return `${n}nd`;
    case 3:
      return `${n}rd`;
    default:
      return `${n}th`;
  }
}

/** Round like Omni display (2 dp when needed). */
export function roundScore(n: number): number {
  return Math.round(n * 100) / 100;
}

/**
 * Total sustainability = mean of ecological, social, and economic dimension scores
 * (Omni: total = eco/3 + social/3 + economic/3).
 */
export function calculateOlympicGamesSustainability(
  input: OlympicGamesSustainabilityInput,
): OlympicGamesSustainabilityResult | null {
  const games = findOlympicGames(input.gamesId);
  if (!games) return null;

  // Dimension scores and totals are Omni’s published dataset values
  // (total ≈ mean of dimensions; use published total for display parity).
  const total = roundScore(games.total);

  return {
    gamesName: games.name,
    season: games.season,
    ecologicalScore: roundScore(games.ecological),
    socialScore: roundScore(games.social),
    economicalScore: roundScore(games.economic),
    totalScore: total,
    rank: games.rank,
    zone: games.zone,
    interpretation: `Total score ${total} falls in the ${zonePhrase(games.zone)}. ${games.name} ranks ${ordinal(games.rank)} on Omni’s sustainability podium since 1992.`,
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}
