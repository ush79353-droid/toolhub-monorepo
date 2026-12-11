import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  addNumbers,
  buildAdditionResult,
  decimalScale,
  formatNum,
  parseNumber,
} from './calculation';
import { evaluateAddition } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('parseNumber / scale', () => {
  it('parses decimals and rejects invalid', () => {
    assert.equal(parseNumber('12.5'), 12.5);
    assert.equal(parseNumber(''), null);
    assert.equal(parseNumber('abc'), null);
    assert.equal(decimalScale('0.1'), 1);
    assert.equal(decimalScale('7.25'), 2);
  });
});

describe('addNumbers — prompt table', () => {
  const cases: [number, number, number, string, string][] = [
    [25, 15, 40, '25', '15'],
    [100, 200, 300, '100', '200'],
    [0, 50, 50, '0', '50'],
    [125, 75, 200, '125', '75'],
    [-8, 5, -3, '-8', '5'],
    [-8, -5, -13, '-8', '-5'],
    [12.5, 7.25, 19.75, '12.5', '7.25'],
    [0.1, 0.2, 0.3, '0.1', '0.2'],
    [3248, 2386, 5634, '3248', '2386'],
    [41381, 3819, 45200, '41381', '3819'],
  ];

  for (const [a, b, expected, aRaw, bRaw] of cases) {
    it(`${aRaw} + ${bRaw} = ${expected}`, () => {
      const sum = addNumbers(a, b, decimalScale(aRaw), decimalScale(bRaw));
      assert.equal(sum, expected);
    });
  }
});

describe('buildAdditionResult / validation', () => {
  it('builds default 25+15', () => {
    const r = buildAdditionResult(25, 15, '25', '15');
    assert.ok(r);
    assert.equal(r!.formattedSum, '40');
    assert.equal(formatNum(0.3), '0.3');
  });

  it('incomplete when empty', () => {
    const e = evaluateAddition({ a: '', b: '10' });
    assert.equal(e.incomplete, true);
    assert.equal(e.result, null);
  });

  it('errors on invalid', () => {
    const e = evaluateAddition({ a: 'x', b: '1' });
    assert.ok(e.errors.a);
  });
});

{
  const example = buildAdditionResult(
    WORKED_EXAMPLE.inputs.a,
    WORKED_EXAMPLE.inputs.b,
    WORKED_EXAMPLE.inputs.aRaw,
    WORKED_EXAMPLE.inputs.bRaw,
  );
  assert.ok(example);
  assert.equal(example!.sum, WORKED_EXAMPLE.outputs.sum);
  assert.equal(example!.formattedSum, WORKED_EXAMPLE.outputs.formattedSum);
  assert.equal(example!.explanation, WORKED_EXAMPLE.outputs.explanation);
}
