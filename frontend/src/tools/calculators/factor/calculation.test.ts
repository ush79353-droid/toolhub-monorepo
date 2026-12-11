import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildFactorResult,
  calculateFactorPairs,
  calculateFactors,
  calculatePrimeFactorization,
  formatPrimeFactorization,
  isPrime,
  parseInteger,
} from './calculation';
import { evaluateFactor } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('parseInteger', () => {
  it('accepts integers and rejects decimals', () => {
    assert.equal(parseInteger('36'), 36);
    assert.equal(parseInteger('-12'), -12);
    assert.equal(parseInteger('12.5'), null);
  });
});

describe('prompt factor lists', () => {
  const cases: [number, number[]][] = [
    [1, [1]],
    [2, [1, 2]],
    [3, [1, 3]],
    [4, [1, 2, 4]],
    [6, [1, 2, 3, 6]],
    [8, [1, 2, 4, 8]],
    [12, [1, 2, 3, 4, 6, 12]],
    [18, [1, 2, 3, 6, 9, 18]],
    [24, [1, 2, 3, 4, 6, 8, 12, 24]],
    [36, [1, 2, 3, 4, 6, 9, 12, 18, 36]],
    [48, [1, 2, 3, 4, 6, 8, 12, 16, 24, 48]],
    [60, [1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60]],
    [97, [1, 97]],
    [100, [1, 2, 4, 5, 10, 20, 25, 50, 100]],
  ];

  for (const [n, expected] of cases) {
    it(`factors of ${n}`, () => {
      assert.deepEqual(calculateFactors(n), expected);
      for (const f of expected) {
        assert.equal(n % f, 0);
      }
    });
  }

  it('144 factors', () => {
    const f = calculateFactors(144);
    assert.equal(f[0], 1);
    assert.equal(f[f.length - 1], 144);
    assert.equal(f.length % 2, 1); // perfect square
    assert.ok(f.includes(12));
  });
});

describe('pairs and primes', () => {
  it('36 pairs include 6×6', () => {
    const pairs = calculateFactorPairs(36);
    assert.ok(pairs.some((p) => p.a === 6 && p.b === 6));
    for (const p of pairs) {
      assert.equal(p.a * p.b, 36);
    }
  });

  it('36 = 2^2×3^2', () => {
    const m = calculatePrimeFactorization(36);
    assert.equal(m.get(2), 2);
    assert.equal(m.get(3), 2);
    assert.equal(formatPrimeFactorization(m), '2^2×3^2');
  });

  it('97 is prime', () => {
    assert.equal(isPrime(97), true);
    const r = buildFactorResult(97);
    assert.equal(r.numberClass, 'prime');
  });

  it('zero infinite', () => {
    const r = buildFactorResult(0);
    assert.equal(r.infiniteFactors, true);
  });

  it('negative uses abs', () => {
    const r = buildFactorResult(-12);
    assert.deepEqual(r.factors, [1, 2, 3, 4, 6, 12]);
    assert.equal(r.wasNegative, true);
  });
});

describe('evaluateFactor', () => {
  it('default 36', () => {
    const e = evaluateFactor({ n: '36', view: 'all' });
    assert.equal(e.result?.factorCount, 9);
    assert.equal(e.result?.factorizationLabel, '36 = 2^2×3^2');
  });

  it('rejects decimal', () => {
    const e = evaluateFactor({ n: '3.5', view: 'all' });
    assert.ok(e.errors.n);
  });

  it('incomplete empty', () => {
    const e = evaluateFactor({ n: '', view: 'all' });
    assert.equal(e.incomplete, true);
  });
});

describe('worked example', () => {
  it('locks WORKED_EXAMPLE to engine output', () => {
    const r = buildFactorResult(WORKED_EXAMPLE.inputs.n);
    assert.deepEqual(r.factors, [...WORKED_EXAMPLE.outputs.factors]);
    assert.equal(r.factorCount, WORKED_EXAMPLE.outputs.factorCount);
    assert.equal(r.factorizationLabel, WORKED_EXAMPLE.outputs.factorizationLabel);
    assert.equal(r.numberClass, WORKED_EXAMPLE.outputs.numberClass);
    assert.equal(r.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
  });
});
