import {
  COIN_BASE_CP,
  COIN_ORDER,
  COIN_SHORT,
  DISCLAIMER,
  MODEL_NOTE,
  type CoinAmounts,
  type ConvertResult,
  type DndCoin,
  type ExchangeResult,
  type SplitResult,
} from './types';

export { COIN_BASE_CP, COIN_ORDER };

export function purseToCopper(amounts: CoinAmounts): number {
  let total = 0;
  for (const coin of COIN_ORDER) {
    const n = amounts[coin];
    if (!Number.isFinite(n) || n < 0) throw new Error('Invalid coin amount');
    total += n * COIN_BASE_CP[coin];
  }
  return total;
}

/** Exact equivalent amount of `coin` for a copper total (may be fractional). */
export function copperToCoin(totalCp: number, coin: DndCoin): number {
  if (!Number.isFinite(totalCp) || totalCp < 0) {
    throw new Error('Invalid copper total');
  }
  return totalCp / COIN_BASE_CP[coin];
}

export function copperToAllEquivalents(totalCp: number): CoinAmounts {
  return {
    cp: copperToCoin(totalCp, 'cp'),
    sp: copperToCoin(totalCp, 'sp'),
    ep: copperToCoin(totalCp, 'ep'),
    gp: copperToCoin(totalCp, 'gp'),
    pp: copperToCoin(totalCp, 'pp'),
  };
}

/**
 * Greedy integer breakdown of a non-negative copper total into PP→CP.
 * Remainder after PP/GP/EP/SP lands in CP.
 */
export function breakCopperIntoCoins(totalCp: number): CoinAmounts {
  if (!Number.isFinite(totalCp) || totalCp < 0) {
    throw new Error('Invalid copper total');
  }
  if (!Number.isInteger(totalCp)) {
    throw new Error('Integer copper required for physical breakdown');
  }
  let rem = totalCp;
  const pp = Math.floor(rem / COIN_BASE_CP.pp);
  rem -= pp * COIN_BASE_CP.pp;
  const gp = Math.floor(rem / COIN_BASE_CP.gp);
  rem -= gp * COIN_BASE_CP.gp;
  const ep = Math.floor(rem / COIN_BASE_CP.ep);
  rem -= ep * COIN_BASE_CP.ep;
  const sp = Math.floor(rem / COIN_BASE_CP.sp);
  rem -= sp * COIN_BASE_CP.sp;
  return { pp, gp, ep, sp, cp: rem };
}

export function exchangeCoins(
  amount: number,
  from: DndCoin,
  to: DndCoin
): number {
  if (!Number.isFinite(amount) || amount < 0) {
    throw new Error('Invalid amount');
  }
  return (amount * COIN_BASE_CP[from]) / COIN_BASE_CP[to];
}

export function formatCoinAmount(n: number): string {
  if (!Number.isFinite(n)) return '—';
  if (Number.isInteger(n)) return n.toLocaleString('en-US');
  const rounded = Math.round(n * 1e6) / 1e6;
  return rounded.toLocaleString('en-US', {
    maximumFractionDigits: 6,
    minimumFractionDigits: 0,
  });
}

export function calculateConvert(amounts: CoinAmounts): ConvertResult {
  const totalCp = purseToCopper(amounts);
  const equivalents = copperToAllEquivalents(totalCp);
  const summaryLines = [
    `Total value: ${formatCoinAmount(totalCp)} CP`,
    ...COIN_ORDER.map(
      (c) =>
        `= ${formatCoinAmount(equivalents[c])} ${COIN_SHORT[c]}`
    ),
  ];
  return { mode: 'convert', totalCp, equivalents, summaryLines };
}

export function calculateExchange(
  amount: number,
  from: DndCoin,
  to: DndCoin
): ExchangeResult {
  const result = exchangeCoins(amount, from, to);
  const ratio =
    COIN_BASE_CP[from] / COIN_BASE_CP[to];
  const ratioLabel = `1 ${COIN_SHORT[from]} = ${formatCoinAmount(ratio)} ${COIN_SHORT[to]}`;
  return {
    mode: 'exchange',
    amount,
    from,
    to,
    result,
    ratioLabel,
    summaryLines: [
      `${formatCoinAmount(amount)} ${COIN_SHORT[from]} = ${formatCoinAmount(result)} ${COIN_SHORT[to]}`,
      ratioLabel,
    ],
  };
}

export function calculateSplit(
  amounts: CoinAmounts,
  players: number
): SplitResult {
  if (!Number.isInteger(players) || players < 1) {
    throw new Error('Players must be a positive integer');
  }
  const totalCp = purseToCopper(amounts);
  const perPlayerCpExact = totalCp / players;
  /** Physical pool uses whole copper only; fractional copper stays in remainder. */
  const integerPool = Math.floor(totalCp);
  const fractionalCp = totalCp - integerPool;
  const perPlayerCpFloor = Math.floor(integerPool / players);
  const remainderCp =
    integerPool - perPlayerCpFloor * players + fractionalCp;
  const perPlayerCoins = breakCopperIntoCoins(perPlayerCpFloor);
  const remainderCoins = breakCopperIntoCoins(Math.floor(remainderCp));

  return {
    mode: 'split',
    totalCp,
    players,
    perPlayerCpExact,
    perPlayerCpFloor,
    remainderCp,
    perPlayerCoins,
    remainderCoins,
    summaryLines: [
      `Party total: ${formatCoinAmount(totalCp)} CP`,
      `Players: ${players}`,
      `Exact share: ${formatCoinAmount(perPlayerCpExact)} CP each`,
      `Integer share: ${formatCoinAmount(perPlayerCpFloor)} CP each`,
      `Remainder: ${formatCoinAmount(remainderCp)} CP`,
    ],
  };
}

export function formatResultSummary(
  result: ConvertResult | ExchangeResult | SplitResult,
  pageUrl: string
): string {
  const modeLabel =
    result.mode === 'convert'
      ? 'Convert Coins'
      : result.mode === 'exchange'
        ? 'Exchange Coins'
        : 'Split Money Between Players';
  return [
    'DnD Money Conversion',
    `Mode: ${modeLabel}`,
    ...result.summaryLines,
    MODEL_NOTE,
    DISCLAIMER,
    pageUrl,
  ].join('\n');
}
