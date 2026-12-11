import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  ASYMPTOTIC_PERCENT,
  calculateOptimalRejectionCount,
  calculateSelectionProbability,
  calculateSelectionThreshold,
  formatPercent,
  generateDatingTheoryResult,
  rejectCountFromPercent,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateDatingTheory } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('dating-theory-calculator', () => {
  it('optimal r = floor(n/e) and selection start', () => {
    assert.equal(calculateOptimalRejectionCount(1), 0);
    assert.equal(calculateOptimalRejectionCount(5), 1); // floor(5/e)=1
    assert.equal(calculateOptimalRejectionCount(10), 3);
    assert.equal(calculateSelectionThreshold(1), 2);
  });

  it('exact P(r,n) for small n', () => {
    // n=1, r=0 → 1
    assert.equal(calculateSelectionProbability(0, 1), 1);
    // n=2, r=0 → 1/2
    assert.equal(calculateSelectionProbability(0, 2), 0.5);
    // n=2, r=1 → (1/2)*(1/1)=0.5
    assert.equal(calculateSelectionProbability(1, 2), 0.5);
    // n=3, r=1 → (1/3)*(1/1 + 1/2) = (1/3)*(1.5)=0.5
    assert.ok(
      Math.abs(calculateSelectionProbability(1, 3) - 0.5) < 1e-12
    );
  });

  it('n=5 optimal ≈ 43.33%', () => {
    const r = calculateOptimalRejectionCount(5);
    assert.equal(r, 1);
    const p = calculateSelectionProbability(r, 5);
    // (1/5)*(1 + 1/2 + 1/3 + 1/4) = 0.2 * (2.08333...) = 0.41666...
    assert.ok(Math.abs(p - (1 / 5) * (1 + 0.5 + 1 / 3 + 0.25)) < 1e-12);
    assert.ok(p > 0.4 && p < 0.45);
  });

  it('custom percent and asymptotic benchmark', () => {
    assert.equal(rejectCountFromPercent(100, 37), 37);
    assert.ok(Math.abs(ASYMPTOTIC_PERCENT - 100 / Math.E) < 1e-9);

    const opt = generateDatingTheoryResult({
      n: 100,
      strategy: 'optimal',
      rejectPercent: 0,
      rejectCountCustom: 0,
    });
    assert.equal(opt.rejectCount, 36); // floor(100/e)=36
    assert.ok(opt.probabilityPercent > 35 && opt.probabilityPercent < 38);

    const custom = generateDatingTheoryResult({
      n: 100,
      strategy: 'customPercent',
      rejectPercent: 12,
      rejectCountCustom: 0,
    });
    assert.equal(custom.rejectCount, 12);
    assert.ok(custom.probability < opt.probability);
  });

  it('evaluate default fixture; reject zero/decimal n', () => {
    const ok = evaluateDatingTheory(createEmptyInput());
    assert.ok(ok.result);
    assert.equal(ok.result!.n, 5);
    assert.equal(ok.result!.rejectCount, 1);

    const zero = evaluateDatingTheory({
      ...createEmptyInput(),
      candidates: '0',
    });
    assert.equal(zero.result, null);

    const dec = evaluateDatingTheory({
      ...createEmptyInput(),
      candidates: '5.5',
    });
    assert.equal(dec.result, null);
  });

  it('worked example', () => {
    const worked = generateDatingTheoryResult({
      n: WORKED_EXAMPLE.inputs.n,
      strategy: WORKED_EXAMPLE.inputs.strategy,
      rejectPercent: WORKED_EXAMPLE.inputs.rejectPercent,
      rejectCountCustom: WORKED_EXAMPLE.inputs.rejectCountCustom,
    });
    assert.equal(worked.rejectCount, WORKED_EXAMPLE.outputs.rejectCount);
    assert.equal(worked.selectionStart, WORKED_EXAMPLE.outputs.selectionStart);
    assert.ok(
      Math.abs(worked.probability - WORKED_EXAMPLE.outputs.probability) < 1e-6,
    );
    assert.ok(
      Math.abs(
        worked.probabilityPercent - WORKED_EXAMPLE.outputs.probabilityPercent,
      ) < 1e-6,
    );
    assert.equal(
      formatPercent(worked.probability),
      WORKED_EXAMPLE.outputs.formattedProbability,
    );
  });
});
