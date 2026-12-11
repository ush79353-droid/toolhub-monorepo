/**
 * Self-check for numbers-to-words.
 * Run: npx tsx --test src/tools/calculators/numbers-to-words/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  applyLetterCase,
  convertIntegerToWords,
  convertInternationalNumber,
  numberToWords,
  parseNumericInput,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateNumbersToWords, validateNumbersToWordsInputs } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function words(
  raw: string,
  patch: Partial<Parameters<typeof numberToWords>[1]> = {}
): string {
  const p = parseNumericInput(raw, patch.numbering ?? 'international');
  assert.equal(p.ok, true);
  if (!p.ok) throw new Error('parse');
  return numberToWords(p.parsed, {
    mode: 'words',
    numbering: 'international',
    english: 'american',
    hyphenate: true,
    decimalMode: 'digit',
    letterCase: 'lowercase',
    currency: 'USD',
    checkMinorStyle: 'fraction',
    ...patch,
  }).words;
}

assert.equal(words('0'), 'zero');
assert.equal(words('5'), 'five');
assert.equal(words('15'), 'fifteen');
assert.equal(words('45'), 'forty-five');
assert.equal(words('125'), 'one hundred twenty-five');
assert.equal(
  words('1234'),
  'one thousand two hundred thirty-four'
);
assert.equal(words('1000000'), 'one million');
assert.equal(words('1000000000'), 'one billion');
assert.equal(words('1000000000000'), 'one trillion');
assert.equal(words('12.5'), 'twelve point five');
assert.equal(words('12.05'), 'twelve point zero five');
assert.equal(words('-125'), 'minus one hundred twenty-five');

{
  const p = parseNumericInput('125.45', 'international');
  assert.ok(p.ok);
  if (p.ok) {
    const r = numberToWords(p.parsed, {
      mode: 'check',
      numbering: 'international',
      english: 'american',
      hyphenate: true,
      decimalMode: 'digit',
      letterCase: 'sentence',
      currency: 'USD',
      checkMinorStyle: 'fraction',
    });
    assert.equal(
      r.words,
      'One hundred twenty-five dollars and 45/100'
    );
  }
}

assert.equal(
  applyLetterCase('one hundred twenty-three', 'uppercase'),
  'ONE HUNDRED TWENTY-THREE'
);

assert.equal(
  words('125', { english: 'british' }),
  'one hundred and twenty-five'
);

assert.equal(
  convertIntegerToWords('12345678', 'indian', 'american', true),
  'one crore twenty-three lakh forty-five thousand six hundred seventy-eight'
);

assert.equal(
  convertInternationalNumber('1000000000000000000', 'american', true),
  'one quintillion'
);

{
  const input = createEmptyInput();
  input.raw = 'abc';
  assert.equal(validateNumbersToWordsInputs(input).ok, false);
}

{
  const input = createEmptyInput();
  input.raw = '12..5';
  assert.equal(validateNumbersToWordsInputs(input).ok, false);
}

{
  const { result, errors } = evaluateNumbersToWords({
    ...createEmptyInput(),
    raw: '',
  });
  assert.equal(result, null);
  assert.equal(Object.keys(errors).length, 0);
}

{
  const { result } = evaluateNumbersToWords(createEmptyInput());
  assert.ok(result);
  assert.match(result!.words, /million/);
}

{
  const p = parseNumericInput(
    WORKED_EXAMPLE.inputs.raw,
    WORKED_EXAMPLE.inputs.numbering,
  );
  assert.equal(p.ok, true);
  if (p.ok) {
    const r = numberToWords(p.parsed, {
      mode: WORKED_EXAMPLE.inputs.mode,
      numbering: WORKED_EXAMPLE.inputs.numbering,
      english: WORKED_EXAMPLE.inputs.english,
      hyphenate: WORKED_EXAMPLE.inputs.hyphenate,
      decimalMode: WORKED_EXAMPLE.inputs.decimalMode,
      letterCase: WORKED_EXAMPLE.inputs.letterCase,
      currency: WORKED_EXAMPLE.inputs.currency,
      checkMinorStyle: WORKED_EXAMPLE.inputs.checkMinorStyle,
    });
    assert.equal(r.words, WORKED_EXAMPLE.outputs.words);
    assert.equal(r.groupedDisplay, WORKED_EXAMPLE.outputs.groupedDisplay);
  }
}

console.log('numbers-to-words calculation.test.ts: ok');
