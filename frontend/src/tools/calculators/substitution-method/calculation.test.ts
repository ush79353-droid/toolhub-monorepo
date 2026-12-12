/**
 * Substitution method fixtures.
 * Run: npx tsx --test src/tools/calculators/substitution-method/calculation.test.ts
 */

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildSubstitutionResult,
  classifySystem,
  determinants,
  nearZero,
  parseNumber,
} from './calculation';
import { evaluateSubstitution } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function unique(
  a1: number,
  b1: number,
  c1: number,
  a2: number,
  b2: number,
  c2: number,
) {
  return buildSubstitutionResult(a1, b1, c1, a2, b2, c2, 4);
}

describe('substitution method', () => {
  it('Test 1 — x+y=10, x−y=2 → (6,4)', () => {
    const r = unique(1, 1, 10, 1, -1, 2);
    assert.equal(r.kind, 'unique');
    assert.ok(nearZero((r.x ?? 0) - 6));
    assert.ok(nearZero((r.y ?? 0) - 4));
  });

  it('Test 2 — fractional 3x−4y=8, x+y=4', () => {
    const r = unique(3, -4, 8, 1, 1, 4);
    assert.equal(r.kind, 'unique');
    assert.ok(nearZero((r.x ?? 0) - 24 / 7));
    assert.ok(nearZero((r.y ?? 0) - 4 / 7));
  });

  it('Test 3 — decimal 2x+y=5, x−2y=8', () => {
    const r = unique(2, 1, 5, 1, -2, 8);
    assert.equal(r.kind, 'unique');
    assert.ok(nearZero((r.x ?? 0) - 3.6));
    assert.ok(nearZero((r.y ?? 0) - -2.2));
  });

  it('Test 4 — infinitely many 2x+4y=8, x+2y=4', () => {
    const r = unique(2, 4, 8, 1, 2, 4);
    assert.equal(r.kind, 'infinite');
  });

  it('Test 5 — no solution x+y=4, 2x+2y=10', () => {
    const r = unique(1, 1, 4, 2, 2, 10);
    assert.equal(r.kind, 'none');
  });

  it('Test 6 — zero coefficient 0x+y=5, x+y=8', () => {
    const r = unique(0, 1, 5, 1, 1, 8);
    assert.equal(r.kind, 'unique');
    assert.ok(nearZero((r.x ?? 0) - 3));
    assert.ok(nearZero((r.y ?? 0) - 5));
  });

  it('Test 7 — negative −2x+y=1, x+y=7 → (2,5)', () => {
    // Prompt listed x=−2; algebra gives x=2, y=5 (−2·2+5=1).
    const r = unique(-2, 1, 1, 1, 1, 7);
    assert.equal(r.kind, 'unique');
    assert.ok(nearZero((r.x ?? 0) - 2));
    assert.ok(nearZero((r.y ?? 0) - 5));
  });

  it('Test 8 — fractional coeffs 0.5x+y=4, x−y=2', () => {
    const r = unique(0.5, 1, 4, 1, -1, 2);
    assert.equal(r.kind, 'unique');
    assert.ok(nearZero((r.x ?? 0) - 4));
    assert.ok(nearZero((r.y ?? 0) - 2));
  });

  it('Test 9 — identical / dependent 3x+6y=12, x+2y=4', () => {
    const r = unique(3, 6, 12, 1, 2, 4);
    assert.equal(r.kind, 'infinite');
  });

  it('Test 10 — inconsistent 3x+6y=12, x+2y=6', () => {
    const r = unique(3, 6, 12, 1, 2, 6);
    assert.equal(r.kind, 'none');
  });

  it('classifies via determinants', () => {
    const d = determinants(1, 1, 10, 1, -1, 2);
    assert.equal(classifySystem(d.delta, d.deltaX, d.deltaY), 'unique');
  });

  it('parses fractions', () => {
    assert.equal(parseNumber('1/2'), 0.5);
    assert.equal(parseNumber('-3/2'), -1.5);
  });

  it('validation default system', () => {
    const e = evaluateSubstitution({
      a1: '2',
      b1: '3',
      c1: '12',
      a2: '1',
      b2: '-1',
      c2: '1',
      precision: 4,
    });
    assert.ok(e.result);
    assert.equal(e.result!.kind, 'unique');
    // 2x+3y=12, x−y=1 → x=3, y=2
    assert.ok(nearZero((e.result!.x ?? 0) - 3));
    assert.ok(nearZero((e.result!.y ?? 0) - 2));
  });

  it('verification present for unique', () => {
    const r = unique(1, 1, 10, 1, -1, 2);
    assert.ok(r.verification?.includes('Verification'));
    assert.ok(r.steps.length >= 7);
  });

  it('WORKED_EXAMPLE matches engine', () => {
    const r = buildSubstitutionResult(
      WORKED_EXAMPLE.inputs.a1,
      WORKED_EXAMPLE.inputs.b1,
      WORKED_EXAMPLE.inputs.c1,
      WORKED_EXAMPLE.inputs.a2,
      WORKED_EXAMPLE.inputs.b2,
      WORKED_EXAMPLE.inputs.c2,
      WORKED_EXAMPLE.inputs.precision,
    );
    assert.equal(r.kind, WORKED_EXAMPLE.outputs.kind);
    assert.ok(Math.abs((r.x ?? 0) - WORKED_EXAMPLE.outputs.x) < 1e-6);
    assert.ok(Math.abs((r.y ?? 0) - WORKED_EXAMPLE.outputs.y) < 1e-6);
    assert.equal(r.formattedX, WORKED_EXAMPLE.outputs.formattedX);
    assert.equal(r.formattedY, WORKED_EXAMPLE.outputs.formattedY);
    assert.equal(r.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
    assert.equal(r.eq1, WORKED_EXAMPLE.outputs.eq1);
    assert.equal(r.eq2, WORKED_EXAMPLE.outputs.eq2);
    assert.equal(r.explanation, WORKED_EXAMPLE.outputs.explanation);
  });
});
