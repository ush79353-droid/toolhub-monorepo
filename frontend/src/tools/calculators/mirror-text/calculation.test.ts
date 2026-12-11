import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  convertMirrorText,
  countCharacters,
  countWords,
  mirrorCharacters,
  reverseEachWord,
  reverseText,
  reverseWordOrder,
  transformMirrorText,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateMirrorText } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('mirror text', () => {
  it('TEST 1 — basic reverse', () => {
    assert.equal(reverseText('Hello'), 'olleH');
  });

  it('TEST 2 — multiple words reverse', () => {
    assert.equal(reverseText('Hello World'), 'dlroW olleH');
  });

  it('TEST 3 — reverse each word', () => {
    assert.equal(reverseEachWord('Hello World'), 'olleH dlroW');
  });

  it('TEST 4 — reverse word order', () => {
    assert.equal(
      reverseWordOrder('Hello World Omega'),
      'Omega World Hello'
    );
  });

  it('TEST 5 — uppercase', () => {
    assert.equal(reverseText('OMEGA'), 'AGEMO');
  });

  it('TEST 6 — numbers', () => {
    assert.equal(reverseText('12345'), '54321');
  });

  it('TEST 7 — punctuation', () => {
    assert.equal(reverseText('Hello!'), '!olleH');
  });

  it('TEST 8 — emoji not split', () => {
    const emoji = '🙂👍';
    const r = reverseText(emoji);
    assert.equal(r, '👍🙂');
    assert.equal(countCharacters(emoji), 2);
  });

  it('TEST 9 — multiline reverse', () => {
    const r = convertMirrorText('ab\ncd', 'reverse-text');
    assert.equal(r.output, 'ba\ndc');
  });

  it('TEST 10 — unicode mirror pairs', () => {
    const r = mirrorCharacters('(ab)');
    // (→) a→a b→d )→(
    assert.equal(r.text, ')ad(');
  });

  it('mirror words and text', () => {
    const r = transformMirrorText('(pq)', 'mirror-words-and-text');
    // map → )qp( then reverse → (pq)
    assert.equal(r.text, '(pq)');
  });

  it('TEST 12 — word count', () => {
    assert.equal(countWords('Hello World'), 2);
    assert.equal(countWords(''), 0);
  });

  it('empty evaluate', () => {
    const { result } = evaluateMirrorText(createEmptyInput());
    assert.equal(result, null);
  });

  it('Omega Calculator reverse', () => {
    assert.equal(
      reverseText('Omega Calculator'),
      'rotaluclaC agemO'
    );
  });
});

{
  const example = convertMirrorText(
    WORKED_EXAMPLE.inputs.text,
    WORKED_EXAMPLE.inputs.mode,
  );
  assert.equal(example.mode, WORKED_EXAMPLE.outputs.mode);
  assert.equal(example.output, WORKED_EXAMPLE.outputs.output);
  assert.equal(example.inputGraphemes, WORKED_EXAMPLE.outputs.inputGraphemes);
  assert.equal(example.outputGraphemes, WORKED_EXAMPLE.outputs.outputGraphemes);
  assert.equal(example.wordCount, WORKED_EXAMPLE.outputs.wordCount);
  assert.equal(example.unsupportedMapped, WORKED_EXAMPLE.outputs.unsupportedMapped);
}

console.log('mirror-text/calculation.test.ts: ok');
