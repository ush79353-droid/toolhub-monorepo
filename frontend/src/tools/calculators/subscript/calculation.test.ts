import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  convertToSubscript,
  convertToSuperscript,
  generateSubscriptResult,
} from './calculation';
import {
  SUBSCRIPT_DIGITS,
  SUBSCRIPT_LETTERS,
  SUPERSCRIPT_DIGITS,
} from './mappings';
import { evaluateSubscript } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('subscript generator', () => {
  it('TEST 1 — H2O', () => {
    assert.equal(convertToSubscript('H2O'), 'H₂O');
  });

  it('TEST 2 — CO2', () => {
    assert.equal(convertToSubscript('CO2'), 'CO₂');
  });

  it('TEST 3 — numbers', () => {
    assert.equal(convertToSubscript('1234567890'), '₁₂₃₄₅₆₇₈₉₀');
  });

  it('TEST 4 — math (digits + supported letters/symbols)', () => {
    // x and + have Unicode subscript forms; y does not.
    assert.equal(convertToSubscript('x2 + y3'), 'ₓ₂ ₊ y₃');
  });

  it('TEST 5 — multiline', () => {
    assert.equal(
      convertToSubscript('H2O\nCO2\nO2'),
      'H₂O\nCO₂\nO₂'
    );
  });

  it('TEST 6 — unsupported letters unchanged', () => {
    assert.equal(convertToSubscript('b'), 'b');
    assert.equal(convertToSubscript('B'), 'B');
    assert.equal(convertToSubscript('Q'), 'Q');
  });

  it('TEST 7 — superscript digits with optional letter maps', () => {
    assert.equal(convertToSuperscript('x2 + y3'), 'ˣ² ⁺ ʸ³');
    assert.equal(convertToSuperscript('x2'), 'ˣ²');
  });

  it('TEST 7b — superscript 10 / n i', () => {
    assert.equal(convertToSuperscript('10'), '¹⁰');
    assert.equal(convertToSuperscript('n'), 'ⁿ');
    assert.equal(convertToSuperscript('i'), 'ⁱ');
  });

  it('TEST 8 — emoji', () => {
    assert.equal(convertToSubscript('H2O 😊'), 'H₂O 😊');
  });

  it('TEST 9 — already converted', () => {
    assert.equal(convertToSubscript('H₂O'), 'H₂O');
    assert.equal(convertToSuperscript('ˣ²'), 'ˣ²');
    assert.equal(convertToSuperscript('10²'), '¹⁰²');
  });

  it('TEST 12 — empty', () => {
    const { result, errors } = evaluateSubscript(createEmptyInput());
    assert.equal(result, null);
    assert.equal(errors.form, undefined);
  });

  it('mapping tables match engine', () => {
    for (const row of SUBSCRIPT_DIGITS) {
      assert.equal(convertToSubscript(row.regular), row.mapped);
    }
    for (const row of SUBSCRIPT_LETTERS) {
      assert.equal(convertToSubscript(row.regular), row.mapped);
    }
    for (const row of SUPERSCRIPT_DIGITS) {
      assert.equal(convertToSuperscript(row.regular), row.mapped);
    }
  });

  it('worked example', () => {
    const r = generateSubscriptResult(
      WORKED_EXAMPLE.inputs.subscriptText,
      WORKED_EXAMPLE.inputs.superscriptText
    );
    assert.equal(r.subscript, WORKED_EXAMPLE.outputs.subscript);
    assert.equal(r.superscript, WORKED_EXAMPLE.outputs.superscript);
  });
});
