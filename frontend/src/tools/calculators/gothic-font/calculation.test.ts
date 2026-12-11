import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  convertToGothic,
  convertToGothicBold,
  convertToGothicUnicode,
  generateGothicFontResult,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateGothicFont } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('Gothic Fraktur mapping', () => {
  it('TEST 1 — Hello World regular', () => {
    assert.equal(convertToGothic('Hello World'), 'ℌ𝔢𝔩𝔩𝔬 𝔚𝔬𝔯𝔩𝔡');
  });

  it('TEST 2 — lowercase phrase', () => {
    assert.equal(
      convertToGothic('gothic font generator'),
      '𝔤𝔬𝔱𝔥𝔦𝔠 𝔣𝔬𝔫𝔱 𝔤𝔢𝔫𝔢𝔯𝔞𝔱𝔬𝔯'
    );
  });

  it('TEST 3 — uppercase HELLO WORLD', () => {
    assert.equal(convertToGothic('HELLO WORLD'), 'ℌ𝔈𝔏𝔏𝔒 𝔚𝔒ℜ𝔏𝔇');
  });

  it('TEST 4 — bold Hello World', () => {
    const out = convertToGothicBold('Hello World');
    assert.equal(out, '𝕳𝖊𝖑𝖑𝖔 𝖂𝖔𝖗𝖑𝖉');
    assert.notEqual(out, convertToGothic('Hello World'));
  });

  it('TEST 5 — numbers preserved', () => {
    assert.equal(convertToGothic('Gothic 12345'), '𝔊𝔬𝔱𝔥𝔦𝔠 12345');
  });

  it('TEST 6 — punctuation preserved', () => {
    assert.equal(
      convertToGothic('Hello! @Omega #Calculator'),
      'ℌ𝔢𝔩𝔩𝔬! @𝔒𝔪𝔢𝔤𝔞 #ℭ𝔞𝔩𝔠𝔲𝔩𝔞𝔱𝔬𝔯'
    );
  });

  it('TEST 7 — emoji preserved', () => {
    assert.equal(
      convertToGothic('Hello 🔥 World 🚀'),
      'ℌ𝔢𝔩𝔩𝔬 🔥 𝔚𝔬𝔯𝔩𝔡 🚀'
    );
  });

  it('TEST 8 — multiline preserved', () => {
    assert.equal(
      convertToGothic('Hello World\nWelcome to Omega'),
      'ℌ𝔢𝔩𝔩𝔬 𝔚𝔬𝔯𝔩𝔡\n𝔚𝔢𝔩𝔠𝔬𝔪𝔢 𝔱𝔬 𝔒𝔪𝔢𝔤𝔞'
    );
  });

  it('TEST 15 — no malformed pairs (a–z length)', () => {
    const out = convertToGothic('abcdefghijklmnopqrstuvwxyz');
    assert.equal(Array.from(out).length, 26);
  });

  it('gap uppercase C H I R Z use Letterlike Symbols', () => {
    assert.equal(convertToGothic('C'), '\u212D');
    assert.equal(convertToGothic('H'), '\u210C');
    assert.equal(convertToGothic('I'), '\u2111');
    assert.equal(convertToGothic('R'), '\u211C');
    assert.equal(convertToGothic('Z'), '\u2128');
  });
});

describe('evaluateGothicFont', () => {
  it('TEST 9 — empty → null result', () => {
    const { result } = evaluateGothicFont(createEmptyInput());
    assert.equal(result, null);
  });

  it('always converts from original (no double encode)', () => {
    const once = convertToGothicUnicode('Abc', false);
    const twice = convertToGothicUnicode(once, false);
    // Second pass leaves Fraktur chars unchanged (not in Latin map)
    assert.equal(twice, once);
  });

  it('generate result includes style label', () => {
    const r = generateGothicFontResult({
      text: 'Hi',
      bold: true,
      style: 'gothic',
    });
    assert.ok(r.styleLabel.includes('Bold'));
    assert.equal(r.output, convertToGothicBold('Hi'));
  });
});

{
  const example = generateGothicFontResult({
    text: WORKED_EXAMPLE.inputs.text,
    bold: WORKED_EXAMPLE.inputs.bold,
    style: WORKED_EXAMPLE.inputs.style,
  });
  assert.equal(example.style, WORKED_EXAMPLE.outputs.style);
  assert.equal(example.styleLabel, WORKED_EXAMPLE.outputs.styleLabel);
  assert.equal(example.bold, WORKED_EXAMPLE.outputs.bold);
  assert.equal(example.output, WORKED_EXAMPLE.outputs.output);
}
