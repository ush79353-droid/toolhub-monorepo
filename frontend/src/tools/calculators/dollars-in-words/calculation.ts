/**
 * Dollars in Words — pure engine (ADR-018).
 * Decimal-string + integer minor units (No FX). US English number words (no “and” inside groups).
 * Max magnitude: 999_999_999_999_999 (quadrillion−1) major units.
 */

import {
  CURRENCIES,
  type CurrencyCode,
  type CurrencyMeta,
  type LetterCase,
  type NumberingSystem,
  type OutputFormat,
  type ParsedAmount,
  type DollarsInWordsResult,
} from './types';

export const MAX_MAJOR = 999_999_999_999_999n; // < 1 quadrillion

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

/** Convert 0–999 to words (US English, no “and”). */
export function wordsUnderThousand(n: number): string {
  if (!Number.isInteger(n) || n < 0 || n > 999) {
    throw new RangeError('wordsUnderThousand expects 0–999');
  }
  if (n < 20) return ONES[n]!;
  if (n < 100) {
    const t = Math.floor(n / 10);
    const o = n % 10;
    return o === 0 ? TENS[t]! : `${TENS[t]}-${ONES[o]}`;
  }
  const h = Math.floor(n / 100);
  const rest = n % 100;
  return rest === 0
    ? `${ONES[h]} hundred`
    : `${ONES[h]} hundred ${wordsUnderThousand(rest)}`;
}

/** International: … billion / million / thousand */
export function integerToWordsInternational(value: bigint): string {
  if (value < 0n) throw new RangeError('Negative integer not supported here');
  if (value === 0n) return 'zero';
  if (value > MAX_MAJOR) throw new RangeError('Amount exceeds maximum');

  const scales: { name: string; size: bigint }[] = [
    { name: 'quadrillion', size: 1_000_000_000_000_000n },
    { name: 'trillion', size: 1_000_000_000_000n },
    { name: 'billion', size: 1_000_000_000n },
    { name: 'million', size: 1_000_000n },
    { name: 'thousand', size: 1_000n },
  ];

  const parts: string[] = [];
  let rem = value;
  for (const { name, size } of scales) {
    if (rem >= size) {
      const q = rem / size;
      rem = rem % size;
      parts.push(`${wordsUnderThousand(Number(q))} ${name}`);
    }
  }
  if (rem > 0n) parts.push(wordsUnderThousand(Number(rem)));
  return parts.join(' ');
}

/** South Asian: crore / lakh / thousand (no arab unless ≥ 100 crore → use crore chunks) */
export function integerToWordsSouthAsian(value: bigint): string {
  if (value < 0n) throw new RangeError('Negative integer not supported here');
  if (value === 0n) return 'zero';
  if (value > MAX_MAJOR) throw new RangeError('Amount exceeds maximum');

  const parts: string[] = [];
  let rem = value;

  // crore = 10_000_000; recursively peel crores (supports large values as N crore…)
  const CRORE = 10_000_000n;
  const LAKH = 100_000n;
  const THOUSAND = 1_000n;

  if (rem >= CRORE) {
    const crores = rem / CRORE;
    rem = rem % CRORE;
    // crores themselves may be large — express via international for the crore count when ≥ 1000
    const croreWords =
      crores >= 1000n
        ? integerToWordsInternational(crores)
        : wordsUnderThousand(Number(crores));
    parts.push(`${croreWords} crore`);
  }
  if (rem >= LAKH) {
    const lakhs = Number(rem / LAKH);
    rem = rem % LAKH;
    parts.push(`${wordsUnderThousand(lakhs)} lakh`);
  }
  if (rem >= THOUSAND) {
    const thousands = Number(rem / THOUSAND);
    rem = rem % THOUSAND;
    parts.push(`${wordsUnderThousand(thousands)} thousand`);
  }
  if (rem > 0n) parts.push(wordsUnderThousand(Number(rem)));
  return parts.join(' ');
}

