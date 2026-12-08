/**
 * Numbers to Words — pure engine (string/BigInt; no float for integers).
 */

import {
  CURRENCIES,
  type CurrencyCode,
  type DecimalMode,
  type EnglishVariant,
  type LetterCase,
  type NumberingSystem,
  type NumbersToWordsResult,
  type CheckMinorStyle,
} from './types';

/** Max integer digit length (through vigintillion short-scale groups). */
export const MAX_INTEGER_DIGITS = 66;
export const MAX_DECIMAL_DIGITS_FRACTIONAL = 6;

const ONES = [
  'zero',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'eleven',
  'twelve',
  'thirteen',
  'fourteen',
  'fifteen',
  'sixteen',
  'seventeen',
  'eighteen',
  'nineteen',
] as const;

const TENS = [
  '',
  '',
  'twenty',
  'thirty',
  'forty',
  'fifty',
  'sixty',
  'seventy',
  'eighty',
  'ninety',
] as const;

/** Short-scale names for 10^(3*i), i ≥ 1 */
const INTL_SCALES = [
  'thousand',
  'million',
  'billion',
  'trillion',
  'quadrillion',
  'quintillion',
  'sextillion',
  'septillion',
  'octillion',
  'nonillion',
  'decillion',
  'undecillion',
  'duodecillion',
  'tredecillion',
  'quattuordecillion',
  'quindecillion',
  'sexdecillion',
  'septendecillion',
  'octodecillion',
  'novemdecillion',
  'vigintillion',
] as const;

const FRACTION_PLACES = [
  '',
  'tenth',
  'hundredth',
  'thousandth',
  'ten-thousandth',
  'hundred-thousandth',
  'millionth',
] as const;

export interface ParsedNumber {
  negative: boolean;
  integerDigits: string;
  decimalDigits: string | null;
}

export function normalizeNumericString(raw: string): string {
  return raw.trim().replace(/\s+/g, '');
}

export function validateNumericInput(
  raw: string,
  numbering: NumberingSystem
): { ok: true; normalized: string } | { ok: false; message: string } {
  const t = normalizeNumericString(raw);
  if (t === '') return { ok: false, message: 'Enter a number.' };
  if (/[eE]/.test(t)) {
    return { ok: false, message: 'Scientific notation is not supported.' };
  }
  if (/infinity|nan/i.test(t)) {
    return { ok: false, message: 'Infinity and NaN are not supported.' };
  }

  let body = t;
  if (body.startsWith('+')) body = body.slice(1);
  const neg = body.startsWith('-');
  if (neg) body = body.slice(1);
  if (body.startsWith('-') || body.includes('--')) {
    return { ok: false, message: 'Invalid negative sign.' };
  }

  if (body.includes(',')) {
    const check = validateGrouping(body, numbering);
    if (!check.ok) return check;
    body = body.replace(/,/g, '');
  }

  if (!/^\d*\.?\d+$/.test(body) && !/^\.\d+$/.test(body)) {
    return { ok: false, message: 'Enter a valid number (digits and optional decimal).' };
  }
  if ((body.match(/\./g) || []).length > 1) {
    return { ok: false, message: 'Only one decimal point is allowed.' };
  }

  return { ok: true, normalized: (neg ? '-' : '') + body };
}

function validateGrouping(
  body: string,
  numbering: NumberingSystem
): { ok: true } | { ok: false; message: string } {
  const [intPart] = body.split('.');
  if (!intPart || !intPart.includes(',')) return { ok: true };
  if (!/^\d{1,3}(,\d{2,3})*$/.test(intPart) && numbering === 'indian') {
    // Indian: 1,23,456 or 12,34,567
    if (!/^\d{1,2}(,\d{2})*(,\d{3})?$/.test(intPart) && !/^\d{1,3}(,\d{2})*$/.test(intPart)) {
      // Allow either last group of 3 then pairs, or all pairs after first
      if (!isValidIndianGrouping(intPart)) {
        return {
          ok: false,
          message: 'Invalid Indian-style grouping (e.g. 1,23,45,678).',
        };
      }
    }
  }
  if (numbering === 'international') {
    if (!/^\d{1,3}(,\d{3})*$/.test(intPart)) {
      return {
        ok: false,
        message: 'Invalid international grouping (e.g. 1,234,567).',
      };
    }
  } else if (!isValidIndianGrouping(intPart)) {
    return {
      ok: false,
      message: 'Invalid Indian-style grouping (e.g. 1,23,45,678).',
    };
  }
  return { ok: true };
}

