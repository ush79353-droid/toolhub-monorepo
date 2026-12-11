import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildEgyptianResult,
  ceilDiv,
  greedyEgyptian,
  verifyEgyptian,
} from './calculation';
import { evaluateEgyptianFractions } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function expectUnits(num: bigint, den: bigint, units: bigint[], integer = 0n) {
  const g = greedyEgyptian(num, den);
  assert.equal(g.ok, true);
  if (!g.ok) return;
  assert.equal(g.integerPart, integer);
  assert.deepEqual(g.units, units);
  assert.equal(verifyEgyptian(num, den, g.integerPart, g.units), true);
}

describe('ceilDiv', () => {
  it('ceil(7/3)=3', () => {
    assert.equal(ceilDiv(7n, 3n), 3n);
  });
});

describe('prompt expansions', () => {
  it('2/3 = 1/2 + 1/6', () => expectUnits(2n, 3n, [2n, 6n]));
  it('3/4 = 1/2 + 1/4', () => expectUnits(3n, 4n, [2n, 4n]));
  it('3/7 = 1/3 + 1/11 + 1/231', () =>
    expectUnits(3n, 7n, [3n, 11n, 231n]));
  it('4/5 = 1/2 + 1/4 + 1/20', () => expectUnits(4n, 5n, [2n, 4n, 20n]));
  it('5/6 = 1/2 + 1/3', () => expectUnits(5n, 6n, [2n, 3n]));
  it('1/2 = 1/2', () => expectUnits(1n, 2n, [2n]));
  it('1/3 = 1/3', () => expectUnits(1n, 3n, [3n]));
  it('6/8 reduces to 3/4', () => expectUnits(6n, 8n, [2n, 4n]));
  it('7/4 = 1 + 1/2 + 1/4', () => expectUnits(7n, 4n, [2n, 4n], 1n));
});

describe('zero and evaluate', () => {
  it('0/5 → 0', () => {
    const g = greedyEgyptian(0n, 5n);
    assert.equal(g.ok, true);
    if (!g.ok) return;
    assert.equal(g.integerPart, 0n);
    assert.deepEqual(g.units, []);
  });

  it('default 3/7 verified', () => {
    const e = evaluateEgyptianFractions({ numerator: '3', denominator: '7' });
    assert.equal(e.result?.verified, true);
    assert.deepEqual(e.result?.unitDenominators, ['3', '11', '231']);
  });

  it('rejects zero denominator', () => {
    const e = evaluateEgyptianFractions({ numerator: '1', denominator: '0' });
    assert.ok(e.errors.denominator);
  });

  it('rejects negatives', () => {
    const e = evaluateEgyptianFractions({
      numerator: '-3',
      denominator: '7',
    });
    assert.ok(e.errors.numerator);
  });

  it('build verifies 4/5', () => {
    const r = buildEgyptianResult(4n, 5n);
    assert.ok(!('error' in r));
    if ('error' in r) return;
    assert.equal(r.verified, true);
    assert.equal(r.expansionLabel, '4/5 = 1/2 + 1/4 + 1/20');
  });
});

{
  const r = buildEgyptianResult(
    BigInt(WORKED_EXAMPLE.inputs.numerator),
    BigInt(WORKED_EXAMPLE.inputs.denominator),
  );
  assert.ok(!('error' in r));
  if (!('error' in r)) {
    assert.equal(r.originalLabel, WORKED_EXAMPLE.outputs.originalLabel);
    assert.equal(r.simplifiedLabel, WORKED_EXAMPLE.outputs.simplifiedLabel);
    assert.deepEqual(
      r.unitDenominators,
      WORKED_EXAMPLE.outputs.unitDenominators,
    );
    assert.equal(r.expansionLabel, WORKED_EXAMPLE.outputs.expansionLabel);
    assert.equal(r.termCount, WORKED_EXAMPLE.outputs.termCount);
    assert.equal(r.verified, WORKED_EXAMPLE.outputs.verified);
    assert.equal(r.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
  }
}
