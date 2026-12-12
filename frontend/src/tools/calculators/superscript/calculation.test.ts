import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  convertToSubscript,
  convertToSuperscript,
  generateSuperscriptResult,
} from './calculation';
import { evaluateSuperscript } from './validation';
import { createEmptyInput } from './types';
import {
  SUPERSCRIPT_DIGITS,
  SUPERSCRIPT_SMALL,
} from '../subscript/mappings';
import { WORKED_EXAMPLE } from './worked-example';

describe('superscript generator', () => {
  it('TEST 1 — x2', () => {
    assert.equal(convertToSuperscript('x2'), 'ˣ²');
  });

  it('TEST 2 — numbers', () => {
    assert.equal(convertToSuperscript('1234567890'), '¹²³⁴⁵⁶⁷⁸⁹⁰');
  });

  it('TEST 3 — math symbols', () => {
    assert.equal(convertToSuperscript('x+y=z'), 'ˣ⁺ʸ⁼ᶻ');
  });

  it('TEST 4 — mixed text preserves spaces', () => {
    const out = convertToSuperscript('Hello World 123');
    assert.ok(out.includes(' '));
    assert.ok(out.includes('¹²³'));
    assert.ok(out.includes('ᴴ') || out.includes('H'));
  });

  it('TEST 5 — multiline', () => {
    assert.equal(
      convertToSuperscript('x2\ny3\nz4'),
      'ˣ²\nʸ³\nᶻ⁴'
    );
  });

  it('TEST 6 — unsupported q unchanged', () => {
    assert.equal(convertToSuperscript('q'), 'q');
    assert.equal(convertToSuperscript('C'), 'C');
  });

  it('TEST 7 — emoji', () => {
    assert.equal(convertToSuperscript('Hi 😊 123'), 'ᴴⁱ 😊 ¹²³');
  });

  it('TEST 8 — already superscript', () => {
    assert.equal(convertToSuperscript('ˣ²'), 'ˣ²');
  });

  it('TEST 9 — subscript H2O', () => {
    assert.equal(convertToSubscript('H2O'), 'H₂O');
  });

  it('TEST 13 — empty', () => {
    const { result, errors } = evaluateSuperscript(createEmptyInput());
    assert.equal(result, null);
    assert.equal(errors.form, undefined);
  });

  it('a2 + b2 sample', () => {
    assert.equal(convertToSuperscript('a2 + b2'), 'ᵃ² ⁺ ᵇ²');
  });

  it('10^3 sample', () => {
    assert.equal(convertToSuperscript('10^3'), '¹⁰^³');
  });

  it('CO2 sample', () => {
    // Capital O has a verified superscript (ᴼ); C does not.
    assert.equal(convertToSuperscript('CO2'), 'Cᴼ²');
  });

  it('mapping tables', () => {
    for (const row of SUPERSCRIPT_DIGITS) {
      assert.equal(convertToSuperscript(row.regular), row.mapped);
    }
    for (const row of SUPERSCRIPT_SMALL) {
      assert.equal(convertToSuperscript(row.regular), row.mapped);
    }
  });

  it('WORKED_EXAMPLE matches engine', () => {
    const r = generateSuperscriptResult(
      WORKED_EXAMPLE.inputs.superscriptText,
      WORKED_EXAMPLE.inputs.subscriptText,
    );
    assert.equal(r.superscript, WORKED_EXAMPLE.outputs.superscript);
    assert.equal(r.subscript, WORKED_EXAMPLE.outputs.subscript);
    assert.equal(r.summaryText, WORKED_EXAMPLE.outputs.summaryText);
  });
});
