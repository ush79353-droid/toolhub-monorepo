import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  arePairwiseCoprime,
  buildCrtResult,
  combineTwo,
  gcd,
  modularInverse,
  normalizeRemainder,
  parseInteger,
  type ParsedCongruence,
} from './calculation';
import { evaluateCrt } from './validation';
import { createDefaultInput, makeRow } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function sys(
  pairs: [bigint | number, bigint | number][],
): ParsedCongruence[] {
  return pairs.map(([a, m]) => ({
    a: BigInt(a),
    m: BigInt(m),
  }));
}

describe('helpers', () => {
  it('normalize negative remainder', () => {
    assert.equal(normalizeRemainder(-1n, 5n), 4n);
    assert.equal(normalizeRemainder(-2n, 5n), 3n);
  });

  it('gcd / inverse', () => {
    assert.equal(gcd(6n, 9n), 3n);
    assert.equal(modularInverse(35n, 3n), 2n);
    assert.equal(modularInverse(2n, 4n), null);
  });

  it('parseInteger rejects decimals', () => {
    assert.equal(parseInteger('3.5'), null);
    assert.equal(parseInteger('-2'), -2n);
  });
});

describe('CRT prompt table', () => {
  const cases: {
    name: string;
    pairs: [number, number][];
    x?: string;
    mod?: string;
    none?: boolean;
  }[] = [
    { name: '1', pairs: [[2, 3], [3, 5]], x: '8', mod: '15' },
    { name: '2', pairs: [[2, 3], [3, 5], [2, 7]], x: '23', mod: '105' },
    { name: '3', pairs: [[1, 2], [2, 3]], x: '5', mod: '6' },
    // Prompt listed 18; 18≢4 (mod 5). Correct CRT: 24 mod 35.
    { name: '4', pairs: [[4, 5], [3, 7]], x: '24', mod: '35' },
    { name: '5', pairs: [[-1, 5], [2, 3]], x: '14', mod: '15' },
    { name: '6', pairs: [[2, 6], [5, 9]], x: '14', mod: '18' },
    { name: '7', pairs: [[1, 4], [2, 6]], none: true },
    { name: '8', pairs: [[0, 2], [0, 4]], x: '0', mod: '4' },
    { name: '9', pairs: [[3, 8], [7, 12]], x: '19', mod: '24' },
    { name: '10', pairs: [[0, 1], [4, 5]], x: '4', mod: '5' },
  ];

  for (const c of cases) {
    it(`case ${c.name}`, () => {
      const r = buildCrtResult(sys(c.pairs));
      if (c.none) {
        assert.equal(r.compatible, false);
        return;
      }
      assert.equal(r.compatible, true);
      assert.equal(r.solution, c.x);
      assert.equal(r.modulus, c.mod);
      assert.ok(r.verification.every((v) => v.ok));
    });
  }
});

describe('pairwise / combine', () => {
  it('detects non-coprime', () => {
    assert.equal(arePairwiseCoprime([3n, 5n, 7n]), true);
    assert.equal(arePairwiseCoprime([6n, 9n]), false);
  });

  it('combine incompatible', () => {
    const r = combineTwo(1n, 4n, 2n, 6n);
    assert.equal(r.ok, false);
  });
});

describe('evaluateCrt', () => {
  it('default 2,3 / 3,5 → 8 mod 15', () => {
    const e = evaluateCrt(createDefaultInput());
    assert.equal(e.incomplete, false);
    assert.equal(e.result?.solution, '8');
    assert.equal(e.result?.modulus, '15');
  });

  it('incomplete when empty', () => {
    const e = evaluateCrt({
      count: '2',
      rows: [makeRow('2', '3'), makeRow('', '')],
    });
    assert.equal(e.incomplete, true);
  });

  it('rejects decimal modulus', () => {
    const e = evaluateCrt({
      count: '2',
      rows: [makeRow('2', '3.5'), makeRow('3', '5')],
    });
    assert.ok(e.errors.form || e.errors.rows);
  });
});

{
  const result = buildCrtResult(
    WORKED_EXAMPLE.inputs.congruences.map((c) => ({
      a: BigInt(c.a),
      m: BigInt(c.m),
    })),
  );
  assert.equal(result.method, WORKED_EXAMPLE.outputs.method);
  assert.equal(result.compatible, WORKED_EXAMPLE.outputs.compatible);
  assert.equal(result.solution, WORKED_EXAMPLE.outputs.solution);
  assert.equal(result.modulus, WORKED_EXAMPLE.outputs.modulus);
  assert.equal(result.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
  assert.equal(result.generalSolution, WORKED_EXAMPLE.outputs.generalSolution);
  assert.equal(result.pairwiseCoprime, WORKED_EXAMPLE.outputs.pairwiseCoprime);
  assert.equal(result.congruenceCount, WORKED_EXAMPLE.outputs.congruenceCount);
}