export function integerToWords(
  value: bigint,
  numbering: NumberingSystem
): string {
  return numbering === 'southAsian'
    ? integerToWordsSouthAsian(value)
    : integerToWordsInternational(value);
}

export type ParseAmountError =
  | { ok: false; message: string }
  | { ok: true; parsed: ParsedAmount; rounded: boolean };

/**
 * Decimal-safe parse. Rejects excess fractional digits unless allowRound (half-up).
 */
export function parseMoneyAmount(
  raw: string,
  decimals: number,
  allowRound: boolean
): ParseAmountError {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') return { ok: false, message: 'Enter an amount.' };
  if (/[eE]/.test(t)) {
    return { ok: false, message: 'Scientific notation is not supported.' };
  }
  if (!/^-?\d*\.?\d+$/.test(t) && !/^-?\.\d+$/.test(t)) {
    return {
      ok: false,
      message: 'Enter a valid non-negative monetary amount.',
    };
  }

  const negative = false;
  let body = t;
  if (body.startsWith('-')) {
    return {
      ok: false,
      message: 'Negative amounts are not supported in this converter.',
    };
  }
  if (body.startsWith('+')) body = body.slice(1);

  let intPart: string;
  let fracPart: string;
  if (body.startsWith('.')) {
    intPart = '0';
    fracPart = body.slice(1);
  } else if (body.includes('.')) {
    const [a, b] = body.split('.');
    intPart = a || '0';
    fracPart = b ?? '';
  } else {
    intPart = body;
    fracPart = '';
  }

  // strip leading zeros but keep single zero
  intPart = intPart.replace(/^0+(?=\d)/, '') || '0';

  if (intPart.length > 18) {
    return { ok: false, message: 'Amount exceeds the supported maximum.' };
  }

  let rounded = false;
  let minor = 0;

  if (decimals === 0) {
    if (fracPart.replace(/0+$/, '') !== '') {
      if (!allowRound) {
        return {
          ok: false,
          message:
            'This currency does not use decimal minor units. Enter a whole amount, or enable rounding.',
        };
      }
      // round major from fractional
      const fracNum = Number(`0.${fracPart}`);
      let majorBi = BigInt(intPart);
      if (fracNum >= 0.5) majorBi += 1n;
      rounded = true;
      if (majorBi > MAX_MAJOR) {
        return { ok: false, message: 'Amount exceeds the supported maximum.' };
      }
      return {
        ok: true,
        rounded: true,
        parsed: {
          negative,
          major: majorBi,
          minor: 0,
          decimals: 0,
          display: majorBi.toString(),
        },
      };
    }
    const majorBi = BigInt(intPart);
    if (majorBi > MAX_MAJOR) {
      return { ok: false, message: 'Amount exceeds the supported maximum.' };
    }
    return {
      ok: true,
      rounded: false,
      parsed: {
        negative,
        major: majorBi,
        minor: 0,
        decimals: 0,
        display: majorBi.toString(),
      },
    };
  }

  if (fracPart.length > decimals) {
    const extra = fracPart.slice(decimals);
    if (/[^0]/.test(extra)) {
      if (!allowRound) {
        return {
          ok: false,
          message: `Enter at most ${decimals} decimal place(s), or enable rounding to ${decimals} place(s).`,
        };
      }
      // half-up on the decimals-th digit
      const keep = fracPart.slice(0, decimals);
      const nextDigit = Number(fracPart[decimals] ?? '0');
      let minorInt = Number(keep.padEnd(decimals, '0'));
      let majorBi = BigInt(intPart);
      if (nextDigit >= 5) {
        minorInt += 1;
        const scale = 10 ** decimals;
        if (minorInt >= scale) {
          minorInt = 0;
          majorBi += 1n;
        }
      }
      rounded = true;
      if (majorBi > MAX_MAJOR) {
        return { ok: false, message: 'Amount exceeds the supported maximum.' };
      }
      minor = minorInt;
      const display = `${majorBi}.${String(minor).padStart(decimals, '0')}`;
      return {
        ok: true,
        rounded: true,
        parsed: { negative, major: majorBi, minor, decimals, display },
      };
    }
    fracPart = fracPart.slice(0, decimals);
  }

  fracPart = fracPart.padEnd(decimals, '0');
  minor = Number(fracPart);
  const majorBi = BigInt(intPart);
  if (majorBi > MAX_MAJOR) {
    return { ok: false, message: 'Amount exceeds the supported maximum.' };
  }

  const display =
    decimals === 0
      ? majorBi.toString()
      : `${majorBi}.${String(minor).padStart(decimals, '0')}`;

  return {
    ok: true,
    rounded,
    parsed: { negative, major: majorBi, minor, decimals, display },
  };
}

