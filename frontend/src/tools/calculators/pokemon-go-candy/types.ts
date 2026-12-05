/**
 * Pokémon GO Candy Calculator — evolutions and XP from candy stock.
 *
 * XP constants are centralized so game-rule changes stay in one place.
 */

export const XP_PER_EVOLUTION = 500;
export const XP_PER_EVOLUTION_LUCKY_EGG = 1000;

export const MODEL_NOTE =
  'Evolutions = ⌊available ÷ required⌋. Candy used = evolutions × required. Remaining = available − used. XP = evolutions × 500 (×1,000 with Lucky Egg). Assumes every evolution in the session uses the same candy cost.';

export const DISCLAIMER =
  'Planning aid only. In-game candy costs, transfer candy, and XP events can differ by Pokémon, event, and version. Lucky Egg doubles the configured evolution XP while active.';

export const GUIDANCE_NOTE =
  'Enter candy per evolution and candy on hand, then choose Lucky Egg. Evolution count and XP update live.';

export interface PokemonGoCandyInput {
  candyRequired: string;
  candyAvailable: string;
  luckyEgg: boolean;
}

export interface PokemonGoCandyResult {
  candyRequired: number;
  candyAvailable: number;
  luckyEgg: boolean;
  evolutions: number;
  candyConsumed: number;
  remainingCandy: number;
  xpPerEvolution: number;
  totalXp: number;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type PgcFieldErrors = {
  form?: string;
  candyRequired?: string;
  candyAvailable?: string;
};

/** Reload defaults: required 12, available empty, Lucky Egg off. */
export function createEmptyInput(): PokemonGoCandyInput {
  return {
    candyRequired: '12',
    candyAvailable: '',
    luckyEgg: false,
  };
}

export function createBlankInput(): PokemonGoCandyInput {
  return {
    candyRequired: '',
    candyAvailable: '',
    luckyEgg: false,
  };
}
