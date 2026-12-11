import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildCubeRootResult,
  calculateCubeRoot,
  isPerfectCubeInteger,
  simplifyCubeRoot,
} from './calculation';
import { evaluateCubeRoot } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateCubeRoot', () => {
  const cases: [number, number][] = [
    [8, 2],
    [27, 3],
    [64, 4],
    [125, 5],
    [216, 6],
    [343, 7],
    [512, 8],
    [729, 9],
    [1000, 10],
    [-8, -2],
    [-27, -3],
    [-64, -4],
    [-125, -5],
    [0, 0],
    [0.125, 0.5],
    [0.008, 0.2],
    [15.625, 2.5],
    [1728, 12],
  ];

  for (const [x, y] of cases) {
    it(`∛${x} = ${y}`, () => {
      const r = calculateCubeRoot(x);
      assert.ok(Math.abs(r - y) < 1e-9);
    });
  }

  it('perfect integers', () => {
    assert.equal(isPerfectCubeInteger(125), true);
    assert.equal(isPerfectCubeInteger(54), false);
    assert.equal(isPerfectCubeInteger(0), true);
    assert.equal(isPerfectCubeInteger(-8), true);
  });
});

describe('simplify', () => {
  it('54 → 3∛2', () => {
    const s = simplifyCubeRoot(54)!;
    assert.equal(s.coeff, 3);
    assert.equal(s.radicand, 2);
  });

  it('128 → 4∛2', () => {
    const s = simplifyCubeRoot(128)!;
    assert.equal(s.coeff, 4);
    assert.equal(s.radicand, 2);
  });
});

describe('approx non-perfect', () => {
  it('54 approx', () => {
    const r = buildCubeRootResult(54)!;
    assert.equal(r.isPerfectCube, false);
    assert.ok(Math.abs(r.root - 3.779763) < 1e-5);
    assert.equal(r.simplifiedLabel, '3∛2');
  });

  it('128 approx', () => {
    const r = buildCubeRootResult(128)!;
    assert.ok(Math.abs(r.root - 5.039684) < 1e-5);
  });
});

describe('validation', () => {
  it('empty incomplete', () => {
    assert.equal(evaluateCubeRoot({ x: '' }).incomplete, true);
  });

  it('125 exact', () => {
    const e = evaluateCubeRoot({ x: '125' });
    assert.equal(e.result?.root, 5);
    assert.equal(e.result?.isPerfectCube, true);
  });
});

{
  const res = buildCubeRootResult(WORKED_EXAMPLE.inputs.x);
  assert.ok(res);
  assert.equal(res.root, WORKED_EXAMPLE.outputs.root);
  assert.equal(res.formattedRoot, WORKED_EXAMPLE.outputs.formattedRoot);
  assert.equal(res.isPerfectCube, WORKED_EXAMPLE.outputs.isPerfectCube);
  assert.equal(res.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
}