function unitName(
  count: number | bigint,
  singular: string,
  plural: string
): string {
  return count === 1 || count === 1n ? singular : plural;
}

/** Title-case words; keep “and” lowercase (check-writing convention). */
function titleCaseWords(s: string): string {
  return s
    .split(' ')
    .map((w) => {
      if (!w) return w;
      if (w.toLowerCase() === 'and') return 'and';
      return w
        .split('-')
        .map((p) => (p ? p[0]!.toUpperCase() + p.slice(1).toLowerCase() : p))
        .join('-');
    })
    .join(' ');
}

export function formatMajorMinorDisplay(
  parsed: ParsedAmount,
  code: CurrencyCode
): string {
  const meta = CURRENCIES[code];
  const sym =
    code === 'USD'
      ? '$'
      : code === 'GBP'
        ? '£'
        : code === 'EUR'
          ? '€'
          : `${code} `;
  if (meta.decimals === 0) return `${sym}${parsed.major.toString()}`;
  const grouped = parsed.major
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `${sym}${grouped}.${String(parsed.minor).padStart(meta.decimals, '0')}`;
}

export function amountToWords(
  parsed: ParsedAmount,
  meta: CurrencyMeta,
  numbering: NumberingSystem,
  format: OutputFormat
): string {
  const majorWords = integerToWords(parsed.major, numbering);
  const hasMajor = parsed.major > 0n;
  const hasMinor = parsed.decimals > 0 && parsed.minor > 0;

  if (format === 'fractional' && meta.supportsFractional && meta.decimals === 2) {
    // “One Hundred Twenty-Five and 48/100 Dollars”
    const maj =
      parsed.major === 0n && !hasMinor
        ? 'Zero'
        : titleCaseWords(integerToWords(parsed.major, numbering));
    const frac = String(parsed.minor).padStart(2, '0');
    const unit = unitName(parsed.major === 0n && hasMinor ? 2 : parsed.major, meta.majorSingular, meta.majorPlural);
    if (!hasMinor) {
      return `${maj} and 00/100 ${titleCaseWords(unit)}`;
    }
    return `${maj} and ${frac}/100 ${titleCaseWords(meta.majorPlural)}`;
  }

  if (format === 'check') {
    let body: string;
    if (!hasMajor && !hasMinor) {
      body = `zero ${meta.majorPlural}`;
    } else if (!hasMajor && hasMinor) {
      body = `${integerToWords(BigInt(parsed.minor), numbering)} ${unitName(parsed.minor, meta.minorSingular, meta.minorPlural)}`;
    } else if (hasMajor && !hasMinor) {
      body = `${majorWords} ${unitName(parsed.major, meta.majorSingular, meta.majorPlural)}`;
    } else {
      body = `${majorWords} ${unitName(parsed.major, meta.majorSingular, meta.majorPlural)} and ${integerToWords(BigInt(parsed.minor), numbering)} ${unitName(parsed.minor, meta.minorSingular, meta.minorPlural)}`;
    }
    return `${titleCaseWords(body)} Only`;
  }

  // standard
  if (!hasMajor && !hasMinor) {
    return `zero ${meta.majorPlural}`;
  }
  if (!hasMajor && hasMinor) {
    return `${integerToWords(BigInt(parsed.minor), numbering)} ${unitName(parsed.minor, meta.minorSingular, meta.minorPlural)}`;
  }
  if (hasMajor && !hasMinor) {
    return `${majorWords} ${unitName(parsed.major, meta.majorSingular, meta.majorPlural)}`;
  }
  return `${majorWords} ${unitName(parsed.major, meta.majorSingular, meta.majorPlural)} and ${integerToWords(BigInt(parsed.minor), numbering)} ${unitName(parsed.minor, meta.minorSingular, meta.minorPlural)}`;
}

