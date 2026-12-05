import { parseCardId } from './cards';
import { calculatePokerOdds } from './calculation';
import {
  MAX_OPPONENTS,
  MIN_OPPONENTS,
  type CardId,
  type CardSlot,
  type OpponentHoles,
  type PokerOddsFieldErrors,
  type PokerOddsInput,
  type PokerOddsResult,
} from './types';

function isValidCard(id: CardId): boolean {
  return parseCardId(id) != null;
}

export function validateSelectedCards(input: PokerOddsInput): {
  ok: boolean;
  errors: PokerOddsFieldErrors;
  hero: [CardId, CardId] | null;
  board: CardId[];
} {
  const errors: PokerOddsFieldErrors = {};
  const seen = new Map<CardId, string>();

  const take = (slot: CardSlot, where: string): CardId | null => {
    if (!slot) return null;
    if (!isValidCard(slot)) {
      errors.form = `Invalid card: ${slot}`;
      return null;
    }
    if (seen.has(slot)) {
      errors.form = `Duplicate card ${slot} in ${seen.get(slot)} and ${where}.`;
      return null;
    }
    seen.set(slot, where);
    return slot;
  };

  const h0 = take(input.hero[0], 'Card #1');
  const h1 = take(input.hero[1], 'Card #2');

  if (!input.hero[0] || !input.hero[1]) {
    errors.hero = 'Select your own cards to calculate poker odds.';
  } else if (h0 && h1 && h0 === h1) {
    errors.hero = 'Your two hole cards must be different.';
  }

  if (
    !Number.isInteger(input.opponents) ||
    input.opponents < MIN_OPPONENTS ||
    input.opponents > MAX_OPPONENTS
  ) {
    errors.opponents = `Opponents must be between ${MIN_OPPONENTS} and ${MAX_OPPONENTS}.`;
  }

  const board: CardId[] = [];
  // Community cards must be filled left-to-right without gaps for a valid board
  let boardGap = false;
  for (let i = 0; i < 5; i++) {
    const slot = input.board[i];
    if (!slot) {
      boardGap = true;
      continue;
    }
    if (boardGap) {
      errors.board =
        'Fill community cards from left to right (no gaps) for flop → turn → river.';
      break;
    }
    const c = take(slot, `Community #${i + 1}`);
    if (c) board.push(c);
  }

  if (input.setOpponentCards) {
    for (let i = 0; i < input.opponents; i++) {
      const holes: OpponentHoles =
        input.opponentHoles[i] ?? { cards: [null, null] };
      const a = holes.cards[0];
      const b = holes.cards[1];
      if (a) take(a, `Opponent ${i + 1} card 1`);
      if (b) take(b, `Opponent ${i + 1} card 2`);
      if ((a && !b) || (!a && b)) {
        errors.opponentCards = `Opponent ${i + 1}: enter both hole cards or leave both unknown.`;
      }
    }
  }

  // Card budget: hero 2 + board + opp holes cannot exceed 52
  const usedCount = seen.size;
  const unknownOppHoles = input.setOpponentCards
    ? Array.from({ length: input.opponents }, (_, i) => {
        const h = input.opponentHoles[i]?.cards ?? [null, null];
        return 2 - h.filter(Boolean).length;
      }).reduce((a, b) => a + b, 0)
    : input.opponents * 2;
  const boardNeed = 5 - board.length;
  if (usedCount + unknownOppHoles + boardNeed > 52) {
    errors.form = 'Too many cards required for the remaining deck.';
  }

  const hero: [CardId, CardId] | null =
    h0 && h1 && !errors.hero && !errors.form ? [h0, h1] : null;

  const ok =
    hero != null &&
    !errors.form &&
    !errors.hero &&
    !errors.opponents &&
    !errors.board &&
    !errors.opponentCards;

  return { ok, errors, hero, board };
}

export function evaluatePokerOdds(
  input: PokerOddsInput,
  options?: { seed?: number; samples?: number }
): { errors: PokerOddsFieldErrors; result: PokerOddsResult | null } {
  const validated = validateSelectedCards(input);
  if (!validated.ok || !validated.hero) {
    return { errors: validated.errors, result: null };
  }

  const holes = input.opponentHoles.slice(0, input.opponents);
  while (holes.length < input.opponents) {
    holes.push({ cards: [null, null] });
  }

  const result = calculatePokerOdds({
    hero: validated.hero,
    board: validated.board,
    opponentCount: input.opponents,
    setOpponentCards: input.setOpponentCards,
    opponentHoles: holes,
    seed: options?.seed,
    samples: options?.samples,
  });

  return { errors: validated.errors, result };
}
