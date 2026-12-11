/**
 * Hyperbolic Functions Calculator — acceptance cases.
 */

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildHyperbolicResult,
  calculateAcosh,
  calculateAcoth,
  calculateAcsch,
  calculateAllHyperbolicFunctions,
  calculateAsinh,
  calculateAsech,
  calculateAtanh,
  calculateCosh,
  calculateCoth,
  calculateCsch,
  calculateSech,
  calculateSinh,
  calculateTanh,
  formatNum,
  parseNumber,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const approx = (a: number, b: number, tol = 1e-6) =>
  assert.ok(Math.abs(a - b) < tol, `${a} ≉ ${b}`);

describe('hyperbolic-functions', () => {
  it('parses fractions', () => {
    assert.equal(parseNumber('1/2'), 0.5);
    assert.equal(parseNumber('-3/4'), -0.75);
  });

  it('handles x = 0 specials', () => {
    assert.equal(calculateSinh(0), 0);
    assert.equal(calculateCosh(0), 1);
    assert.equal(calculateTanh(0), 0);
    assert.equal(calculateSech(0), 1);
    assert.equal(calculateCoth(0), null);
    assert.equal(calculateCsch(0), null);
  });

  it('computes x = 1 hyperbolic values', () => {
    approx(calculateSinh(1), 1.175201);
    approx(calculateCosh(1), 1.543081);
    approx(calculateTanh(1), 0.761594);
    approx(calculateCoth(1)!, 1.313035);
    approx(calculateSech(1), 0.648054);
    approx(calculateCsch(1)!, 0.850918);
  });

  it('respects odd/even at x = -1', () => {
    approx(calculateSinh(-1), -calculateSinh(1));
    approx(calculateCosh(-1), calculateCosh(1));
    approx(calculateTanh(-1), -calculateTanh(1));
    approx(calculateSech(-1), calculateSech(1));
  });

  it('handles large |x| without throwing', () => {
    assert.equal(calculateTanh(1000), 1);
    assert.equal(calculateTanh(-1000), -1);
    assert.equal(calculateSech(1000), 0);
    assert.ok(calculateCosh(1000) === Infinity);
  });

  it('computes inverse functions in domain', () => {
    approx(calculateAsinh(0), 0);
    approx(calculateAsinh(1), Math.asinh(1));
    approx(calculateAcosh(1)!, 0);
    approx(calculateAcosh(2)!, Math.acosh(2));
    approx(calculateAtanh(0)!, 0);
    approx(calculateAtanh(0.5)!, Math.atanh(0.5));
    approx(calculateAcoth(2)!, 0.5 * Math.log(3));
    approx(calculateAsech(1)!, 0);
    assert.ok(calculateAsech(0.5)! > 0);
    approx(calculateAcsch(1)!, Math.asinh(1));
  });

  it('rejects inverse out-of-domain', () => {
    assert.equal(calculateAcosh(0.5), null);
    assert.equal(calculateAtanh(1), null);
    assert.equal(calculateAtanh(-1), null);
    assert.equal(calculateAcoth(0.5), null);
    assert.equal(calculateAsech(0), null);
    assert.equal(calculateAsech(1.5), null);
    assert.equal(calculateAcsch(0), null);
  });

  it('builds full hyperbolic result with undefined rows at 0', () => {
    const r = buildHyperbolicResult('hyperbolic', 0, 6, 'cosh');
    assert.equal(r.rows.find((x) => x.key === 'sinh')!.formatted, '0');
    assert.equal(r.rows.find((x) => x.key === 'cosh')!.formatted, '1');
    assert.equal(r.rows.find((x) => x.key === 'coth')!.defined, false);
    assert.equal(r.rows.find((x) => x.key === 'csch')!.defined, false);
    assert.ok(r.graphPoints.length > 10);
  });

  it('formats precision', () => {
    assert.equal(formatNum(1.1752011936, 6), '1.175201');
  });

  it('locks WORKED_EXAMPLE to the engine', () => {
    const rows = calculateAllHyperbolicFunctions(
      WORKED_EXAMPLE.inputs.x,
      WORKED_EXAMPLE.inputs.precision,
    );
    const byKey = Object.fromEntries(rows.map((r) => [r.key, r]));
    assert.ok(Math.abs(byKey.sinh.value! - WORKED_EXAMPLE.outputs.sinh) < 1e-6);
    assert.equal(byKey.sinh.formatted, WORKED_EXAMPLE.outputs.sinhFormatted);
    assert.ok(Math.abs(byKey.cosh.value! - WORKED_EXAMPLE.outputs.cosh) < 1e-6);
    assert.equal(byKey.cosh.formatted, WORKED_EXAMPLE.outputs.coshFormatted);
    assert.ok(Math.abs(byKey.tanh.value! - WORKED_EXAMPLE.outputs.tanh) < 1e-6);
    assert.equal(byKey.tanh.formatted, WORKED_EXAMPLE.outputs.tanhFormatted);
    assert.ok(Math.abs(byKey.coth.value! - WORKED_EXAMPLE.outputs.coth) < 1e-6);
    assert.equal(byKey.coth.formatted, WORKED_EXAMPLE.outputs.cothFormatted);
    assert.ok(Math.abs(byKey.sech.value! - WORKED_EXAMPLE.outputs.sech) < 1e-6);
    assert.equal(byKey.sech.formatted, WORKED_EXAMPLE.outputs.sechFormatted);
    assert.ok(Math.abs(byKey.csch.value! - WORKED_EXAMPLE.outputs.csch) < 1e-6);
    assert.equal(byKey.csch.formatted, WORKED_EXAMPLE.outputs.cschFormatted);
  });
});
