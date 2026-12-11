import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildFactorialResult,
  calculateFactorial,
  formatBigIntGrouped,
  parseNonNegInt,
  recursiveIdentityHolds,
} from './calculation';
import { evaluateFactorial } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('parseNonNegInt', () => {
  it('accepts 0–n and rejects bad input', () => {
    assert.equal(parseNonNegInt('5').ok, true);
    assert.equal(parseNonNegInt('-1').ok, false);
    assert.equal(parseNonNegInt('1.5').ok, false);
    assert.equal(parseNonNegInt('abc').ok, false);
  });
});

describe('prompt table', () => {
  const cases: [number, string][] = [
    [0, '1'],
    [1, '1'],
    [2, '2'],
    [3, '6'],
    [4, '24'],
    [5, '120'],
    [6, '720'],
    [7, '5040'],
    [8, '40320'],
    [9, '362880'],
    [10, '3628800'],
    [11, '39916800'],
    [12, '479001600'],
    [15, '1307674368000'],
    [20, '2432902008176640000'],
  ];

  for (const [n, expected] of cases) {
    it(`${n}! = ${expected}`, () => {
      assert.equal(calculateFactorial(n).toString(), expected);
      assert.equal(recursiveIdentityHolds(n), true);
    });
  }

  it('25!', () => {
    assert.equal(
      calculateFactorial(25).toString(),
      '15511210043330985984000000',
    );
  });

  it('50! starts correctly', () => {
    const s = calculateFactorial(50).toString();
    assert.equal(s, '30414093201713378043612608166064768844377641568960512000000000000');
  });

  it('100! digit count', () => {
    const s = calculateFactorial(100).toString();
    assert.equal(s.length, 158);
    assert.ok(s.startsWith('933262154439441526816992388562'));
  });
});

describe('build / evaluate', () => {
  it('formats 5!', () => {
    const r = buildFactorialResult(5);
    assert.equal(r.primaryResult, '5! = 120');
    assert.equal(r.expansion, '5×4×3×2×1');
    assert.equal(formatBigIntGrouped(120n), '120');
  });

  it('default evaluate', () => {
    const e = evaluateFactorial({ n: '5' });
    assert.equal(e.result?.value, '120');
  });

  it('rejects negative and decimal', () => {
    assert.ok(evaluateFactorial({ n: '-3' }).errors.n);
    assert.ok(evaluateFactorial({ n: '2.5' }).errors.n);
  });

  it('incomplete empty', () => {
    assert.equal(evaluateFactorial({ n: '' }).incomplete, true);
  });
});

describe('worked example', () => {
  it('locks WORKED_EXAMPLE to engine output', () => {
    const r = buildFactorialResult(WORKED_EXAMPLE.inputs.n);
    assert.equal(r.value, WORKED_EXAMPLE.outputs.value);
    assert.equal(r.notation, WORKED_EXAMPLE.outputs.notation);
    assert.equal(r.expansion, WORKED_EXAMPLE.outputs.expansion);
    assert.equal(r.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
  });
});