function isValidIndianGrouping(intPart: string): boolean {
  // 12,34,56,789 → groups from right: 789, then pairs
  const digits = intPart.replace(/,/g, '');
  if (!/^\d+$/.test(digits)) return false;
  let rebuilt = '';
  if (digits.length <= 3) return intPart === digits;
  const last3 = digits.slice(-3);
  let rest = digits.slice(0, -3);
  const groups: string[] = [last3];
  while (rest.length > 0) {
    groups.unshift(rest.slice(-2));
    rest = rest.slice(0, -2);
  }
  rebuilt = groups.join(',');
  return rebuilt === intPart;
}

export function parseNumericInput(
  raw: string,
  numbering: NumberingSystem
):
  | { ok: true; parsed: ParsedNumber }
  | { ok: false; message: string } {
  const v = validateNumericInput(raw, numbering);
  if (!v.ok) return v;
  return splitIntegerAndDecimal(v.normalized);
}

export function splitIntegerAndDecimal(
  normalized: string
):
  | { ok: true; parsed: ParsedNumber }
  | { ok: false; message: string } {
  let body = normalized;
  const negative = body.startsWith('-');
  if (negative) body = body.slice(1);

  let integerDigits: string;
  let decimalDigits: string | null = null;

  if (body.startsWith('.')) {
    integerDigits = '0';
    decimalDigits = body.slice(1);
  } else if (body.includes('.')) {
    const [a, b] = body.split('.');
    integerDigits = a || '0';
    decimalDigits = b ?? '';
  } else {
    integerDigits = body;
  }

  integerDigits = integerDigits.replace(/^0+(?=\d)/, '') || '0';
  if (integerDigits.length > MAX_INTEGER_DIGITS) {
    return {
      ok: false,
      message: `Integer part exceeds ${MAX_INTEGER_DIGITS} digits (supported short-scale limit).`,
    };
  }
  if (decimalDigits != null && decimalDigits.length > 40) {
    return { ok: false, message: 'Too many decimal digits.' };
  }

  return {
    ok: true,
    parsed: { negative, integerDigits, decimalDigits },
  };
}

function joinCompound(tensWord: string, onesWord: string, hyphenate: boolean): string {
  return hyphenate ? `${tensWord}-${onesWord}` : `${tensWord} ${onesWord}`;
}

export function convertThreeDigitGroup(
  n: number,
  english: EnglishVariant,
  hyphenate: boolean
): string {
  if (!Number.isInteger(n) || n < 0 || n > 999) {
    throw new RangeError('convertThreeDigitGroup expects 0–999');
  }
  if (n === 0) return '';
  if (n < 20) return ONES[n]!;
  if (n < 100) {
    const t = Math.floor(n / 10);
    const o = n % 10;
    return o === 0 ? TENS[t]! : joinCompound(TENS[t]!, ONES[o]!, hyphenate);
  }
  const h = Math.floor(n / 100);
  const rest = n % 100;
  if (rest === 0) return `${ONES[h]} hundred`;
  const restWords = convertThreeDigitGroup(rest, english, hyphenate);
  if (english === 'british') {
    return `${ONES[h]} hundred and ${restWords}`;
  }
  return `${ONES[h]} hundred ${restWords}`;
}

export function convertInternationalNumber(
  integerDigits: string,
  english: EnglishVariant,
  hyphenate: boolean
): string {
  const value = BigInt(integerDigits);
  if (value === 0n) return 'zero';

  // Chunk into groups of 3 from the right
  const groups: number[] = [];
  let rem = value;
  while (rem > 0n) {
    groups.push(Number(rem % 1000n));
    rem = rem / 1000n;
  }

  if (groups.length - 1 > INTL_SCALES.length) {
    throw new RangeError('Number exceeds named short-scale range');
  }

  const parts: string[] = [];
  for (let i = groups.length - 1; i >= 0; i--) {
    const g = groups[i]!;
    if (g === 0) continue;
    const core = convertThreeDigitGroup(g, english, hyphenate);
    if (i === 0) {
      if (english === 'british' && parts.length > 0 && g < 100) {
        parts.push(`and ${core}`);
      } else {
        parts.push(core);
      }
    } else {
      parts.push(`${core} ${INTL_SCALES[i - 1]}`);
    }
  }
  return parts.join(' ').replace(/\s+/g, ' ').trim();
}

