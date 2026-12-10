/**
 * Expanded form — string digit place-value engine (pure, no float math).
 */

import {
  DISCLAIMER,
  MAX_FRAC_DIGITS,
  MAX_INT_DIGITS,
  MODEL_NOTE,
  type ExpandedFormInput,
  type ExpandedFormResult,
  type NumberKind,
  type PlaceEntry,
} from './types';

export { DISCLAIMER, MAX_FRAC_DIGITS, MAX_INT_DIGITS, MODEL_NOTE };

const INT_PLACE_NAMES = [
  'ones',
  'tens',
  'hundreds',
  'thousands',
  'ten thousands',
  'hundred thousands',
  'millions',
  'ten millions',
  'hundred millions',
  'billions',
  'ten billions',
  'hundred billions',
  'trillions',
  'ten trillions',
  'hundred trillions',
] as const;

const FRAC_PLACE_NAMES = [
  'tenths',
  'hundredths',
  'thousandths',
  'ten-thousandths',
  'hundred-thousandths',
  'millionths',
  'ten-millionths',
  'hundred-millionths',
  'billionths',
  'ten-billionths',
  'hundred-billionths',
  'trillionths',
] as const;

export type ParseOk = {
  ok: true;
  negative: boolean;
  intDigits: string;
  fracDigits: string;
  display: string;
  hasDecimal: boolean;
};

export type ParseErr = {
  ok: false;
  reason: 'empty' | 'invalid' | 'too_large' | 'decimal_not_allowed';
};

export function parseNumberInput(
  raw: string,
  kind: NumberKind,
): ParseOk | ParseErr {
  let t = raw.trim().replace(/,/g, '').replace(/\s+/g, '');
  if (!t) return { ok: false, reason: 'empty' };

  let negative = false;
  if (t.startsWith('-')) {
    negative = true;
    t = t.slice(1);
  } else if (t.startsWith('+')) {
    t = t.slice(1);
  }

  if (!t || /e/i.test(t)) return { ok: false, reason: 'invalid' };
  if (!/^\d*\.?\d*$/.test(t) || t === '.') return { ok: false, reason: 'invalid' };

  const hasDecimal = t.includes('.');
  if (kind === 'whole' && hasDecimal) {
    return { ok: false, reason: 'decimal_not_allowed' };
  }

  const split = hasDecimal ? t.split('.') : [t, ''];
  let intPart = split[0] || '0';
  const fracPart = split[1] ?? '';
  // strip leading zeros but keep single 0
  intPart = intPart.replace(/^0+(?=\d)/, '') || '0';
  // keep fractional digits as entered (trim only trailing? prompt says preserve trailing zeros where appropriate — keep as typed)
  if (fracPart.length > MAX_FRAC_DIGITS) {
    return { ok: false, reason: 'too_large' };
  }
  if (intPart.length > MAX_INT_DIGITS) {
    return { ok: false, reason: 'too_large' };
  }

  const display =
    (negative ? '-' : '') +
    intPart +
    (hasDecimal || fracPart.length ? `.${fracPart}` : '');

  return {
    ok: true,
    negative,
    intDigits: intPart,
    fracDigits: fracPart,
    display,
    hasDecimal: hasDecimal || fracPart.length > 0,
  };
}

function intPlaceName(exp: number): string {
  return INT_PLACE_NAMES[exp] ?? `10^${exp}`;
}

function fracPlaceName(place: number): string {
  // place 1 = tenths
  return FRAC_PLACE_NAMES[place - 1] ?? `10^−${place}`;
}

function intValueLabel(digit: number, exp: number): string {
  if (digit === 0) return '0';
  if (exp === 0) return String(digit);
  return `${digit}${'0'.repeat(exp)}`;
}

function fracValueLabel(digit: number, place: number): string {
  if (digit === 0) return '0';
  return `0.${'0'.repeat(place - 1)}${digit}`;
}

function powerTenLabel(exp: number): string {
  if (exp === 0) return '1';
  if (exp > 0) return `1${'0'.repeat(exp)}`;
  return `0.${'0'.repeat(-exp - 1)}1`;
}

export function buildPlaceEntries(
  intDigits: string,
  fracDigits: string,
): PlaceEntry[] {
  const places: PlaceEntry[] = [];
  const n = intDigits.length;
  for (let i = 0; i < n; i++) {
    const digit = Number(intDigits[i]!);
    const exp = n - 1 - i;
    const valueLabel = intValueLabel(digit, exp);
    places.push({
      digit,
      placeName: intPlaceName(exp),
      exponent: exp,
      valueLabel,
      calculation: `${digit} × ${powerTenLabel(exp)}`,
      nonzero: digit !== 0,
    });
  }
  for (let i = 0; i < fracDigits.length; i++) {
    const digit = Number(fracDigits[i]!);
    const place = i + 1;
    const exp = -place;
    const valueLabel = fracValueLabel(digit, place);
    places.push({
      digit,
      placeName: fracPlaceName(place),
      exponent: exp,
      valueLabel,
      calculation: `${digit} × ${powerTenLabel(exp)}`,
      nonzero: digit !== 0,
    });
  }
  return places;
}

