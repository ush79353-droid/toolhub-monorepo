import { cardIdToIndex, type RankChar, RANKS } from './cards';
import type { CardId } from './types';

/**
 * Hand category (higher wins). Kickers packed as base-15 digits after category.
 * value = cat * 15^5 + k0*15^4 + k1*15^3 + k2*15^2 + k3*15 + k4
 * Ranks stored as 2–14.
 */
export const HAND_CATEGORY = {
  HIGH_CARD: 0,
  ONE_PAIR: 1,
  TWO_PAIR: 2,
  THREE_OF_A_KIND: 3,
  STRAIGHT: 4,
  FLUSH: 5,
  FULL_HOUSE: 6,
  FOUR_OF_A_KIND: 7,
  STRAIGHT_FLUSH: 8,
} as const;

export type HandCategory =
  (typeof HAND_CATEGORY)[keyof typeof HAND_CATEGORY];

export const HAND_NAMES: Record<HandCategory, string> = {
  [HAND_CATEGORY.HIGH_CARD]: 'High Card',
  [HAND_CATEGORY.ONE_PAIR]: 'One Pair',
  [HAND_CATEGORY.TWO_PAIR]: 'Two Pair',
  [HAND_CATEGORY.THREE_OF_A_KIND]: 'Three of a Kind',
  [HAND_CATEGORY.STRAIGHT]: 'Straight',
  [HAND_CATEGORY.FLUSH]: 'Flush',
  [HAND_CATEGORY.FULL_HOUSE]: 'Full House',
  [HAND_CATEGORY.FOUR_OF_A_KIND]: 'Four of a Kind',
  [HAND_CATEGORY.STRAIGHT_FLUSH]: 'Straight Flush',
};

const POW = [15 ** 4, 15 ** 3, 15 ** 2, 15, 1] as const;

function pack(cat: HandCategory, kickers: number[]): number {
  let v = cat * 15 ** 5;
  for (let i = 0; i < 5; i++) {
    v += (kickers[i] ?? 0) * POW[i]!;
  }
  return v;
}

/** Rank from card index 0–51 → 2–14. */
function rankOf(index: number): number {
  return (index % 13) + 2;
}

function suitOf(index: number): number {
  return Math.floor(index / 13);
}

/** Straight high card, or 0 if not a straight. Ace-low → 5. */
function straightHigh(uniqueSortedDesc: number[]): number {
  if (uniqueSortedDesc.length < 5) return 0;
  for (let i = 0; i <= uniqueSortedDesc.length - 5; i++) {
    const hi = uniqueSortedDesc[i]!;
    if (
      uniqueSortedDesc[i + 1] === hi - 1 &&
      uniqueSortedDesc[i + 2] === hi - 2 &&
      uniqueSortedDesc[i + 3] === hi - 3 &&
      uniqueSortedDesc[i + 4] === hi - 4
    ) {
      return hi;
    }
  }
  // A-2-3-4-5
  const set = new Set(uniqueSortedDesc);
  if (set.has(14) && set.has(5) && set.has(4) && set.has(3) && set.has(2)) {
    return 5;
  }
  return 0;
}

