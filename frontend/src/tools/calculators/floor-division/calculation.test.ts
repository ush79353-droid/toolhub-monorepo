import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildFloorDivisionResult,
  floorDivBigInt,
  floorRemBigInt,
  parseScaled,
} from './calculation';
import { evaluateFloorDivision } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function expectFloor(
  aStr: string,
  bStr: string,
  qExp: string,
  rExp: string,
): void {
  const a = parseScaled(aStr);
  const b = parseScaled(bStr);
  assert.equal(a.ok, true);
  assert.equal(b.ok, true);
  if (!a.ok || !b.ok) return;
  const result = buildFloorDivisionResult(a, b);
  assert.ok(result);
  assert.equal(result!.quotientFormatted, qExp);
  assert.equal(result!.remainderFormatted, rExp);
}

describe('floorDivBigInt + remainder', () => {
  const cases: Array<[bigint, bigint, bigint, bigint]> = [
    [33n, 4n, 8n, 1n],
    [7n, 3n, 2n, 1n],
    [-7n, 3n, -3n, 2n],
    [7n, -3n, -3n, -2n],
    [-7n, -3n, 2n, -1n],
    [25n, 6n, 4n, 1n],
    [185n, 60n, 3n, 5n],
    [10n, 5n, 2n, 0n],
    [0n, 5n, 0n, 0n],
    [5n, -2n, -3n, -1n],
  ];

  for (const [a, b, q, r] of cases) {
    it(`${a} // ${b} = ${q}, rem ${r}`, () => {
      assert.equal(floorDivBigInt(a, b), q);
      assert.equal(floorRemBigInt(a, b), r);
      assert.equal(a, q * b + r);
    });
  }
});

describe('buildFloorDivisionResult cases', () => {
  it('33 / 4', () => expectFloor('33', '4', '8', '1'));
  it('7 / 3', () => expectFloor('7', '3', '2', '1'));
  it('-7 / 3', () => expectFloor('-7', '3', '-3', '2'));
  it('7 / -3', () => expectFloor('7', '-3', '-3', '-2'));
  it('-7 / -3', () => expectFloor('-7', '-3', '2', '-1'));
  it('25 / 6', () => expectFloor('25', '6', '4', '1'));
  it('185 / 60', () => expectFloor('185', '60', '3', '5'));
  it('10 / 5', () => expectFloor('10', '5', '2', '0'));
  it('0 / 5', () => expectFloor('0', '5', '0', '0'));
  it('5 / -2', () => expectFloor('5', '-2', '-3', '-1'));
  it('decimal 7.5 / 2', () => expectFloor('7.5', '2', '3', '1.5'));
  it('decimal -7.5 / 2', () => expectFloor('-7.5', '2', '-4', '0.5'));
});

describe('evaluateFloorDivision', () => {
  it('default 33,4', () => {
    const e = evaluateFloorDivision({ a: '33', b: '4' });
    assert.equal(e.incomplete, false);
    assert.ok(e.result);
    assert.equal(e.result!.quotientFormatted, '8');
    assert.equal(e.result!.remainderFormatted, '1');
  });

  it('rejects zero divisor', () => {
    const e = evaluateFloorDivision({ a: '5', b: '0' });
    assert.ok(e.errors.b);
    assert.equal(e.result, null);
  });

  it('incomplete', () => {
    const e = evaluateFloorDivision({ a: '', b: '4' });
    assert.equal(e.incomplete, true);
  });

  it('rejects invalid', () => {
    const e = evaluateFloorDivision({ a: 'x', b: '2' });
    assert.ok(e.errors.a);
  });
});

const workedA = parseScaled(WORKED_EXAMPLE.inputs.a);
const workedB = parseScaled(WORKED_EXAMPLE.inputs.b);
assert.equal(workedA.ok, true);
assert.equal(workedB.ok, true);
if (workedA.ok && workedB.ok) {
  const worked = buildFloorDivisionResult(workedA, workedB);
  assert.ok(worked);
  assert.equal(worked!.quotientFormatted, WORKED_EXAMPLE.outputs.quotientFormatted);
  assert.equal(worked!.remainderFormatted, WORKED_EXAMPLE.outputs.remainderFormatted);
  assert.equal(worked!.ordinaryFormatted, WORKED_EXAMPLE.outputs.ordinaryFormatted);
  assert.equal(worked!.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
}