/** Reconstruct number string from places (absolute). */
export function reconstructFromPlaces(
  places: readonly PlaceEntry[],
): string {
  // Scale to max fractional depth
  let maxFrac = 0;
  for (const p of places) {
    if (p.exponent < 0) maxFrac = Math.max(maxFrac, -p.exponent);
  }
  let total = 0n;
  const scale = 10n ** BigInt(maxFrac);
  for (const p of places) {
    if (!p.nonzero) continue;
    if (p.exponent >= 0) {
      total += BigInt(p.digit) * 10n ** BigInt(p.exponent) * scale;
    } else {
      const place = -p.exponent;
      total += BigInt(p.digit) * 10n ** BigInt(maxFrac - place);
    }
  }
  if (maxFrac === 0) return total.toString();
  const neg = total < 0n;
  const abs = neg ? -total : total;
  const s = abs.toString().padStart(maxFrac + 1, '0');
  const intPart = s.slice(0, -maxFrac) || '0';
  const fracPart = s.slice(-maxFrac);
  return `${neg ? '-' : ''}${intPart}.${fracPart}`;
}

function normalizeCompare(a: string, b: string): boolean {
  // Compare numeric string equality ignoring trailing frac zeros
  const na = normalizeDisplay(a);
  const nb = normalizeDisplay(b);
  return na === nb;
}

function normalizeDisplay(s: string): string {
  let t = s.trim();
  let neg = false;
  if (t.startsWith('-')) {
    neg = true;
    t = t.slice(1);
  }
  if (!t.includes('.')) {
    t = t.replace(/^0+(?=\d)/, '') || '0';
    return (neg && t !== '0' ? '-' : '') + t;
  }
  let [i = '0', f = ''] = t.split('.');
  i = i.replace(/^0+(?=\d)/, '') || '0';
  f = f.replace(/0+$/, '');
  if (!f) return (neg && i !== '0' ? '-' : '') + i;
  return (neg ? '-' : '') + i + '.' + f;
}

export function formatExpandedSum(
  places: readonly PlaceEntry[],
  negative: boolean,
): string {
  const terms = places.filter((p) => p.nonzero).map((p) => p.valueLabel);
  if (!terms.length) return '0';
  const body = terms.join('+');
  return negative ? `−(${body})` : body;
}

export function formatExpandedMultiplication(
  places: readonly PlaceEntry[],
  negative: boolean,
): string {
  const terms = places
    .filter((p) => p.nonzero)
    .map((p) => `${p.digit}×${powerTenLabel(p.exponent)}`);
  if (!terms.length) return '0';
  const body = terms.join('+');
  return negative ? `−(${body})` : body;
}

export function formatExpandedExponential(
  places: readonly PlaceEntry[],
  negative: boolean,
): string {
  const terms = places
    .filter((p) => p.nonzero)
    .map((p) => {
      const exp = p.exponent;
      const expLabel = exp < 0 ? `10^(${exp})` : `10^${exp}`;
      return `${p.digit}×${expLabel}`;
    });
  if (!terms.length) return '0';
  const body = terms.join('+');
  return negative ? `−(${body})` : body;
}

export function buildExpandedFormResult(
  parsed: ParseOk,
  kind: NumberKind,
): ExpandedFormResult {
  const places = buildPlaceEntries(parsed.intDigits, parsed.fracDigits);
  const nonzero = places.filter((p) => p.nonzero);
  const expandedSum = formatExpandedSum(places, parsed.negative);
  const expandedMultiplication = formatExpandedMultiplication(
    places,
    parsed.negative,
  );
  const expandedExponential = formatExpandedExponential(
    places,
    parsed.negative,
  );

  const absRecon = reconstructFromPlaces(places);
  const reconstructed =
    parsed.negative && absRecon !== '0' ? `-${absRecon}` : absRecon;
  const verified = normalizeCompare(parsed.display, reconstructed);

  const primaryResult = `${parsed.display} = ${expandedSum}`;

  const steps: string[] = [
    `Step 1 — Digits: ${[...parsed.intDigits, ...(parsed.fracDigits ? ['.', ...parsed.fracDigits] : [])].join(' ')}`,
    'Step 2 — Place values:',
    ...places.map(
      (p) =>
        `  ${p.digit} in the ${p.placeName} place → ${p.calculation} = ${p.valueLabel}`,
    ),
    `Step 3 — Expanded sum (nonzero): ${expandedSum}`,
    `Step 4 — Multiplication form: ${expandedMultiplication}`,
    `Step 5 — Exponential form: ${expandedExponential}`,
    verified
      ? `Step 6 — Verify: reconstructed ${reconstructed} matches input ✓`
      : `Step 6 — Verify failed: got ${reconstructed}`,
  ];

  return {
    displayInput: parsed.display,
    wasNegative: parsed.negative,
    kind,
    places,
    nonzeroPlaces: nonzero,
    expandedSum,
    expandedMultiplication,
    expandedExponential,
    primaryResult,
    digitCount: places.length,
    nonzeroCount: nonzero.length,
    verified,
    reconstructed,
    steps,
    secondaryLines: [
      `Standard: ${parsed.display}`,
      `Expanded: ${expandedSum}`,
      `Multiplication: ${expandedMultiplication}`,
      `Exponential: ${expandedExponential}`,
      `Digits: ${places.length} · nonzero places: ${nonzero.length}`,
      verified ? 'Verified: exact match' : 'Verification failed',
    ],
    explanation: verified
      ? `${parsed.display} expands to ${expandedSum} using base-ten place values.`
      : 'Could not verify reconstruction.',
  };
}

export function formatResultSummary(
  result: ExpandedFormResult,
  pageUrl: string,
): string {
  return [
    result.primaryResult,
    ...result.secondaryLines,
    ...result.steps,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
