import {
  cardIdToIndex,
  combinationsCount,
  formatCard,
  getRemainingDeck,
  iterateCombinations,
} from './cards';
import { comparePokerHands, evaluateBestHand } from './hand-eval';
import {
  DISCLAIMER,
  EXACT_THRESHOLD,
  MODEL_NOTE,
  MONTE_CARLO_SAMPLES,
  type CalcMethod,
  type CardId,
  type CardSlot,
  type OpponentHoles,
  type PokerOddsResult,
  type PokerStage,
} from './types';

export { formatCard };

export function detectStage(boardKnownCount: number): PokerStage {
  if (boardKnownCount >= 5) return 'river';
  if (boardKnownCount === 4) return 'turn';
  if (boardKnownCount === 3) return 'flop';
  return 'preflop';
}

export function collectUsedCards(
  hero: readonly CardSlot[],
  board: readonly CardSlot[],
  opponentHoles: readonly OpponentHoles[],
  setOpponentCards: boolean
): CardId[] {
  const used: CardId[] = [];
  for (const c of hero) if (c) used.push(c);
  for (const c of board) if (c) used.push(c);
  if (setOpponentCards) {
    for (const opp of opponentHoles) {
      for (const c of opp.cards) if (c) used.push(c);
    }
  }
  return used;
}

/** How many unknown hole cards each opponent still needs. */
export function opponentHoleNeeds(
  opponentCount: number,
  setOpponentCards: boolean,
  opponentHoles: readonly OpponentHoles[]
): number[] {
  const needs: number[] = [];
  for (let i = 0; i < opponentCount; i++) {
    if (!setOpponentCards) {
      needs.push(2);
      continue;
    }
    const holes = opponentHoles[i]?.cards ?? [null, null];
    const known = holes.filter(Boolean).length;
    needs.push(Math.max(0, 2 - known));
  }
  return needs;
}

export function estimateOutcomeCount(
  remainingCount: number,
  boardNeed: number,
  holeNeeds: readonly number[]
): number {
  let n = remainingCount;
  let total = combinationsCount(n, boardNeed);
  n -= boardNeed;
  for (const need of holeNeeds) {
    total *= combinationsCount(n, need);
    n -= need;
    if (!Number.isFinite(total) || total > 1e15) return Number.POSITIVE_INFINITY;
  }
  return total;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleInPlace<T>(arr: T[], rand: () => number): void {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = arr[i]!;
    arr[i] = arr[j]!;
    arr[j] = tmp;
  }
}

interface DealOutcome {
  wins: number;
  ties: number;
  losses: number;
  equitySum: number;
  trials: number;
}

function scoreShowdown(
  heroValue: number,
  oppValues: readonly number[],
  acc: DealOutcome
): void {
  let bestOpp = -1;
  let tiedWithBest = 0;
  for (const v of oppValues) {
    if (v > bestOpp) {
      bestOpp = v;
      tiedWithBest = 1;
    } else if (v === bestOpp) {
      tiedWithBest++;
    }
  }
  const cmp = comparePokerHands(heroValue, bestOpp);
  if (cmp > 0) {
    acc.wins++;
    acc.equitySum += 1;
  } else if (cmp < 0) {
    acc.losses++;
  } else {
    acc.ties++;
    // Hero ties with `tiedWithBest` opponents for the pot → 1/(tiedWithBest+1)
    acc.equitySum += 1 / (tiedWithBest + 1);
  }
  acc.trials++;
}

function knownOppIndices(
  setOpponentCards: boolean,
  opponentHoles: readonly OpponentHoles[],
  opponentCount: number
): number[][] {
  const out: number[][] = [];
  for (let i = 0; i < opponentCount; i++) {
    if (!setOpponentCards) {
      out.push([]);
      continue;
    }
    const holes = opponentHoles[i]?.cards ?? [null, null];
    out.push(holes.filter((c): c is CardId => Boolean(c)).map(cardIdToIndex));
  }
  return out;
}

function runExact(params: {
  heroIdx: [number, number];
  boardIdx: number[];
  boardNeed: number;
  remaining: number[];
  holeNeeds: number[];
  knownOpps: number[][];
}): DealOutcome {
  const { heroIdx, boardIdx, boardNeed, remaining, holeNeeds, knownOpps } =
    params;
  const acc: DealOutcome = {
    wins: 0,
    ties: 0,
    losses: 0,
    equitySum: 0,
    trials: 0,
  };
  const oppCount = holeNeeds.length;
  const oppValues = new Array<number>(oppCount);

  const dealHoles = (
    rem: number[],
    boardComplete: number[],
    oppI: number,
    built: number[][]
  ): void => {
    if (oppI >= oppCount) {
      const heroSeven = [...heroIdx, ...boardComplete];
      const heroValue = evaluateBestHand(heroSeven);
      for (let i = 0; i < oppCount; i++) {
        oppValues[i] = evaluateBestHand([...built[i]!, ...boardComplete]);
      }
      scoreShowdown(heroValue, oppValues, acc);
      return;
    }
    const need = holeNeeds[oppI]!;
    const known = knownOpps[oppI]!;
    if (need === 0) {
      built[oppI] = known.slice();
      dealHoles(rem, boardComplete, oppI + 1, built);
      return;
    }
    for (const combo of iterateCombinations(rem, need)) {
      const chosen = new Set(combo);
      const nextRem = rem.filter((c) => !chosen.has(c));
      built[oppI] = [...known, ...combo];
      dealHoles(nextRem, boardComplete, oppI + 1, built);
    }
  };

  if (boardNeed === 0) {
    dealHoles(remaining, boardIdx.slice(), 0, new Array(oppCount));
    return acc;
  }

  for (const boardExtra of iterateCombinations(remaining, boardNeed)) {
    const used = new Set(boardExtra);
    const remAfterBoard = remaining.filter((c) => !used.has(c));
    const boardComplete = [...boardIdx, ...boardExtra];
    dealHoles(remAfterBoard, boardComplete, 0, new Array(oppCount));
  }
  return acc;
}