export function convertIndianNumber(
  integerDigits: string,
  english: EnglishVariant,
  hyphenate: boolean
): string {
  let rem = BigInt(integerDigits);
  if (rem === 0n) return 'zero';

  const parts: string[] = [];
  const KHARAB = 10_000_000_000_000n; // 100 arab = 10^13
  const ARAB = 100_000_000_000n; // 100 crore = 10^11
  const CRORE = 10_000_000n;
  const LAKH = 100_000n;
  const THOUSAND = 1_000n;

  if (rem >= KHARAB) {
    const q = rem / KHARAB;
    rem = rem % KHARAB;
    parts.push(
      `${convertInternationalNumber(q.toString(), english, hyphenate)} kharab`
    );
  }
  if (rem >= ARAB) {
    const q = rem / ARAB;
    rem = rem % ARAB;
    parts.push(
      `${convertThreeDigitGroup(Number(q), english, hyphenate)} arab`
    );
  }
  if (rem >= CRORE) {
    const q = rem / CRORE;
    rem = rem % CRORE;
    const qWords =
      q >= 1000n
        ? convertInternationalNumber(q.toString(), english, hyphenate)
        : convertThreeDigitGroup(Number(q), english, hyphenate);
    parts.push(`${qWords} crore`);
  }
  if (rem >= LAKH) {
    const q = Number(rem / LAKH);
    rem = rem % LAKH;
    parts.push(`${convertThreeDigitGroup(q, english, hyphenate)} lakh`);
  }
  if (rem >= THOUSAND) {
    const q = Number(rem / THOUSAND);
    rem = rem % THOUSAND;
    parts.push(`${convertThreeDigitGroup(q, english, hyphenate)} thousand`);
  }
  if (rem > 0n) {
    const rest = convertThreeDigitGroup(Number(rem), english, hyphenate);
    if (english === 'british' && parts.length > 0 && rem < 100n) {
      parts.push(`and ${rest}`);
    } else {
      parts.push(rest);
    }
  }
  return parts.join(' ').replace(/\s+/g, ' ').trim();
}

export function convertIntegerToWords(
  integerDigits: string,
  numbering: NumberingSystem,
  english: EnglishVariant,
  hyphenate: boolean
): string {
  return numbering === 'indian'
    ? convertIndianNumber(integerDigits, english, hyphenate)
    : convertInternationalNumber(integerDigits, english, hyphenate);
}

export function convertDecimalDigits(decimalDigits: string): string {
  return decimalDigits
    .split('')
    .map((d) => ONES[Number(d)]!)
    .join(' ');
}

export function convertDecimalFraction(
  decimalDigits: string,
  english: EnglishVariant,
  hyphenate: boolean
): string | null {
  const trimmed = decimalDigits.replace(/0+$/, '');
  if (trimmed === '') return null;
  if (trimmed.length > MAX_DECIMAL_DIGITS_FRACTIONAL) {
    return null; // caller falls back
  }
  const n = Number(trimmed);
  const place = FRACTION_PLACES[trimmed.length]!;
  const placePlural = n === 1 ? place : `${place}s`;
  const numWords = convertIntegerToWords(
    String(n),
    'international',
    english,
    hyphenate
  );
  return `${numWords} ${placePlural}`;
}

export function convertNegativeNumber(words: string): string {
  if (words.startsWith('minus ')) return words;
  return `minus ${words}`;
}

export function applyLetterCase(text: string, letterCase: LetterCase): string {
  switch (letterCase) {
    case 'lowercase':
      return text.toLowerCase();
    case 'uppercase':
      return text.toUpperCase();
    case 'sentence': {
      const lower = text.toLowerCase();
      return lower.length === 0
        ? lower
        : lower[0]!.toUpperCase() + lower.slice(1);
    }
    case 'title':
      return text
        .toLowerCase()
        .split(/(\s|-)/)
        .map((tok) => {
          if (tok === ' ' || tok === '-') return tok;
          if (tok === 'and' || tok === 'point') return tok;
          return tok.length === 0
            ? tok
            : tok[0]!.toUpperCase() + tok.slice(1);
        })
        .join('');
  }
}

