import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildFloorResult,
  calculateCeiling,
  calculateFloor,
  isIntegerValue,
  parseNumber,
} from './calculation';
import { evaluateFloor } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('parseNumber', () => {
  it('rejects invalid and Infinity', () => {
    assert.equal(parseNumber(''), null);
    assert.equal(parseNumber('abc'), null);
    assert.equal(parseNumber('Infinity'), null);
    assert.equal(parseNumber('21.3'), 21.3);
    assert.equal(parseNumber('1.5e2'), 150);
  });
});

describe('calculateFloor — prompt table', () => {
  const cases: [number, number][] = [
    [3.7, 3],
    [21.3, 21],
    [7.9, 7],
    [0.99, 0],
    [-1.3, -2],
    [-2.8, -3],
    [-7.1, -8],
    [-5, -5],
    [0, 0],
    [5, 5],
    [125.87, 125],
    [-125.87, -126],
  ];

  for (const [input, expected] of cases) {
    it(`⌊${input}⌋ = ${expected}`, () => {
      assert.equal(calculateFloor(input), expected);
    });
  }
});

describe('inequality ⌊x⌋ ≤ x < ⌊x⌋+1', () => {
  const xs = [3.7, 21.3, -1.3, -2.8, 5, 0, 0.99, -125.87];
  for (const x of xs) {
    it(`holds for x=${x}`, () => {
      const f = calculateFloor(x)!;
      assert.ok(f <= x);
      assert.ok(x < f + 1);
    });
  }
});

describe('floor/ceiling duality', () => {
  it('⌊x⌋ = −⌈−x⌉', () => {
    for (const x of [2.3, -1.3, 5, 0, -2.8]) {
      const left = Object.is(calculateFloor(x), -0) ? 0 : calculateFloor(x);
      const right = Object.is(-calculateCeiling(-x)!, -0)
        ? 0
        : -calculateCeiling(-x)!;
      assert.equal(left, right);
    }
  });
});

describe('build / validation', () => {
  it('integer path', () => {
    assert.equal(isIntegerValue(5), true);
    const r = buildFloorResult(5)!;
    assert.equal(r.floor, 5);
    assert.equal(r.isInteger, true);
  });

  it('default 21.3', () => {
    const e = evaluateFloor({ x: '21.3' });
    assert.equal(e.result!.floor, 21);
  });

  it('incomplete when empty', () => {
    const e = evaluateFloor({ x: '' });
    assert.equal(e.incomplete, true);
  });

  it('errors on invalid', () => {
    const e = evaluateFloor({ x: 'nope' });
    assert.ok(e.errors.x);
  });
});

{
  const worked = buildFloorResult(WORKED_EXAMPLE.inputs.x);
  assert.ok(worked);
  assert.equal(worked.floor, WORKED_EXAMPLE.outputs.floor);
  assert.equal(worked.ceiling, WORKED_EXAMPLE.outputs.ceiling);
  assert.equal(worked.formattedX, WORKED_EXAMPLE.outputs.formattedX);
  assert.equal(worked.formattedFloor, WORKED_EXAMPLE.outputs.formattedFloor);
  assert.equal(worked.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
}
