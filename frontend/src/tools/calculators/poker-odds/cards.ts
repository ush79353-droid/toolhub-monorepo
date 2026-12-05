import type { CardId } from './types';

export const SUITS = ['c', 'd', 'h', 's'] as const;
export type Suit = (typeof SUITS)[number];

export const RANKS = [
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  'T',
  'J',
  'Q',
  'K',
  'A',
] as const;
export type RankChar = (typeof RANKS)[number];

export const SUIT_LABEL: Record<Suit, string> = {
  c: 'Clubs',
  d: 'Diamonds',
  h: 'Hearts',
  s: 'Spades',
};

export const SUIT_SYMBOL: Record<Suit, string> = {
  c: '♣',
  d: '♦',
  h: '♥',
  s: '♠',
};

export const RANK_LABEL: Record<RankChar, string> = {
  '2': '2',
  '3': '3',
  '4': '4',
  '5': '5',
  '6': '6',
  '7': '7',
  '8': '8',
  '9': '9',
  T: '10',
  J: 'J',
  Q: 'Q',
  K: 'K',
  A: 'A',
};

/** Numeric rank 2–14 (Ace high). */
export function rankValue(rank: RankChar): number {
  const i = RANKS.indexOf(rank);
  return i + 2;
}

export function makeCardId(rank: RankChar, suit: Suit): CardId {
  return `${rank}${suit}`;
}

export function parseCardId(id: CardId): { rank: RankChar; suit: Suit } | null {
  if (id.length !== 2) return null;
  const rank = id[0] as RankChar;
  const suit = id[1] as Suit;
  if (!RANKS.includes(rank) || !SUITS.includes(suit)) return null;
  return { rank, suit };
}

export function isRedSuit(suit: Suit): boolean {
  return suit === 'h' || suit === 'd';
}

/** Compact deck: 0–51 → CardId. rank = i % 13, suit = floor(i / 13). */
export function indexToCardId(index: number): CardId {
  return makeCardId(RANKS[index % 13]!, SUITS[Math.floor(index / 13)]!);
}

export function cardIdToIndex(id: CardId): number {
  const parsed = parseCardId(id);
  if (!parsed) throw new Error(`Invalid card: ${id}`);
  return RANKS.indexOf(parsed.rank) + SUITS.indexOf(parsed.suit) * 13;
}

export function createStandardDeck(): CardId[] {
  const deck: CardId[] = [];
  for (let i = 0; i < 52; i++) deck.push(indexToCardId(i));
  return deck;
}

export function formatCard(id: CardId): string {
  const p = parseCardId(id);
  if (!p) return id;
  return `${RANK_LABEL[p.rank]}${SUIT_SYMBOL[p.suit]}`;
}

export function getRemainingDeck(used: Iterable<CardId>): CardId[] {
  const taken = new Set(used);
  return createStandardDeck().filter((c) => !taken.has(c));
}

/** Choose k indices from 0..n-1 (combinations). */
export function combinationsCount(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;
  const kk = Math.min(k, n - k);
  let result = 1;
  for (let i = 1; i <= kk; i++) {
    result = (result * (n - kk + i)) / i;
  }
  return Math.round(result);
}

/** Yield each k-combination of `items` as a new array. */
export function* iterateCombinations<T>(
  items: readonly T[],
  k: number
): Generator<T[]> {
  const n = items.length;
  if (k < 0 || k > n) return;
  if (k === 0) {
    yield [];
    return;
  }
  const idx = Array.from({ length: k }, (_, i) => i);
  while (true) {
    yield idx.map((i) => items[i]!);
    let i = k - 1;
    while (i >= 0 && idx[i] === n - k + i) i--;
    if (i < 0) return;
    idx[i]!++;
    for (let j = i + 1; j < k; j++) idx[j] = idx[j - 1]! + 1;
  }
}