export function formatNumberGrouping(
  integerDigits: string,
  decimalDigits: string | null,
  numbering: NumberingSystem,
  negative: boolean
): string {
  let intGrouped: string;
  if (numbering === 'indian') {
    if (integerDigits.length <= 3) {
      intGrouped = integerDigits;
    } else {
      const last3 = integerDigits.slice(-3);
      let rest = integerDigits.slice(0, -3);
      const groups: string[] = [last3];
      while (rest.length > 0) {
        groups.unshift(rest.slice(-2) || rest);
        rest = rest.slice(0, -2);
      }
      intGrouped = groups.join(',');
    }
  } else {
    intGrouped = integerDigits.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  const sign = negative ? '-' : '';
  if (decimalDigits != null) return `${sign}${intGrouped}.${decimalDigits}`;
  return `${sign}${intGrouped}`;
}

export function convertMoneyToCheckWords(
  integerDigits: string,
  decimalDigits: string | null,
  currency: CurrencyCode,
  numbering: NumberingSystem,
  english: EnglishVariant,
  hyphenate: boolean,
  minorStyle: CheckMinorStyle
): { words: string; preview: string } {
  const meta = CURRENCIES[currency];
  const major = BigInt(integerDigits);
  const majorWords = convertIntegerToWords(
    integerDigits,
    numbering,
    english,
    hyphenate
  );
  const unit = major === 1n ? meta.majorSingular : meta.majorPlural;

  let minorStr = (decimalDigits ?? '').padEnd(meta.decimals, '0').slice(0, meta.decimals);
  if ((decimalDigits ?? '').length > meta.decimals) {
    throw new Error(
      `Check amounts allow at most ${meta.decimals} decimal place(s) for ${currency}.`
    );
  }
  minorStr = minorStr.padEnd(meta.decimals, '0');
  const minorNum = Number(minorStr);

  let moneyWords: string;
  if (minorStyle === 'fraction') {
    const denom = 10 ** meta.decimals;
    moneyWords = `${majorWords} ${unit} and ${minorStr}/${denom}`;
  } else {
    const minorWords = convertIntegerToWords(
      String(minorNum),
      numbering,
      english,
      hyphenate
    );
    const mUnit =
      minorNum === 1 ? meta.minorSingular : meta.minorPlural;
    moneyWords = `${majorWords} ${unit} and ${minorWords} ${mUnit}`;
  }

  const symbol =
    currency === 'GBP'
      ? '£'
      : currency === 'EUR'
        ? '€'
        : currency === 'INR' || currency === 'PKR'
          ? `${currency} `
          : '$';
  const displayAmount = `${symbol}${formatNumberGrouping(integerDigits, minorStr, numbering, false).replace(/^-/, '')}`;

  const preview = [
    'Educational check-writing example (not a bank document)',
    '',
    `Amount: ${displayAmount}`,
    '',
    'Pay to the order of:',
    '____________________________',
    '',
    moneyWords,
  ].join('\n');

  return { words: moneyWords, preview };
}

export function formatCurrencyWords(
  majorWords: string,
  major: bigint,
  currency: CurrencyCode
): string {
  const meta = CURRENCIES[currency];
  const unit = major === 1n ? meta.majorSingular : meta.majorPlural;
  return `${majorWords} ${unit}`;
}

export function numberToWords(
  parsed: ParsedNumber,
  opts: {
    mode: 'words' | 'check';
    numbering: NumberingSystem;
    english: EnglishVariant;
    hyphenate: boolean;
    decimalMode: DecimalMode;
    letterCase: LetterCase;
    currency: CurrencyCode;
    checkMinorStyle: CheckMinorStyle;
  }
): NumbersToWordsResult {
  const groupedDisplay = formatNumberGrouping(
    parsed.integerDigits,
    parsed.decimalDigits,
    opts.numbering,
    parsed.negative
  );

  if (opts.mode === 'check') {
    if (parsed.negative) {
      throw new Error('Negative amounts are not used in check-writing mode.');
    }
    const { words, preview } = convertMoneyToCheckWords(
      parsed.integerDigits,
      parsed.decimalDigits,
      opts.currency,
      opts.numbering,
      opts.english,
      opts.hyphenate,
      opts.checkMinorStyle
    );
    return {
      words: applyLetterCase(words, opts.letterCase),
      groupedDisplay,
      mode: 'check',
      numbering: opts.numbering,
      english: opts.english,
      letterCase: opts.letterCase,
      negative: false,
      integerPart: parsed.integerDigits,
      decimalPart: parsed.decimalDigits,
      checkPreview: preview,
    };
  }

  const intWords = convertIntegerToWords(
    parsed.integerDigits,
    opts.numbering,
    opts.english,
    opts.hyphenate
  );

  let full = intWords;
  if (parsed.decimalDigits != null && parsed.decimalDigits.length > 0) {
    if (opts.decimalMode === 'digit') {
      full = `${intWords} point ${convertDecimalDigits(parsed.decimalDigits)}`;
    } else {
      const frac = convertDecimalFraction(
        parsed.decimalDigits,
        opts.english,
        opts.hyphenate
      );
      if (frac == null) {
        full = `${intWords} point ${convertDecimalDigits(parsed.decimalDigits)}`;
      } else {
        full = `${intWords} and ${frac}`;
      }
    }
  }

  if (parsed.negative) full = convertNegativeNumber(full);

  return {
    words: applyLetterCase(full, opts.letterCase),
    groupedDisplay,
    mode: 'words',
    numbering: opts.numbering,
    english: opts.english,
    letterCase: opts.letterCase,
    negative: parsed.negative,
    integerPart: parsed.integerDigits,
    decimalPart: parsed.decimalDigits,
    checkPreview: null,
  };
}

export function formatResultSummary(
  result: NumbersToWordsResult,
  pageUrl: string
): string {
  return [
    'Omega Calculators',
    'Numbers to Words Converter',
    '',
    'Input:',
    result.groupedDisplay,
    '',
    'Output:',
    result.words,
    '',
    `Numbering System: ${result.numbering === 'indian' ? 'Indian' : 'International'}`,
    `Language: ${result.english === 'british' ? 'British English' : 'American English'}`,
    '',
    pageUrl,
  ].join('\n');
}
