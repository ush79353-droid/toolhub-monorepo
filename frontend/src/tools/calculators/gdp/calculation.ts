/**
 * GDP (expenditure approach): GDP = C + I + G + (X − M)
 * Magnitudes normalize to base currency units before summing.
 * Currency is denomination only (no FX).
 */

import {
  DISCLAIMER,
  GDP_MAGNITUDE_OPTIONS,
  MODEL_NOTE,
  type GdpInput,
  type GdpMagnitude,
  type GdpResult,
} from './types';

export function magnitudeFactor(magnitude: GdpMagnitude): number {
  return GDP_MAGNITUDE_OPTIONS.find((o) => o.id === magnitude)?.factor ?? 1;
}

export function normalizeEconomicValue(
  amount: number,
  magnitude: GdpMagnitude,
): number {
  return amount * magnitudeFactor(magnitude);
}

export function calculateNetExports(exports: number, imports: number): number {
  return exports - imports;
}

export function calculateGDP(
  consumption: number,
  investment: number,
  government: number,
  netExports: number,
): number {
  return consumption + investment + government + netExports;
}

export function magnitudeLabel(magnitude: GdpMagnitude): string {
  return (
    GDP_MAGNITUDE_OPTIONS.find((o) => o.id === magnitude)?.label.toLowerCase() ??
    magnitude
  );
}

/** Pick shared display magnitude when all inputs match; else units. */
export function pickDisplayMagnitude(
  mags: readonly GdpMagnitude[],
): GdpMagnitude {
  if (mags.length === 0) return 'units';
  const first = mags[0]!;
  return mags.every((m) => m === first) ? first : 'units';
}

export function toDisplayUnits(
  base: number,
  magnitude: GdpMagnitude,
): number {
  return base / magnitudeFactor(magnitude);
}

export function formatScaledAmount(
  value: number,
  magnitude: GdpMagnitude,
  currency: string,
): string {
  const abs = Math.abs(value);
  const digits = abs >= 100 ? 2 : abs >= 1 ? 4 : 6;
  const body = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: digits,
    minimumFractionDigits: 0,
  }).format(value);
  if (magnitude === 'units') return `${body} ${currency}`;
  return `${body} ${magnitudeLabel(magnitude)} ${currency}`;
}

function parseNonNeg(raw: string, label: string): number {
  const trimmed = raw.trim();
  if (trimmed === '') throw new Error(`Enter ${label}.`);
  const n = Number(trimmed);
  if (!Number.isFinite(n)) throw new Error(`${label} must be a valid number.`);
  if (n < 0) throw new Error(`${label} cannot be negative.`);
  return n;
}

export function calculateGdpExpenditure(input: GdpInput): GdpResult {
  const cIn = parseNonNeg(input.consumption, 'consumption');
  const iIn = parseNonNeg(input.investment, 'investment');
  const gIn = parseNonNeg(input.government, 'government purchases');
  const xIn = parseNonNeg(input.exports, 'exports');
  const mIn = parseNonNeg(input.imports, 'imports');

  const cBase = normalizeEconomicValue(cIn, input.consumptionMag);
  const iBase = normalizeEconomicValue(iIn, input.investmentMag);
  const gBase = normalizeEconomicValue(gIn, input.governmentMag);
  const xBase = normalizeEconomicValue(xIn, input.exportsMag);
  const mBase = normalizeEconomicValue(mIn, input.importsMag);

  const nxBase = calculateNetExports(xBase, mBase);
  const gdpBase = calculateGDP(cBase, iBase, gBase, nxBase);

  const displayMagnitude = pickDisplayMagnitude([
    input.consumptionMag,
    input.investmentMag,
    input.governmentMag,
    input.exportsMag,
    input.importsMag,
  ]);

  const cDisplay = toDisplayUnits(cBase, displayMagnitude);
  const iDisplay = toDisplayUnits(iBase, displayMagnitude);
  const gDisplay = toDisplayUnits(gBase, displayMagnitude);
  const xDisplay = toDisplayUnits(xBase, displayMagnitude);
  const mDisplay = toDisplayUnits(mBase, displayMagnitude);
  const nxDisplay = toDisplayUnits(nxBase, displayMagnitude);
  const gdpDisplay = toDisplayUnits(gdpBase, displayMagnitude);

  const currency = input.currency;
  const formattedGdp = formatScaledAmount(
    gdpDisplay,
    displayMagnitude,
    currency,
  );
  const formattedNx = formatScaledAmount(nxDisplay, displayMagnitude, currency);

  const formulaBreakdown = [
    'GDP = C + I + G + (X − M)',
    `GDP = ${formatPlain(cDisplay)} + ${formatPlain(iDisplay)} + ${formatPlain(gDisplay)} + (${formatPlain(xDisplay)} − ${formatPlain(mDisplay)})`,
    `GDP = ${formatPlain(gdpDisplay)} ${magnitudeLabel(displayMagnitude)} ${currency}`,
  ].join('\n');

  let tradeInterpretation: string;
  if (nxBase > 0) {
    tradeInterpretation =
      'Your economy has a trade surplus because exports exceed imports.';
  } else if (nxBase < 0) {
    tradeInterpretation =
      'Your economy has a trade deficit because imports exceed exports.';
  } else {
    tradeInterpretation =
      'Exports and imports are equal, resulting in zero net exports.';
  }

  const summaryText = [
    'GDP Calculator — Omega Calculators',
    `Currency (denomination): ${currency}`,
    `Consumption: ${formatScaledAmount(cDisplay, displayMagnitude, currency)}`,
    `Investment: ${formatScaledAmount(iDisplay, displayMagnitude, currency)}`,
    `Government purchases: ${formatScaledAmount(gDisplay, displayMagnitude, currency)}`,
    `Exports: ${formatScaledAmount(xDisplay, displayMagnitude, currency)}`,
    `Imports: ${formatScaledAmount(mDisplay, displayMagnitude, currency)}`,
    `Net exports: ${formattedNx}`,
    `Gross domestic product: ${formattedGdp}`,
    '',
    formulaBreakdown,
    tradeInterpretation,
    '',
    MODEL_NOTE,
    DISCLAIMER,
  ].join('\n');

  return {
    currency,
    displayMagnitude,
    cBase,
    iBase,
    gBase,
    xBase,
    mBase,
    nxBase,
    gdpBase,
    cDisplay,
    iDisplay,
    gDisplay,
    xDisplay,
    mDisplay,
    nxDisplay,
    gdpDisplay,
    formattedGdp,
    formattedNx,
    formulaBreakdown,
    tradeInterpretation,
    summaryText,
  };
}

function formatPlain(value: number): string {
  const abs = Math.abs(value);
  const digits = abs >= 100 ? 2 : abs >= 1 ? 4 : 6;
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: digits,
    minimumFractionDigits: 0,
  }).format(value);
}
