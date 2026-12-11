import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  alternatingTerm,
  calculateHarmonicSeries,
  classifyInfiniteSeries,
  generalizedTerm,
  harmonicNumberExact,
  kahanSum,
} from './calculation';
import { LN2, createEmptyInput } from './types';
import { evaluateHarmonicSeries } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function near(actual: number, expected: number, eps = 1e-9) {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `expected ${expected}, got ${actual}`
  );
}

describe('Harmonic Series engine', () => {
  it('H1 = 1', () => {
    near(harmonicNumberExact(1), 1);
  });

  it('H5 ≈ 2.2833333333', () => {
    near(harmonicNumberExact(5), 2.283333333333333, 1e-12);
  });

  it('H10 ≈ 2.9289682540', () => {
    near(harmonicNumberExact(10), 2.9289682539682538, 1e-12);
  });

  it('H_{3,2} = 1.3611111111', () => {
    const s = kahanSum(1, 3, (k) => generalizedTerm(k, 2));
    near(s, 1 + 1 / 4 + 1 / 9, 1e-15);
    near(s, 1.3611111111111112, 1e-12);
  });

  it('A4 = 0.5833333333', () => {
    const s = kahanSum(1, 4, alternatingTerm);
    near(s, 1 - 0.5 + 1 / 3 - 0.25, 1e-15);
    near(s, 0.5833333333333334, 1e-12);
  });

  it('alternating partial sums approach ln(2)', () => {
    const a200 = kahanSum(1, 200, alternatingTerm);
    near(a200, LN2, 0.005);
  });

  it('convergence classifications', () => {
    assert.equal(
      classifyInfiniteSeries('standard', null).classification,
      'divergent-positive'
    );
    assert.equal(
      classifyInfiniteSeries('alternating', null).classification,
      'convergent-conditional'
    );
    assert.equal(
      classifyInfiniteSeries('generalized', 2).classification,
      'convergent-absolute'
    );
    assert.equal(
      classifyInfiniteSeries('generalized', 1).classification,
      'divergent-positive'
    );
    assert.equal(
      classifyInfiniteSeries('generalized', 0.5).classification,
      'divergent-positive'
    );
  });

  it('custom starting term: sum k=5..14', () => {
    const r = calculateHarmonicSeries(
      {
        ...createEmptyInput(),
        calcMode: 'partial',
        seriesFamily: 'standard',
        startTerm: '5',
        termCount: '10',
        precision: 10,
      },
      { start: 5, termCount: 10, n: 10, exponent: null }
    );
    assert.equal(r.start, 5);
    assert.equal(r.end, 14);
    const expected = kahanSum(5, 14, (k) => 1 / k);
    near(r.sum, expected, 1e-12);
  });

  it('precision change does not change underlying sum', () => {
    const a = evaluateHarmonicSeries({
      ...createEmptyInput(),
      precision: 2,
    });
    const b = evaluateHarmonicSeries({
      ...createEmptyInput(),
      precision: 12,
    });
    assert.ok(a.result && b.result);
    near(a.result!.sum, b.result!.sum, 0);
    assert.notEqual(a.result!.sumLabel, b.result!.sumLabel);
  });

  it('rejects invalid inputs', () => {
    const bad = evaluateHarmonicSeries({
      ...createEmptyInput(),
      termCount: '0',
    });
    assert.equal(bad.result, null);
    assert.ok(bad.errors.termCount);
  });
});

{
  const r = calculateHarmonicSeries(
    {
      ...createEmptyInput(),
      calcMode: WORKED_EXAMPLE.inputs.calcMode,
      seriesFamily: WORKED_EXAMPLE.inputs.seriesFamily,
      n: String(WORKED_EXAMPLE.inputs.n),
      precision: WORKED_EXAMPLE.inputs.precision,
    },
    {
      start: 1,
      termCount: WORKED_EXAMPLE.inputs.n,
      n: WORKED_EXAMPLE.inputs.n,
      exponent: null,
    },
  );
  assert.ok(Math.abs(r.sum - WORKED_EXAMPLE.outputs.sum) < 1e-6);
  assert.equal(r.sumLabel, WORKED_EXAMPLE.outputs.sumLabel);
  assert.equal(r.start, WORKED_EXAMPLE.outputs.start);
  assert.equal(r.end, WORKED_EXAMPLE.outputs.end);
  assert.ok(Math.abs(r.firstTerm - WORKED_EXAMPLE.outputs.firstTerm) < 1e-6);
  assert.ok(Math.abs(r.lastTerm - WORKED_EXAMPLE.outputs.lastTerm) < 1e-6);
}
