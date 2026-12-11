/**
 * Self-check for dollars-in-words conversion.
 * Run: npx tsx --test src/tools/calculators/dollars-in-words/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  convertAmountToWords,
  integerToWordsInternational,
  integerToWordsSouthAsian,
  parseMoneyAmount,
} from './calculation';
import { evaluateDollarsInWords } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function words(
  amount: string,
  opts: Partial<{
    currency: 'USD' | 'JPY' | 'INR' | 'GBP';
    letterCase: 'lowercase' | 'uppercase';
    format: 'standard' | 'check' | 'fractional';
    numbering: 'international' | 'southAsian';
    allowRound: boolean;
  }> = {}
): string {
  const { result, error } = convertAmountToWords({
    amountRaw: amount,
    currency: opts.currency ?? 'USD',
    letterCase: opts.letterCase ?? 'lowercase',
    format: opts.format ?? 'standard',
    numbering: opts.numbering ?? 'international',
    allowRound: opts.allowRound ?? false,
  });
  assert.equal(error, null, error ?? undefined);
  assert.ok(result);
  return result!.words;
}

// Test 1 — Whole dollar
assert.equal(words('25'), 'twenty-five dollars');

// Test 2 — Dollars and cents
assert.equal(words('25.48'), 'twenty-five dollars and forty-eight cents');

// Test 3 — Singular dollar
assert.equal(words('1.00'), 'one dollar');

// Test 4 — Singular cent
assert.equal(words('0.01'), 'one cent');

// Test 5 — Zero dollars
assert.equal(words('0.00'), 'zero dollars');

// Test 6 — Large amount
assert.equal(
  words('1234567.89'),
  'one million two hundred thirty-four thousand five hundred sixty-seven dollars and eighty-nine cents'
);

// Test 7 — Uppercase
assert.equal(
  words('125.48', { letterCase: 'uppercase' }),
  'ONE HUNDRED TWENTY-FIVE DOLLARS AND FORTY-EIGHT CENTS'
);

// Test 8 — Check writing
assert.equal(
  words('125.48', { format: 'check' }),
  'One Hundred Twenty-Five Dollars and Forty-Eight Cents Only'
);

// Test 9 — Fractional cents
assert.equal(
  words('125.48', { format: 'fractional' }),
  'One Hundred Twenty-Five and 48/100 Dollars'
);

// Test 10 — Leading zeros
assert.equal(
  words('00125.50'),
  'one hundred twenty-five dollars and fifty cents'
);

// Test 11 — Invalid characters
{
  const { error } = convertAmountToWords({
    amountRaw: '12abc',
    currency: 'USD',
    letterCase: 'lowercase',
    format: 'standard',
    numbering: 'international',
    allowRound: false,
  });
  assert.ok(error);
}

// Test 12 — Unsupported precision
{
  const { error } = convertAmountToWords({
    amountRaw: '25.489',
    currency: 'USD',
    letterCase: 'lowercase',
    format: 'standard',
    numbering: 'international',
    allowRound: false,
  });
  assert.ok(error);
  assert.match(error!, /decimal/i);
}

// with rounding
assert.equal(
  words('25.489', { allowRound: true }),
  'twenty-five dollars and forty-nine cents'
);

// Test 13 — Indian numbering (major only for pure integer words)
assert.equal(
  integerToWordsSouthAsian(1234567n),
  'twelve lakh thirty-four thousand five hundred sixty-seven'
);

assert.equal(
  words('1234567', { currency: 'INR', numbering: 'southAsian' }),
  'twelve lakh thirty-four thousand five hundred sixty-seven rupees'
);

// Test 14 — Currency switching keeps value
{
  const usd = convertAmountToWords({
    amountRaw: '10.00',
    currency: 'USD',
    letterCase: 'lowercase',
    format: 'standard',
    numbering: 'international',
    allowRound: false,
  });
  const eur = convertAmountToWords({
    amountRaw: '10.00',
    currency: 'EUR',
    letterCase: 'lowercase',
    format: 'standard',
    numbering: 'international',
    allowRound: false,
  });
  assert.equal(usd.result!.major, eur.result!.major);
  assert.equal(usd.result!.minor, eur.result!.minor);
  assert.match(eur.result!.words, /euro/);
}

// Test 15 — JPY no cents
assert.equal(words('125', { currency: 'JPY' }), 'one hundred twenty-five yen');
{
  const { error } = convertAmountToWords({
    amountRaw: '125.50',
    currency: 'JPY',
    letterCase: 'lowercase',
    format: 'standard',
    numbering: 'international',
    allowRound: false,
  });
  assert.ok(error);
}

// Test 16 — Reset defaults
{
  const d = createEmptyInput();
  assert.equal(d.currency, 'USD');
  assert.equal(d.letterCase, 'lowercase');
  assert.equal(d.format, 'standard');
  assert.equal(d.numbering, 'international');
  assert.equal(d.amount, '');
}

// Extra: international integer
assert.equal(
  integerToWordsInternational(1250n),
  'one thousand two hundred fifty'
);

// Extra: GBP penny/pence
assert.equal(words('1.01', { currency: 'GBP' }), 'one pound and one penny');
assert.equal(words('2.05', { currency: 'GBP' }), 'two pounds and five pence');

// Extra: .75
assert.equal(words('.75'), 'seventy-five cents');

// Extra: parse leading zeros
{
  const p = parseMoneyAmount('00125.50', 2, false);
  assert.equal(p.ok, true);
  if (p.ok) {
    assert.equal(p.parsed.major, 125n);
    assert.equal(p.parsed.minor, 50);
  }
}

// Extra: evaluate empty
{
  const { result, errors } = evaluateDollarsInWords(createEmptyInput());
  assert.equal(result, null);
  assert.equal(Object.keys(errors).length, 0);
}

{
  const { result, error } = convertAmountToWords(WORKED_EXAMPLE.inputs);
  assert.equal(error, null);
  assert.ok(result);
  assert.equal(result!.currency, WORKED_EXAMPLE.outputs.currency);
  assert.equal(result!.currencyName, WORKED_EXAMPLE.outputs.currencyName);
  assert.equal(result!.formattedAmount, WORKED_EXAMPLE.outputs.formattedAmount);
  assert.equal(result!.words, WORKED_EXAMPLE.outputs.words);
  assert.equal(result!.wordsRawLower, WORKED_EXAMPLE.outputs.wordsRawLower);
  assert.equal(result!.format, WORKED_EXAMPLE.outputs.format);
  assert.equal(result!.letterCase, WORKED_EXAMPLE.outputs.letterCase);
  assert.equal(result!.numbering, WORKED_EXAMPLE.outputs.numbering);
  assert.equal(result!.major, WORKED_EXAMPLE.outputs.major);
  assert.equal(result!.minor, WORKED_EXAMPLE.outputs.minor);
  assert.equal(result!.explanation, WORKED_EXAMPLE.outputs.explanation);
}

console.log('dollars-in-words calculation.test.ts: ok');