export function convertAmountToWords(input: {
  amountRaw: string;
  currency: CurrencyCode;
  letterCase: LetterCase;
  format: OutputFormat;
  numbering: NumberingSystem;
  allowRound: boolean;
}): { result: DollarsInWordsResult | null; error: string | null } {
  const meta = CURRENCIES[input.currency];
  if (!meta) return { result: null, error: 'Unsupported currency.' };

  let numbering = input.numbering;
  if (!meta.supportsSouthAsian) numbering = 'international';

  const format = input.format;
  if (format === 'fractional' && !meta.supportsFractional) {
    return {
      result: null,
      error: 'Fractional cents format is not available for this currency.',
    };
  }

  const parsedRes = parseMoneyAmount(
    input.amountRaw,
    meta.decimals,
    input.allowRound
  );
  if (!parsedRes.ok) return { result: null, error: parsedRes.message };

  const { parsed, rounded } = parsedRes;
  const wordsRawLower = amountToWords(parsed, meta, numbering, format).replace(
    / Only$/i,
    (m) => m // keep
  );

  // amountToWords already title-cases check/fractional; normalize then apply case
  let base = wordsRawLower;
  if (format === 'check' || format === 'fractional') {
    // already titled; for uppercase convert fully; for lowercase keep title
    base = wordsRawLower;
  }

  const words =
    input.letterCase === 'uppercase'
      ? base.toUpperCase()
      : format === 'standard'
        ? base.toLowerCase()
        : base;

  const warnings: string[] = [];
  if (rounded) {
    warnings.push(
      `Amount was rounded to ${meta.decimals} decimal place(s) for ${meta.code}.`
    );
  }

  return {
    error: null,
    result: {
      currency: meta.code,
      currencyName: meta.name,
      formattedAmount: formatMajorMinorDisplay(parsed, meta.code),
      words,
      wordsRawLower: base.toLowerCase(),
      format,
      letterCase: input.letterCase,
      numbering,
      major: parsed.major.toString(),
      minor: String(parsed.minor),
      explanation: `${meta.name} (${meta.code}) · ${format} · ${numbering}`,
      warnings,
    },
  };
}

/** Verified examples table (same engine). */
export function buildExamplesTable(): { amount: string; words: string }[] {
  const rows = [
    '0.00',
    '0.75',
    '1.00',
    '1.01',
    '12.50',
    '25.48',
    '100.00',
    '1250.75',
    '10000.00',
    '1000000.00',
  ];
  return rows.map((amount) => {
    const { result } = convertAmountToWords({
      amountRaw: amount,
      currency: 'USD',
      letterCase: 'lowercase',
      format: 'standard',
      numbering: 'international',
      allowRound: false,
    });
    return { amount: `$${amount}`, words: result?.words ?? '' };
  });
}

export function formatResultSummary(
  result: DollarsInWordsResult,
  pageUrl: string
): string {
  return [
    'Omega Calculators — Dollars in Words Converter',
    '',
    `Amount: ${result.currency} ${result.formattedAmount.replace(/^\$/, '').replace(/^[£€]/, '')}`,
    '',
    'In Words:',
    result.words,
    '',
    `Currency: ${result.currency}`,
    `Format: ${result.format}`,
    '',
    pageUrl,
  ].join('\n');
}