/** Evaluate exactly five card indices (0–51). */
export function evaluateFiveCardHand(indices: readonly number[]): number {
  const ranks = [0, 0, 0, 0, 0];
  const suits = [0, 0, 0, 0];
  const rankCounts = new Map<number, number>();

  for (let i = 0; i < 5; i++) {
    const idx = indices[i]!;
    const r = rankOf(idx);
    ranks[i] = r;
    suits[suitOf(idx)]!++;
    rankCounts.set(r, (rankCounts.get(r) ?? 0) + 1);
  }

  const isFlush = suits.some((c) => c === 5);
  const uniqueDesc = [...new Set(ranks)].sort((a, b) => b - a);
  const sHigh = straightHigh(uniqueDesc);
  const isStraight = sHigh > 0;

  if (isFlush && isStraight) {
    return pack(HAND_CATEGORY.STRAIGHT_FLUSH, [sHigh, 0, 0, 0, 0]);
  }

  const byCount = [...rankCounts.entries()].sort((a, b) => {
    if (b[1] !== a[1]) return b[1] - a[1];
    return b[0] - a[0];
  });

  if (byCount[0]![1] === 4) {
    const quad = byCount[0]![0];
    const kicker = byCount[1]![0];
    return pack(HAND_CATEGORY.FOUR_OF_A_KIND, [quad, kicker, 0, 0, 0]);
  }

  if (byCount[0]![1] === 3 && byCount[1]![1] === 2) {
    return pack(HAND_CATEGORY.FULL_HOUSE, [
      byCount[0]![0],
      byCount[1]![0],
      0,
      0,
      0,
    ]);
  }

  if (isFlush) {
    const flushRanks = [...ranks].sort((a, b) => b - a);
    return pack(HAND_CATEGORY.FLUSH, flushRanks);
  }

  if (isStraight) {
    return pack(HAND_CATEGORY.STRAIGHT, [sHigh, 0, 0, 0, 0]);
  }

  if (byCount[0]![1] === 3) {
    const trip = byCount[0]![0];
    const kickers = byCount
      .slice(1)
      .map((e) => e[0])
      .sort((a, b) => b - a);
    return pack(HAND_CATEGORY.THREE_OF_A_KIND, [
      trip,
      kickers[0] ?? 0,
      kickers[1] ?? 0,
      0,
      0,
    ]);
  }

  if (byCount[0]![1] === 2 && byCount[1]![1] === 2) {
    const p1 = Math.max(byCount[0]![0], byCount[1]![0]);
    const p2 = Math.min(byCount[0]![0], byCount[1]![0]);
    const kicker = byCount[2]![0];
    return pack(HAND_CATEGORY.TWO_PAIR, [p1, p2, kicker, 0, 0]);
  }

  if (byCount[0]![1] === 2) {
    const pair = byCount[0]![0];
    const kickers = byCount
      .slice(1)
      .map((e) => e[0])
      .sort((a, b) => b - a);
    return pack(HAND_CATEGORY.ONE_PAIR, [
      pair,
      kickers[0] ?? 0,
      kickers[1] ?? 0,
      kickers[2] ?? 0,
      0,
    ]);
  }

  const highs = uniqueDesc;
  return pack(HAND_CATEGORY.HIGH_CARD, [
    highs[0] ?? 0,
    highs[1] ?? 0,
    highs[2] ?? 0,
    highs[3] ?? 0,
    highs[4] ?? 0,
  ]);
}

const COMB7: readonly (readonly number[])[] = (() => {
  const out: number[][] = [];
  for (let a = 0; a < 7; a++)
    for (let b = a + 1; b < 7; b++)
      for (let c = b + 1; c < 7; c++)
        for (let d = c + 1; d < 7; d++)
          for (let e = d + 1; e < 7; e++) out.push([a, b, c, d, e]);
  return out;
})();

/** Best five-card hand from 5–7 card indices. */
export function evaluateBestHand(indices: readonly number[]): number {
  const n = indices.length;
  if (n === 5) return evaluateFiveCardHand(indices);
  if (n < 5 || n > 7) {
    throw new Error(`evaluateBestHand expects 5–7 cards, got ${n}`);
  }
  // 6 cards: C(6,5)=6; 7 cards: 21
  let best = -1;
  if (n === 6) {
    for (let skip = 0; skip < 6; skip++) {
      const five: number[] = [];
      for (let i = 0; i < 6; i++) if (i !== skip) five.push(indices[i]!);
      const v = evaluateFiveCardHand(five);
      if (v > best) best = v;
    }
    return best;
  }
  const buf = [0, 0, 0, 0, 0];
  for (const pick of COMB7) {
    for (let i = 0; i < 5; i++) buf[i] = indices[pick[i]!]!;
    const v = evaluateFiveCardHand(buf);
    if (v > best) best = v;
  }
  return best;
}

export function evaluateBestSevenFromIds(cards: readonly CardId[]): number {
  return evaluateBestHand(cards.map(cardIdToIndex));
}

export function comparePokerHands(a: number, b: number): -1 | 0 | 1 {
  if (a > b) return 1;
  if (a < b) return -1;
  return 0;
}

export function categoryOf(handValue: number): HandCategory {
  return Math.floor(handValue / 15 ** 5) as HandCategory;
}

export function handNameFromValue(handValue: number): string {
  const cat = categoryOf(handValue);
  if (
    cat === HAND_CATEGORY.STRAIGHT_FLUSH &&
    Math.floor((handValue % 15 ** 5) / 15 ** 4) === 14
  ) {
    return 'Royal Flush';
  }
  return HAND_NAMES[cat];
}

/** Build five card indices from rank chars + suit index for tests. */
export function cardsFromRankSuit(
  pairs: Array<[RankChar | string, number]>
): number[] {
  return pairs.map(([r, s]) => {
    const ri = RANKS.indexOf(r as RankChar);
    if (ri < 0) throw new Error(`bad rank ${r}`);
    return ri + s * 13;
  });
}
