/** Card id e.g. As, Td, 2c. null = unknown / empty slot. */
export type CardId = string;
export type CardSlot = CardId | null;

export type PokerStage = 'preflop' | 'flop' | 'turn' | 'river';

export type CalcMethod = 'exact' | 'montecarlo';

export const DISCLAIMER =
  'Omega Calculators does not endorse gambling. If you feel that you or someone you know is at risk of gambling, seek professional help and consider setting limits. Always gamble responsibly and know when to stop. Educational tool only.';

export const GUIDANCE_NOTE =
  'Select your two hole cards, opponents, and any known community or opponent cards. Leave unknown cards blank—the calculator enumerates or simulates the rest of the deck.';

export const MODEL_NOTE =
  'Texas Hold’em equity from best five-card hands. Exact enumeration when the remaining tree is small; otherwise Monte Carlo sampling. Win ≠ equity (ties split the pot share).';

export const MAX_OPPONENTS = 9;
export const MIN_OPPONENTS = 1;
/** Browser-friendly sample count (still approximate; exact used when small). */
export const MONTE_CARLO_SAMPLES = 12_000;
/** Prefer exact when estimated complete deals are at or below this. */
export const EXACT_THRESHOLD = 80_000;

export interface OpponentHoles {
  /** Two slots; null = unknown. */
  cards: [CardSlot, CardSlot];
}

export interface PokerOddsInput {
  hero: [CardSlot, CardSlot];
  opponents: number;
  setOpponentCards: boolean;
  opponentHoles: OpponentHoles[];
  board: [CardSlot, CardSlot, CardSlot, CardSlot, CardSlot];
  playersOpen: boolean;
  boardOpen: boolean;
  resultsOpen: boolean;
}

export interface PokerOddsResult {
  winPercent: number;
  tiePercent: number;
  losePercent: number;
  equityPercent: number;
  method: CalcMethod;
  trials: number;
  stage: PokerStage;
  opponentCount: number;
  heroCards: [CardId, CardId];
  boardKnown: CardId[];
  approximate: boolean;
  methodNote: string;
  modelNote: string;
  disclaimer: string;
}

export type PokerOddsFieldErrors = {
  form?: string;
  hero?: string;
  opponents?: string;
  board?: string;
  opponentCards?: string;
};

export function createEmptyOpponentHoles(): OpponentHoles {
  return { cards: [null, null] };
}

export function createEmptyInput(): PokerOddsInput {
  return {
    hero: [null, null],
    opponents: 1,
    setOpponentCards: false,
    opponentHoles: [createEmptyOpponentHoles()],
    board: [null, null, null, null, null],
    playersOpen: true,
    boardOpen: true,
    resultsOpen: true,
  };
}

export function createBlankInput(): PokerOddsInput {
  return createEmptyInput();
}
