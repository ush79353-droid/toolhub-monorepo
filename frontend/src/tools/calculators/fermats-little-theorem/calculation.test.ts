import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildFltResult,
  gcd,
  isPrimeBig,
  modularExponentiation,
  parseInteger,
} from './calculation';
import { evaluateFlt } from './validation';
import { MAX_ABS_A } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('parse / primes', () => {
  it('parses integers', () => {
    const p = parseInteger('-2', MAX_ABS_A);
    assert.equal(p.ok, true);
    if (p.ok) assert.equal(p.value, -2n);
    assert.equal(parseInteger('1.5', MAX_ABS_A).ok, false);
  });

  it('isPrimeBig', () => {
    assert.equal(isPrimeBig(7n), true);
    assert.equal(isPrimeBig(9n), false);
    assert.equal(isPrimeBig(1n), false);
  });
});

describe('modularExponentiation + FLT cases', () => {
  const cases: [bigint, bigint, bigint][] = [
    [2n, 5n, 1n],
    [3n, 7n, 1n],
    [4n, 7n, 1n],
    [6n, 11n, 1n],
    [2n, 3n, 1n],
    [5n, 13n, 1n],
    [7n, 11n, 1n],
    [3n, 5n, 1n],
    [-2n, 5n, 1n],
  ];

  for (const [a, p, expected] of cases) {
    it(`${a}^(${p}-1) ≡ ${expected} (mod ${p})`, () => {
      const r = modularExponentiation(a, p - 1n, p);
      assert.equal(r, expected);
      const built = buildFltResult(a, p);
      assert.ok(!('error' in built));
      if ('error' in built) return;
      assert.equal(built.powPm1, expected.toString());
      assert.equal(built.standardHolds, true);
      assert.equal(built.generalHolds, true);
    });
  }

  it('a=7 p=7 non-coprime', () => {
    const built = buildFltResult(7n, 7n);
    assert.ok(!('error' in built));
    if ('error' in built) return;
    assert.equal(built.coprime, false);
    assert.equal(built.powPm1, '0');
    assert.equal(built.generalHolds, true);
    assert.equal(built.verifiedBadge, 'general');
  });

  it('a=0 p=7', () => {
    const built = buildFltResult(0n, 7n);
    assert.ok(!('error' in built));
    if ('error' in built) return;
    assert.equal(built.coprime, false);
    assert.equal(built.powPm1, '0');
    assert.equal(built.generalHolds, true);
  });

  it('rejects composite p', () => {
    const built = buildFltResult(2n, 9n);
    assert.ok('error' in built);
  });

  it('gcd', () => {
    assert.equal(gcd(12n, 18n), 6n);
  });
});

describe('evaluateFlt', () => {
  it('default 3,7', () => {
    const e = evaluateFlt({ a: '3', p: '7' });
    assert.equal(e.result?.powPm1, '1');
    assert.equal(e.result?.verifiedBadge, 'verified');
    assert.equal(e.result?.inverse, '5');
  });

  it('rejects composite', () => {
    const e = evaluateFlt({ a: '2', p: '9' });
    assert.ok(e.errors.p || e.errors.form);
  });

  it('incomplete', () => {
    assert.equal(evaluateFlt({ a: '', p: '7' }).incomplete, true);
  });
});

const worked = buildFltResult(
  BigInt(WORKED_EXAMPLE.inputs.a),
  BigInt(WORKED_EXAMPLE.inputs.p),
);
assert.ok(!('error' in worked));
if (!('error' in worked)) {
  assert.equal(worked.powPm1, WORKED_EXAMPLE.outputs.powPm1);
  assert.equal(worked.powP, WORKED_EXAMPLE.outputs.powP);
  assert.equal(worked.inverse, WORKED_EXAMPLE.outputs.inverse);
  assert.equal(worked.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
  assert.equal(worked.verifiedBadge, WORKED_EXAMPLE.outputs.verifiedBadge);
  assert.equal(worked.standardHolds, WORKED_EXAMPLE.outputs.standardHolds);
  assert.equal(worked.explanation, WORKED_EXAMPLE.outputs.explanation);
}