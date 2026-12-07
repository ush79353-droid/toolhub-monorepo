import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  applyCombiningOverlay,
  convertToCensoredText,
  convertToStrikethrough,
} from './calculation';
import { evaluateStrikethrough } from './validation';
import { LONG_STROKE, createEmptyInput } from './types';

describe('strikethrough text generator', () => {
  it('TEST 1 — basic strikethrough', () => {
    const out = convertToStrikethrough('Hello World');
    assert.equal(
      out,
      `H${LONG_STROKE}e${LONG_STROKE}l${LONG_STROKE}l${LONG_STROKE}o${LONG_STROKE} W${LONG_STROKE}o${LONG_STROKE}r${LONG_STROKE}l${LONG_STROKE}d${LONG_STROKE}`
    );
  });

  it('TEST 2 — uppercase', () => {
    const out = convertToStrikethrough('OMEGA');
    assert.equal(
      out,
      `O${LONG_STROKE}M${LONG_STROKE}E${LONG_STROKE}G${LONG_STROKE}A${LONG_STROKE}`
    );
  });

  it('TEST 3 — numbers', () => {
    const out = convertToStrikethrough('123');
    assert.equal(out, `1${LONG_STROKE}2${LONG_STROKE}3${LONG_STROKE}`);
  });

  it('TEST 4 — punctuation', () => {
    const out = convertToStrikethrough('Hi!');
    assert.equal(out, `H${LONG_STROKE}i${LONG_STROKE}!${LONG_STROKE}`);
  });

  it('TEST 5 — multiline', () => {
    const out = convertToStrikethrough('Hello\nWorld');
    assert.ok(out.includes('\n'));
    const lines = out.split('\n');
    assert.equal(lines.length, 2);
    assert.equal(
      lines[0],
      `H${LONG_STROKE}e${LONG_STROKE}l${LONG_STROKE}l${LONG_STROKE}o${LONG_STROKE}`
    );
  });

  it('TEST 6 — emoji preserved as grapheme', () => {
    const out = convertToStrikethrough('Hi 😊');
    assert.ok(out.includes('😊'));
    assert.ok(out.startsWith(`H${LONG_STROKE}i${LONG_STROKE}`));
  });

  it('TEST 7 — no duplicate overlays', () => {
    const once = convertToStrikethrough('Ab');
    const twice = convertToStrikethrough(once);
    assert.equal(once, twice);
    assert.equal(
      applyCombiningOverlay(once, LONG_STROKE),
      once
    );
  });

  it('TEST 8 — censored first-letter retention', () => {
    assert.equal(convertToCensoredText('Hello World'), 'H████ W████');
    assert.equal(convertToCensoredText('Hi!'), 'H█!');
  });

  it('TEST 12 — empty', () => {
    const { result, errors } = evaluateStrikethrough(createEmptyInput());
    assert.equal(result, null);
    assert.equal(errors.form, undefined);
    assert.equal(convertToStrikethrough(''), '');
    assert.equal(convertToCensoredText(''), '');
  });
});
