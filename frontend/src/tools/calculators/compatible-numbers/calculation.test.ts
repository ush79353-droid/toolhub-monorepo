import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildCompatibleResult,
  calculateExact,
  parseNumber,
  suggestCompatible,
} from './calculation';
import { evaluateCompatible } from './validation';
import type { CompatibleOp } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('parse / exact', () => {
  it('parses and rejects bad', () => {
    assert.equal(parseNumber('48'), 48);
    assert.equal(parseNumber('abc'), null);
    assert.equal(calculateExact('division', 1, 0), null);
  });
});

describe('prompt compatible pairs', () => {
  const cases: {
    op: CompatibleOp;
    a: number;
    b: number;
    aPrime: number;
    bPrime: number;
    estimated: number;
  }[] = [
    { op: 'addition', a: 48, b: 32, aPrime: 50, bPrime: 30, estimated: 80 },
    { op: 'addition', a: 197, b: 304, aPrime: 200, bPrime: 300, estimated: 500 },
    { op: 'subtraction', a: 97, b: 48, aPrime: 100, bPrime: 50, estimated: 50 },
    { op: 'subtraction', a: 203, b: 98, aPrime: 200, bPrime: 100, estimated: 100 },
    { op: 'multiplication', a: 49, b: 21, aPrime: 50, bPrime: 20, estimated: 1000 },
    { op: 'multiplication', a: 19, b: 31, aPrime: 20, bPrime: 30, estimated: 600 },
    { op: 'division', a: 198, b: 9, aPrime: 180, bPrime: 9, estimated: 20 },
    { op: 'division', a: 403, b: 8, aPrime: 400, bPrime: 8, estimated: 50 },
    { op: 'division', a: 598, b: 6, aPrime: 600, bPrime: 6, estimated: 100 },
  ];

  for (const c of cases) {
    it(`${c.op} ${c.a} ? ${c.b} → ${c.aPrime} ? ${c.bPrime}`, () => {
      const r = buildCompatibleResult(c.op, c.a, c.b);
      assert.ok(r);
      assert.equal(r!.aPrime, c.aPrime);
      assert.equal(r!.bPrime, c.bPrime);
      assert.equal(r!.estimated, c.estimated);
      assert.equal(r!.exact, calculateExact(c.op, c.a, c.b));
    });
  }
});

describe('validation', () => {
  it('incomplete empty', () => {
    const e = evaluateCompatible({
      operation: 'addition',
      a: '',
      b: '1',
    });
    assert.equal(e.incomplete, true);
  });

  it('division by zero', () => {
    const e = evaluateCompatible({
      operation: 'division',
      a: '10',
      b: '0',
    });
    assert.ok(e.errors.b);
  });

  it('suggest returns options', () => {
    const s = suggestCompatible('addition', 48, 32);
    assert.ok(s.length >= 1);
  });
});

{
  const example = buildCompatibleResult(
    WORKED_EXAMPLE.inputs.operation,
    WORKED_EXAMPLE.inputs.a,
    WORKED_EXAMPLE.inputs.b,
  );
  assert.ok(example);
  assert.equal(example!.aPrime, WORKED_EXAMPLE.outputs.aPrime);
  assert.equal(example!.bPrime, WORKED_EXAMPLE.outputs.bPrime);
  assert.equal(example!.estimated, WORKED_EXAMPLE.outputs.estimated);
  assert.equal(example!.exact, WORKED_EXAMPLE.outputs.exact);
  assert.equal(example!.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
}
