/**
 * Pure wizarding-currency engine — Knuts as base unit (bigint).
 */

import {
  KNUTS_PER_GALLEON,
  KNUTS_PER_SICKLE,
  MODEL_NOTE,
  SICKLES_PER_GALLEON,
  type Denomination,
  type HarryPotterCurrencyResult,
  type WizardingCurrency,
} from './types';

export {
  KNUTS_PER_GALLEON,
  KNUTS_PER_SICKLE,
  SICKLES_PER_GALLEON,
};

export function totalKnutsFromParts(
  galleons: bigint,
  sickles: bigint,
  knuts: bigint
): bigint {
  return galleons * KNUTS_PER_GALLEON + sickles * KNUTS_PER_SICKLE + knuts;
}

export function normalizeFromKnuts(total: bigint): WizardingCurrency {
  if (total < 0n) {
    throw new RangeError('total knuts must be nonnegative');
  }
  const galleons = total / KNUTS_PER_GALLEON;
  const rem = total % KNUTS_PER_GALLEON;
  const sickles = rem / KNUTS_PER_SICKLE;
  const knuts = rem % KNUTS_PER_SICKLE;
  return { galleons, sickles, knuts };
}

export function denomsToKnuts(
  amount: bigint,
  denomination: Denomination
): bigint {
  if (amount < 0n) throw new RangeError('amount must be nonnegative');
  switch (denomination) {
    case 'galleons':
      return amount * KNUTS_PER_GALLEON;
    case 'sickles':
      return amount * KNUTS_PER_SICKLE;
    case 'knuts':
      return amount;
    default:
      return 0n;
  }
}

/** Exact rational a/b as reduced "num/den" string when not integer. */
export function formatExactRational(numer: bigint, denom: bigint): string {
  if (denom === 0n) return '—';
  if (numer === 0n) return '0';
  const g = gcd(abs(numer), abs(denom));
  const n = numer / g;
  const d = denom / g;
  if (d === 1n) return n.toString();
  if (n < 0n && d < 0n) return `${(-n).toString()}/${(-d).toString()}`;
  if (d < 0n) return `${(-n).toString()}/${(-d).toString()}`;
  return `${n.toString()}/${d.toString()}`;
}

export function formatApproxDecimal(
  numer: bigint,
  denom: bigint,
  places = 6
): string {
  if (denom === 0n) return '—';
  const neg = numer < 0n !== denom < 0n;
  const n = abs(numer);
  const d = abs(denom);
  const scale = 10n ** BigInt(places);
  // round half up at the last displayed place
  let scaled = (n * scale * 10n) / d;
  const remDigit = scaled % 10n;
  scaled = scaled / 10n + (remDigit >= 5n ? 1n : 0n);
  const whole = scaled / scale;
  let frac = (scaled % scale).toString().padStart(places, '0');
  frac = frac.replace(/0+$/, '');
  const body = frac.length > 0 ? `${whole.toString()}.${frac}` : whole.toString();
  return neg ? `-${body}` : body;
}

function abs(n: bigint): bigint {
  return n < 0n ? -n : n;
}

function gcd(a: bigint, b: bigint): bigint {
  let x = a;
  let y = b;
  while (y !== 0n) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x;
}

export function formatNormalized(c: WizardingCurrency): string {
  return `${c.galleons.toString()} Galleon${c.galleons === 1n ? '' : 's'}, ${c.sickles.toString()} Sickle${c.sickles === 1n ? '' : 's'}, and ${c.knuts.toString()} Knut${c.knuts === 1n ? '' : 's'}`;
}

export function calculateFromParts(
  galleons: bigint,
  sickles: bigint,
  knuts: bigint
): HarryPotterCurrencyResult {
  const total = totalKnutsFromParts(galleons, sickles, knuts);
  const normalized = normalizeFromKnuts(total);
  return buildResult(total, normalized, galleons, sickles, knuts);
}

export function calculateFromDenomination(
  amount: bigint,
  denomination: Denomination
): HarryPotterCurrencyResult {
  const total = denomsToKnuts(amount, denomination);
  const normalized = normalizeFromKnuts(total);
  const g = denomination === 'galleons' ? amount : 0n;
  const s = denomination === 'sickles' ? amount : 0n;
  const k = denomination === 'knuts' ? amount : 0n;
  return buildResult(total, normalized, g, s, k);
}

function buildResult(
  total: bigint,
  normalized: WizardingCurrency,
  inG: bigint,
  inS: bigint,
  inK: bigint
): HarryPotterCurrencyResult {
  const breakdownLines = [
    `Total Knuts = (${inG.toString()} × 493) + (${inS.toString()} × 29) + ${inK.toString()}`,
    `= ${total.toString()} Knuts`,
    `Normalized: ${formatNormalized(normalized)}`,
    `Check: (${normalized.galleons.toString()} × 493) + (${normalized.sickles.toString()} × 29) + ${normalized.knuts.toString()} = ${totalKnutsFromParts(normalized.galleons, normalized.sickles, normalized.knuts).toString()}`,
  ];

  return {
    totalKnuts: total,
    normalized,
    totalSicklesExact: formatExactRational(total, KNUTS_PER_SICKLE),
    totalGalleonsExact: formatExactRational(total, KNUTS_PER_GALLEON),
    totalSicklesApprox: formatApproxDecimal(total, KNUTS_PER_SICKLE, 6),
    totalGalleonsApprox: formatApproxDecimal(total, KNUTS_PER_GALLEON, 6),
    breakdownLines,
    displayNormalized: formatNormalized(normalized),
    modelNote: MODEL_NOTE,
  };
}

export function formatResultSummary(
  result: HarryPotterCurrencyResult,
  pageUrl: string
): string {
  return [
    'Harry Potter Currency Calculator',
    'Omega Calculators',
    '',
    `Normalized: ${result.displayNormalized}`,
    `Total: ${result.totalKnuts.toString()} Knuts`,
    `Exact Sickles: ${result.totalSicklesExact}`,
    `Exact Galleons: ${result.totalGalleonsExact}`,
    '',
    ...result.breakdownLines,
    '',
    result.modelNote,
    '',
    pageUrl,
  ].join('\n');
}