function runMonteCarlo(params: {
  heroIdx: [number, number];
  boardIdx: number[];
  boardNeed: number;
  remaining: number[];
  holeNeeds: number[];
  knownOpps: number[][];
  samples: number;
  seed: number;
}): DealOutcome {
  const {
    heroIdx,
    boardIdx,
    boardNeed,
    remaining,
    holeNeeds,
    knownOpps,
    samples,
    seed,
  } = params;
  const acc: DealOutcome = {
    wins: 0,
    ties: 0,
    losses: 0,
    equitySum: 0,
    trials: 0,
  };
  const rand = mulberry32(seed);
  const oppCount = holeNeeds.length;
  const oppValues = new Array<number>(oppCount);
  const pool = remaining.slice();

  for (let s = 0; s < samples; s++) {
    shuffleInPlace(pool, rand);
    let cursor = 0;
    const boardComplete = boardIdx.slice();
    for (let i = 0; i < boardNeed; i++) boardComplete.push(pool[cursor++]!);

    const built: number[][] = [];
    for (let i = 0; i < oppCount; i++) {
      const known = knownOpps[i]!;
      const need = holeNeeds[i]!;
      const holes = known.slice();
      for (let k = 0; k < need; k++) holes.push(pool[cursor++]!);
      built.push(holes);
    }

    const heroValue = evaluateBestHand([...heroIdx, ...boardComplete]);
    for (let i = 0; i < oppCount; i++) {
      oppValues[i] = evaluateBestHand([...built[i]!, ...boardComplete]);
    }
    scoreShowdown(heroValue, oppValues, acc);
  }
  return acc;
}

export interface OddsEngineInput {
  hero: [CardId, CardId];
  board: CardId[];
  opponentCount: number;
  setOpponentCards: boolean;
  opponentHoles: OpponentHoles[];
  /** Optional seed for Monte Carlo (tests). */
  seed?: number;
  samples?: number;
  exactThreshold?: number;
}

export function calculatePokerOdds(input: OddsEngineInput): PokerOddsResult {
  const {
    hero,
    board,
    opponentCount,
    setOpponentCards,
    opponentHoles,
    seed = 0xc0ffee,
    samples = MONTE_CARLO_SAMPLES,
    exactThreshold = EXACT_THRESHOLD,
  } = input;

  const used = collectUsedCards(
    hero,
    board,
    opponentHoles,
    setOpponentCards
  );
  const remainingIds = getRemainingDeck(used);
  const remaining = remainingIds.map(cardIdToIndex);
  const boardNeed = 5 - board.length;
  const holeNeeds = opponentHoleNeeds(
    opponentCount,
    setOpponentCards,
    opponentHoles
  );
  const knownOpps = knownOppIndices(
    setOpponentCards,
    opponentHoles,
    opponentCount
  );
  const heroIdx: [number, number] = [
    cardIdToIndex(hero[0]),
    cardIdToIndex(hero[1]),
  ];
  const boardIdx = board.map(cardIdToIndex);
  const estimated = estimateOutcomeCount(
    remaining.length,
    boardNeed,
    holeNeeds
  );

  let method: CalcMethod = 'exact';
  let acc: DealOutcome;
  if (estimated > 0 && estimated <= exactThreshold) {
    acc = runExact({
      heroIdx,
      boardIdx,
      boardNeed,
      remaining,
      holeNeeds,
      knownOpps,
    });
    method = 'exact';
  } else {
    acc = runMonteCarlo({
      heroIdx,
      boardIdx,
      boardNeed,
      remaining,
      holeNeeds,
      knownOpps,
      samples,
      seed,
    });
    method = 'montecarlo';
  }

  const trials = acc.trials || 1;
  const winPercent = (acc.wins / trials) * 100;
  const tiePercent = (acc.ties / trials) * 100;
  const losePercent = (acc.losses / trials) * 100;
  const equityPercent = (acc.equitySum / trials) * 100;
  const stage = detectStage(board.length);
  const approximate = method === 'montecarlo';

  return {
    winPercent,
    tiePercent,
    losePercent,
    equityPercent,
    method,
    trials,
    stage,
    opponentCount,
    heroCards: hero,
    boardKnown: board.slice(),
    approximate,
    methodNote:
      method === 'exact'
        ? `Exact enumeration over ${trials.toLocaleString()} deals.`
        : `Estimated using Monte Carlo simulation (${trials.toLocaleString()} samples).`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatPercent(n: number, digits = 1): string {
  if (!Number.isFinite(n)) return '—';
  return `${n.toFixed(digits)}%`;
}

export function formatResultSummary(
  result: PokerOddsResult,
  pageUrl: string
): string {
  return [
    'Poker Odds Calculator',
    `Hero: ${result.heroCards.map(formatCard).join(' ')}`,
    `Board: ${
      result.boardKnown.length
        ? result.boardKnown.map(formatCard).join(' ')
        : '(none)'
    }`,
    `Opponents: ${result.opponentCount} · Stage: ${result.stage}`,
    `Win ${formatPercent(result.winPercent)} · Tie ${formatPercent(result.tiePercent)} · Lose ${formatPercent(result.losePercent)}`,
    `Equity ${formatPercent(result.equityPercent)}`,
    result.methodNote,
    MODEL_NOTE,
    DISCLAIMER,
    pageUrl,
  ].join('\n');
}
