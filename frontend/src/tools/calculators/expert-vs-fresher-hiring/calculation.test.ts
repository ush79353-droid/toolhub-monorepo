import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateExpertTotalCost,
  calculateFresherTotalCost,
  calculatePercentageDifference,
  generateCumulativeCostData,
  generateHiringComparison,
  identifyHigherCostOption,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateExpertVsFresher } from './validation';

describe('expert-vs-fresher-hiring', () => {
  it('expert total = wages×tenure + hiring', () => {
    assert.equal(calculateExpertTotalCost(100000, 12, 50000), 1_250_000);
  });

  it('fresher total includes one-time training', () => {
    assert.equal(
      calculateFresherTotalCost(50000, 12, 20000, 100000),
      720_000
    );
  });

  it('training period does not multiply training cost', () => {
    const r = generateHiringComparison({
      currency: 'PKR',
      expertWages: 100000,
      expertHiring: 0,
      expertTenure: 12,
      fresherWages: 50000,
      fresherHiring: 0,
      fresherTraining: 100000,
      fresherTrainingMonths: 6,
      fresherTenure: 12,
    });
    assert.equal(r.fresherTotal, 50_000 * 12 + 100_000);
    assert.equal(r.fresherTrainingMonths, 6);
  });

  it('identifies higher cost and percent of lower', () => {
    assert.equal(identifyHigherCostOption(100, 80), 'expert');
    assert.equal(identifyHigherCostOption(80, 100), 'fresher');
    assert.equal(identifyHigherCostOption(90, 90), 'equal');
    assert.equal(calculatePercentageDifference(100, 80), 25);
  });

  it('chart counts hiring/training once', () => {
    const pts = generateCumulativeCostData(10, 100, 3, 5, 40, 20, 3);
    assert.equal(pts.length, 3);
    assert.equal(pts[0]!.expertCumulative, 110);
    assert.equal(pts[2]!.expertCumulative, 130);
    assert.equal(pts[0]!.fresherCumulative, 65);
    assert.equal(pts[2]!.fresherCumulative, 75);
  });

  it('evaluate sample inputs', () => {
    const { errors, result } = evaluateExpertVsFresher({
      ...createEmptyInput(),
      expertWages: '100000',
      expertHiring: '50000',
      fresherWages: '50000',
      fresherHiring: '20000',
      fresherTraining: '100000',
    });
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result!.expertTotal, 1_250_000);
    assert.equal(result!.fresherTotal, 720_000);
    assert.equal(result!.higherCost, 'expert');
    assert.equal(result!.chartPoints.length, 12);
  });

  it('rejects blank wages and non-positive tenure', () => {
    assert.ok(
      evaluateExpertVsFresher(createEmptyInput()).errors.expertWages
    );
    assert.ok(
      evaluateExpertVsFresher({
        ...createEmptyInput(),
        expertWages: '1',
        fresherWages: '1',
        expertTenure: '0',
      }).errors.expertTenure
    );
  });

  it('equal costs message', () => {
    const r = generateHiringComparison({
      currency: 'PKR',
      expertWages: 10,
      expertHiring: 0,
      expertTenure: 10,
      fresherWages: 5,
      fresherHiring: 0,
      fresherTraining: 50,
      fresherTrainingMonths: 1,
      fresherTenure: 10,
    });
    assert.equal(r.higherCost, 'equal');
    assert.equal(r.absoluteDifference, 0);
  });
});
