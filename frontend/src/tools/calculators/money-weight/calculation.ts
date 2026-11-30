/**
 * Money Weight Calculator — pure engine (US denominations; No FX).
 */

import {
  ALL_DENOMINATIONS,
  GRAMS_PER_KILOGRAM,
  GRAMS_PER_METRIC_TONNE,
  GRAMS_PER_OUNCE,
  GRAMS_PER_POUND,
  MG_PER_GRAM,
  QUANTITY_BILL_IDS,
  QUANTITY_COIN_IDS,
  denominationForQuantityKey,
  getDenomination,
  requireDenomination,
  type CurrencyDenomination,
} from './denominations';
import type {
  AmountFitMode,
  LineBreakdown,
  MoneyWeightResult,
  PennyType,
  QuantityMap,
  WeightUnit,
} from './types';

export function roundN(n: number, digits: number): number {
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function calculateWeightGrams(
  quantity: number,
  weightPerPieceGrams: number
): number {
  if (!Number.isSafeInteger(quantity) || quantity < 0) {
    throw new Error('Invalid quantity');
  }
  if (!Number.isFinite(weightPerPieceGrams) || weightPerPieceGrams <= 0) {
    throw new Error('Invalid denomination weight');
  }
  const result = quantity * weightPerPieceGrams;
  if (!Number.isFinite(result)) {
    throw new Error('Weight exceeds supported range');
  }
  return result;
}

export function calculateCoinWeight(
  lines: { quantity: number; weightGrams: number }[]
): number {
  return lines.reduce(
    (s, l) => s + calculateWeightGrams(l.quantity, l.weightGrams),
    0
  );
}

export function calculateBanknoteWeight(
  lines: { quantity: number; weightGrams: number }[]
): number {
  return calculateCoinWeight(lines);
}

export function calculateTotalMoneyWeight(
  coinGrams: number,
  banknoteGrams: number
): number {
  const t = coinGrams + banknoteGrams;
  if (!Number.isFinite(t) || t < 0) throw new Error('Invalid total weight');
  return t;
}

export function calculateTotalMoneyValue(
  lines: { quantity: number; valueCents: number }[]
): number {
  let cents = 0;
  for (const l of lines) {
    if (!Number.isSafeInteger(l.quantity) || l.quantity < 0) {
      throw new Error('Invalid quantity');
    }
    const add = l.quantity * l.valueCents;
    if (!Number.isSafeInteger(add)) {
      throw new Error('Monetary value exceeds safe integer range');
    }
    cents += add;
    if (!Number.isSafeInteger(cents)) {
      throw new Error('Monetary value exceeds safe integer range');
    }
  }
  return cents;
}

export function calculateCurrencyPieceCount(
  lines: { quantity: number }[]
): number {
  let n = 0;
  for (const l of lines) {
    if (!Number.isSafeInteger(l.quantity) || l.quantity < 0) {
      throw new Error('Invalid quantity');
    }
    n += l.quantity;
    if (!Number.isSafeInteger(n)) {
      throw new Error('Piece count exceeds safe integer range');
    }
  }
  return n;
}

export function calculatePiecesFromAmount(
  amountCents: number,
  denom: CurrencyDenomination,
  fit: AmountFitMode
): {
  pieces: number;
  remainderCents: number;
  shortfallCents: number;
  excessCents: number;
  exactFit: boolean;
  warning: string | null;
} {
  if (!Number.isSafeInteger(amountCents) || amountCents < 0) {
    throw new Error('Invalid amount');
  }
  const v = denom.valueCents;
  if (v <= 0) throw new Error('Invalid denomination');

  if (fit === 'exact') {
    if (amountCents % v !== 0) {
      return {
        pieces: 0,
        remainderCents: amountCents % v,
        shortfallCents: 0,
        excessCents: 0,
        exactFit: false,
        warning: `Amount is not exactly divisible by ${denom.shortLabel}. Remainder ${formatMoneyCents(amountCents % v)}.`,
      };
    }
    return {
      pieces: amountCents / v,
      remainderCents: 0,
      shortfallCents: 0,
      excessCents: 0,
      exactFit: true,
      warning: null,
    };
  }

  if (fit === 'maxWhole') {
    const pieces = Math.floor(amountCents / v);
    const covered = pieces * v;
    return {
      pieces,
      remainderCents: amountCents - covered,
      shortfallCents: amountCents - covered,
      excessCents: 0,
      exactFit: amountCents === covered,
      warning:
        amountCents % v !== 0
          ? `Using maximum whole pieces leaves remainder ${formatMoneyCents(amountCents - covered)}.`
          : null,
    };
  }

  // minMeet
  if (amountCents === 0) {
    return {
      pieces: 0,
      remainderCents: 0,
      shortfallCents: 0,
      excessCents: 0,
      exactFit: true,
      warning: null,
    };
  }
  const pieces = Math.ceil(amountCents / v);
  const covered = pieces * v;
  return {
    pieces,
    remainderCents: 0,
    shortfallCents: 0,
    excessCents: covered - amountCents,
    exactFit: covered === amountCents,
    warning:
      covered > amountCents
        ? `Minimum pieces exceed the target by ${formatMoneyCents(covered - amountCents)}.`
        : null,
  };
}

export function estimatePiecesFromWeight(
  weightGrams: number,
  denom: CurrencyDenomination
): {
  pieces: number;
  estimatedValueCents: number;
  weightDiscrepancyGrams: number;
} {
  if (!Number.isFinite(weightGrams) || weightGrams < 0) {
    throw new Error('Invalid weight');
  }
  const raw = weightGrams / denom.weightGrams;
  const pieces = Math.round(raw);
  if (!Number.isSafeInteger(pieces) || pieces < 0) {
    throw new Error('Piece estimate out of range');
  }
  const used = pieces * denom.weightGrams;
  return {
    pieces,
    estimatedValueCents: pieces * denom.valueCents,
    weightDiscrepancyGrams: weightGrams - used,
  };
}

export function calculateValueFromWeight(
  weightGrams: number,
  denom: CurrencyDenomination
): number {
  return estimatePiecesFromWeight(weightGrams, denom).estimatedValueCents;
}

export function toGrams(value: number, unit: WeightUnit): number {
  if (!Number.isFinite(value) || value < 0) throw new Error('Invalid weight');
  switch (unit) {
    case 'mg':
      return value / MG_PER_GRAM;
    case 'g':
      return value;
    case 'kg':
      return value * GRAMS_PER_KILOGRAM;
    case 'oz':
      return value * GRAMS_PER_OUNCE;
    case 'lb':
      return value * GRAMS_PER_POUND;
    case 't':
      return value * GRAMS_PER_METRIC_TONNE;
  }
}

export function fromGrams(grams: number, unit: WeightUnit): number {
  if (!Number.isFinite(grams) || grams < 0) throw new Error('Invalid weight');
  switch (unit) {
    case 'mg':
      return grams * MG_PER_GRAM;
    case 'g':
      return grams;
    case 'kg':
      return grams / GRAMS_PER_KILOGRAM;
    case 'oz':
      return grams / GRAMS_PER_OUNCE;
    case 'lb':
      return grams / GRAMS_PER_POUND;
    case 't':
      return grams / GRAMS_PER_METRIC_TONNE;
  }
}

export function convertWeightUnits(
  value: number,
  from: WeightUnit,
  to: WeightUnit
): number {
  return fromGrams(toGrams(value, from), to);
}

export function generateDenominationBreakdown(
  quantities: QuantityMap,
  pennyType: PennyType
): LineBreakdown[] {
  const lines: LineBreakdown[] = [];
  for (const key of [...QUANTITY_COIN_IDS, ...QUANTITY_BILL_IDS]) {
    const raw = quantities[key];
    const q = Number(raw);
    if (!Number.isSafeInteger(q) || q < 0) {
      throw new Error(`Invalid quantity for ${key}`);
    }
    if (q === 0) continue;
    const d = denominationForQuantityKey(key, pennyType);
    lines.push({
      id: d.id,
      label: d.label,
      kind: d.kind,
      quantity: q,
      valueCents: q * d.valueCents,
      weightGrams: calculateWeightGrams(q, d.weightGrams),
      approximate: d.approximate,
    });
  }
  return lines;
}

export function compareDenominationWeights(
  amountCents: number,
  denomIds: string[]
): MoneyWeightResult['compare'] {
  if (!Number.isSafeInteger(amountCents) || amountCents < 0) {
    throw new Error('Invalid compare amount');
  }
  const rows = denomIds.map((id) => {
    const d = requireDenomination(id);
    if (amountCents % d.valueCents !== 0) {
      return {
        id: d.id,
        label: d.label,
        pieces: null as number | null,
        weightGrams: null as number | null,
        exact: false,
      };
    }
    const pieces = amountCents / d.valueCents;
    return {
      id: d.id,
      label: d.label,
      pieces,
      weightGrams: calculateWeightGrams(pieces, d.weightGrams),
      exact: true,
    };
  });
  let lightestId: string | null = null;
  let minW = Infinity;
  for (const r of rows) {
    if (r.weightGrams != null && r.weightGrams < minW) {
      minW = r.weightGrams;
      lightestId = r.id;
    }
  }
  return { amountCents, rows, lightestId };
}

export function formatMoneyCents(cents: number): string {
  const neg = cents < 0;
  const a = Math.abs(cents);
  const dollars = Math.floor(a / 100);
  const rem = a % 100;
  const body = `$${dollars.toLocaleString('en-US')}.${String(rem).padStart(2, '0')}`;
  return neg ? `−${body}` : body;
}

export function formatWeight(grams: number, unit: WeightUnit, digits = 6): string {
  const v = fromGrams(grams, unit);
  const rounded = roundN(v, digits);
  return `${rounded.toLocaleString('en-US', {
    maximumFractionDigits: digits,
  })} ${unit}`;
}

export function formatWeightMulti(grams: number): string {
  return [
    formatWeight(grams, 'g', 6),
    formatWeight(grams, 'kg', 6),
    formatWeight(grams, 'lb', 6),
  ].join('\n');
}

function summarizeLines(lines: LineBreakdown[]): Omit<
  MoneyWeightResult,
  | 'mode'
  | 'pieces'
  | 'remainderCents'
  | 'shortfallCents'
  | 'excessCents'
  | 'weightDiscrepancyGrams'
  | 'exactFit'
  | 'warning'
  | 'compare'
> {
  const coins = lines.filter((l) => l.kind === 'coin');
  const bills = lines.filter((l) => l.kind === 'banknote');
  const coinW = coins.reduce((s, l) => s + l.weightGrams, 0);
  const billW = bills.reduce((s, l) => s + l.weightGrams, 0);
  const coinValueCents = coins.reduce((s, l) => s + l.valueCents, 0);
  const banknoteValueCents = bills.reduce((s, l) => s + l.valueCents, 0);
  return {
    totalValueCents: coinValueCents + banknoteValueCents,
    coinValueCents,
    banknoteValueCents,
    coinCount: coins.reduce((s, l) => s + l.quantity, 0),
    banknoteCount: bills.reduce((s, l) => s + l.quantity, 0),
    pieceCount: calculateCurrencyPieceCount(lines),
    coinWeightGrams: coinW,
    banknoteWeightGrams: billW,
    totalWeightGrams: calculateTotalMoneyWeight(coinW, billW),
    lines,
    banknoteWeightApproximate: bills.some((l) => l.approximate),
  };
}

export function computeFromDenominations(
  quantities: QuantityMap,
  pennyType: PennyType
): MoneyWeightResult {
  const lines = generateDenominationBreakdown(quantities, pennyType);
  const base = summarizeLines(lines);
  return {
    mode: 'fromDenominations',
    ...base,
    pieces: null,
    remainderCents: null,
    shortfallCents: null,
    excessCents: null,
    weightDiscrepancyGrams: null,
    exactFit: null,
    warning: null,
    compare: null,
  };
}

export function computeFromAmount(
  amountCents: number,
  denomId: string,
  fit: AmountFitMode
): MoneyWeightResult {
  const denom = requireDenomination(denomId);
  const fitResult = calculatePiecesFromAmount(amountCents, denom, fit);
  const lines: LineBreakdown[] =
    fitResult.pieces > 0
      ? [
          {
            id: denom.id,
            label: denom.label,
            kind: denom.kind,
            quantity: fitResult.pieces,
            valueCents: fitResult.pieces * denom.valueCents,
            weightGrams: calculateWeightGrams(
              fitResult.pieces,
              denom.weightGrams
            ),
            approximate: denom.approximate,
          },
        ]
      : [];
  const base = summarizeLines(lines);
  return {
    mode: 'fromAmount',
    ...base,
    pieces: fitResult.pieces,
    remainderCents: fitResult.remainderCents,
    shortfallCents: fitResult.shortfallCents,
    excessCents: fitResult.excessCents,
    weightDiscrepancyGrams: null,
    exactFit: fitResult.exactFit,
    warning: fitResult.warning,
    compare: null,
  };
}

export function computeFromWeight(
  weightGrams: number,
  denomId: string
): MoneyWeightResult {
  const denom = requireDenomination(denomId);
  const est = estimatePiecesFromWeight(weightGrams, denom);
  const lines: LineBreakdown[] =
    est.pieces > 0
      ? [
          {
            id: denom.id,
            label: denom.label,
            kind: denom.kind,
            quantity: est.pieces,
            valueCents: est.estimatedValueCents,
            weightGrams: calculateWeightGrams(est.pieces, denom.weightGrams),
            approximate: true,
          },
        ]
      : [];
  const base = summarizeLines(lines);
  return {
    mode: 'fromWeight',
    ...base,
    pieces: est.pieces,
    remainderCents: null,
    shortfallCents: null,
    excessCents: null,
    weightDiscrepancyGrams: est.weightDiscrepancyGrams,
    exactFit: Math.abs(est.weightDiscrepancyGrams) < 1e-9,
    warning:
      'Reverse weight→value is an estimate. Weight alone does not authenticate cash or prove an exact amount.',
    compare: null,
  };
}

export function attachCompare(
  result: MoneyWeightResult,
  amountCents: number
): MoneyWeightResult {
  const billIds = [
    'bill-1',
    'bill-10',
    'bill-20',
    'bill-50',
    'bill-100',
  ];
  return {
    ...result,
    compare: compareDenominationWeights(amountCents, billIds),
  };
}

export function formatResultSummary(
  result: MoneyWeightResult,
  pageUrl: string
): string {
  return [
    'Omega Calculators',
    'Money Weight Calculator',
    '',
    'Currency: US Dollar',
    '',
    `Total Value: ${formatMoneyCents(result.totalValueCents)}`,
    `Pieces: ${result.pieceCount.toLocaleString('en-US')}`,
    '',
    'Estimated Weight:',
    formatWeightMulti(result.totalWeightGrams),
    result.banknoteWeightApproximate
      ? '(Banknote weight is approximate ~1 g/note.)'
      : '',
    '',
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}

export { getDenomination, ALL_DENOMINATIONS };
