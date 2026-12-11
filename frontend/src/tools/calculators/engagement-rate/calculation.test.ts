import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateAverageER,
  calculateERByFollowers,
  calculateERByImpressions,
  calculateERByReach,
  calculateERByViews,
  calculateMultiPostER,
  calculateWeightedER,
  formatEngagementPercentage,
} from './calculation';
import { createBlankInput, createEmptyInput, createPost } from './types';
import { evaluateEngagement } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('engagement-rate-calculator', () => {
  it('ER by reach 250/5000 = 5%', () => {
    assert.equal(calculateERByReach(250, 5000), 5);
  });

  it('ER by impressions 300/10000 = 3%', () => {
    assert.equal(calculateERByImpressions(300, 10000), 3);
  });

  it('ER by followers 400/8000 = 5%', () => {
    assert.equal(calculateERByFollowers(400, 8000), 5);
  });

  it('ER by views 150/3000 = 5%', () => {
    assert.equal(calculateERByViews(150, 3000), 5);
  });

  it('rejects zero denominator', () => {
    assert.throws(() => calculateERByReach(10, 0));
  });

  it('allows rate above 100%', () => {
    assert.equal(calculateERByReach(150, 100), 150);
  });

  it('average vs weighted remain distinct', () => {
    const r = calculateMultiPostER([
      { engagements: 250, reach: 5000 }, // 5%
      { engagements: 300, reach: 10000 }, // 3%
    ]);
    assert.equal(r.averageRatePercent, 4);
    assert.equal(r.weightedRatePercent, (550 / 15000) * 100);
    assert.notEqual(r.averageRatePercent, r.weightedRatePercent);
    assert.equal(calculateAverageER([5, 3]), 4);
    assert.equal(calculateWeightedER(550, 15000), (550 / 15000) * 100);
  });

  it('format percentage', () => {
    assert.equal(formatEngagementPercentage(5), '5.00%');
    assert.equal(formatEngagementPercentage(3.333), '3.33%');
  });

  it('evaluate default reach and blank', () => {
    const ok = evaluateEngagement(createEmptyInput());
    assert.equal(ok.result?.kind, 'single');
    if (ok.result?.kind === 'single') {
      assert.equal(ok.result.ratePercent, 5);
    }
    const blank = evaluateEngagement(createBlankInput());
    assert.equal(blank.result, null);

    const avg = evaluateEngagement({
      ...createEmptyInput(),
      mode: 'average',
      posts: [createPost('250', '5000'), createPost('300', '10000')],
    });
    assert.equal(avg.result?.kind, 'average');
    if (avg.result?.kind === 'average') {
      assert.equal(avg.result.averageRatePercent, 4);
    }
  });

  it('validation rejects zero reach', () => {
    const bad = evaluateEngagement({
      ...createEmptyInput(),
      denominator: '0',
    });
    assert.ok(bad.errors.denominator);
  });

  it('WORKED_EXAMPLE locked to engine output', () => {
    const rate = calculateERByReach(
      WORKED_EXAMPLE.inputs.engagements,
      WORKED_EXAMPLE.inputs.reach,
    );
    assert.equal(rate, WORKED_EXAMPLE.outputs.ratePercent);
    assert.equal(
      formatEngagementPercentage(rate),
      WORKED_EXAMPLE.outputs.display,
    );
  });
});
