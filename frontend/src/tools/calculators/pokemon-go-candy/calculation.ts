import {
  DISCLAIMER,
  MODEL_NOTE,
  XP_PER_EVOLUTION,
  XP_PER_EVOLUTION_LUCKY_EGG,
  type PokemonGoCandyResult,
} from './types';

export function calculatePokemonEvolutions(
  available: number,
  required: number
): number {
  if (required <= 0 || available <= 0) return 0;
  return Math.floor(available / required);
}

export function calculateRemainingCandy(
  available: number,
  required: number,
  evolutions: number
): number {
  return available - evolutions * required;
}

export function calculateEvolutionXP(evolutions: number): number {
  return evolutions * XP_PER_EVOLUTION;
}

export function calculateLuckyEggXP(evolutions: number): number {
  return evolutions * XP_PER_EVOLUTION_LUCKY_EGG;
}

export function calculatePokemonCandyResults(
  candyRequired: number,
  candyAvailable: number,
  luckyEgg: boolean
): PokemonGoCandyResult {
  const evolutions = calculatePokemonEvolutions(
    candyAvailable,
    candyRequired
  );
  const candyConsumed = evolutions * candyRequired;
  const remainingCandy = calculateRemainingCandy(
    candyAvailable,
    candyRequired,
    evolutions
  );
  const xpPerEvolution = luckyEgg
    ? XP_PER_EVOLUTION_LUCKY_EGG
    : XP_PER_EVOLUTION;
  const totalXp = luckyEgg
    ? calculateLuckyEggXP(evolutions)
    : calculateEvolutionXP(evolutions);

  return {
    candyRequired,
    candyAvailable,
    luckyEgg,
    evolutions,
    candyConsumed,
    remainingCandy,
    xpPerEvolution,
    totalXp,
    summaryText: `${evolutions} evolutions · ${totalXp.toLocaleString('en-US')} XP${
      luckyEgg ? ' (Lucky Egg)' : ''
    } · ${remainingCandy} candy left`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: PokemonGoCandyResult,
  pageUrl: string
): string {
  return [
    result.summaryText,
    `Required ${result.candyRequired} · Available ${result.candyAvailable} · Consumed ${result.candyConsumed}`,
    pageUrl,
  ].join('\n');
}
