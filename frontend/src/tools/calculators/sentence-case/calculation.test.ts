import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  capitalizeEverySentence,
  capitalizeFirstLetterOnly,
  convertToSentenceCase,
  generateSentenceCaseResult,
  isAbbreviationPeriod,
} from './calculation';
import { evaluateSentenceCase } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('sentence case converter', () => {
  it('TEST 1 — basic sentence case', () => {
    assert.equal(convertToSentenceCase('HELLO WORLD', false), 'Hello world');
  });

  it('TEST 2 — multiple sentences default vs checkbox', () => {
    const input = 'HELLO WORLD. HOW ARE YOU? I AM FINE!';
    assert.equal(
      convertToSentenceCase(input, false),
      'Hello world. how are you? i am fine!'
    );
    assert.equal(
      convertToSentenceCase(input, true),
      'Hello world. How are you? I am fine!'
    );
  });

  it('TEST 3 — mixed case', () => {
    assert.equal(
      convertToSentenceCase('tHiS iS A tEsT.', false),
      'This is a test.'
    );
  });

  it('TEST 4 — multiline with every-sentence mode', () => {
    const input = 'FIRST PARAGRAPH.\n\nSECOND PARAGRAPH.';
    assert.equal(
      convertToSentenceCase(input, true),
      'First paragraph.\n\nSecond paragraph.'
    );
  });

  it('TEST 5 — punctuation with checkbox', () => {
    assert.equal(
      convertToSentenceCase("HELLO! HOW ARE YOU? THAT'S GREAT.", true),
      "Hello! How are you? That's great."
    );
  });

  it('TEST 6 — numbers and symbols (default)', () => {
    // First alphabetical character is A → uppercased; remaining letters lower.
    assert.equal(
      convertToSentenceCase('123 ABC! 456 DEF?', false),
      '123 Abc! 456 def?'
    );
  });

  it('TEST 7 — empty input', () => {
    const { result, errors } = evaluateSentenceCase(createEmptyInput());
    assert.equal(result, null);
    assert.equal(errors.form, undefined);
    assert.equal(convertToSentenceCase('', true), '');
  });

  it('TEST 8 — checkbox toggles mode', () => {
    const text = 'ONE. TWO.';
    assert.equal(convertToSentenceCase(text, false), 'One. two.');
    assert.equal(convertToSentenceCase(text, true), 'One. Two.');
  });

  it('TEST 11 — unicode', () => {
    assert.equal(
      capitalizeFirstLetterOnly('CAFÉ RÉSUMÉ'),
      'Café résumé'
    );
    assert.equal(
      capitalizeEverySentence('CAFÉ. RÉSUMÉ.'),
      'Café. Résumé.'
    );
  });

  it('TEST 12 — abbreviations', () => {
    assert.equal(
      convertToSentenceCase('MEET MR. SMITH TODAY. THEN DR. JONES.', true),
      'Meet mr. smith today. Then dr. jones.'
    );
    assert.equal(
      convertToSentenceCase('SEE E.G. THIS EXAMPLE. NEXT SENTENCE.', true),
      'See e.g. this example. Next sentence.'
    );
    const chars = Array.from('Mr.');
    assert.equal(isAbbreviationPeriod(chars, 2), true);
  });

  it('fox examples from brief', () => {
    const input =
      'THE QUICK BROWN FOX JUMPS OVER THE LAZY DOG. THIS IS AN EXAMPLE.';
    assert.equal(
      convertToSentenceCase(input, false),
      'The quick brown fox jumps over the lazy dog. this is an example.'
    );
    assert.equal(
      convertToSentenceCase(input, true),
      'The quick brown fox jumps over the lazy dog. This is an example.'
    );
  });

  it('FAQ — he\'s working on Monday', () => {
    assert.equal(
      convertToSentenceCase("HE'S WORKING ON MONDAY", false),
      "He's working on monday"
    );
  });

  it('worked example locked to engine', () => {
    const example = generateSentenceCaseResult(
      WORKED_EXAMPLE.inputs.text,
      WORKED_EXAMPLE.inputs.capitalizeEverySentenceMode,
    );
    assert.equal(example.output, WORKED_EXAMPLE.outputs.output);
    assert.equal(example.modeLabel, WORKED_EXAMPLE.outputs.modeLabel);
  });
});

{
  const example = generateSentenceCaseResult(
    WORKED_EXAMPLE.inputs.text,
    WORKED_EXAMPLE.inputs.capitalizeEverySentenceMode,
  );
  assert.equal(example.output, WORKED_EXAMPLE.outputs.output);
  assert.equal(example.modeLabel, WORKED_EXAMPLE.outputs.modeLabel);
}
