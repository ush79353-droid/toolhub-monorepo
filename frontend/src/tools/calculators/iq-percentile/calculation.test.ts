/**
 * Run: npx tsx --test src/tools/calculators/iq-percentile/calculation.test.ts
 */
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  IQ_MEAN,
  buildNormalCurve,
  calculateIqPercentile,
  explanationSentence,
  iqPercentileFromZ,
  iqZScore,
  standardNormalCdf,
} from './calculation';
import { collectFieldErrors, validateIqPercentileInput } from './validation';
import { createDefaultInput, createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function nearly(a: number, b: number, tol = 1e-4): boolean {
  return Math.abs(a - b) <= tol;
}

describe('IQ percentile standard normal CDF', () => {
  it('Φ(0) = 0.5', () => {
    assert.equal(standardNormalCdf(0), 0.5);
  });

  it('Φ(1) matches tabulated value', () => {
    assert.ok(nearly(standardNormalCdf(1), 0.841344746, 1e-6));
  });

  it('symmetry Φ(z) + Φ(−z) = 1', () => {
    assert.ok(nearly(standardNormalCdf(1.2) + standardNormalCdf(-1.2), 1, 1e-7));
  });

  it('tail saturation for |z| > 8', () => {
    assert.equal(standardNormalCdf(-9), 0);
    assert.equal(standardNormalCdf(9), 1);
  });
});

describe('IQ percentile z-score and percentile', () => {
  it('IQ 100, SD 15 → z = 0, 50th percentile', () => {
    assert.equal(iqZScore(100, 15, IQ_MEAN), 0);
    const result = calculateIqPercentile({ iqScore: 100, standardDeviation: 15 });
    assert.ok(nearly(result.percentile, 50, 1e-10));
    assert.equal(result.formattedPercentile, '50');
  });

  it('IQ 115, SD 15 → ~84.13th percentile (+1 SD)', () => {
    const p = iqPercentileFromZ(1);
    assert.ok(nearly(p, 84.1345, 1e-3));
    const result = calculateIqPercentile({ iqScore: 115, standardDeviation: 15 });
    assert.ok(nearly(result.percentile, p, 1e-6));
  });

  it('IQ 85, SD 15 → ~15.87th percentile (−1 SD)', () => {
    const result = calculateIqPercentile({ iqScore: 85, standardDeviation: 15 });
    assert.ok(nearly(result.percentile, 15.8655, 1e-3));
  });

  it('IQ 100, SD 16 → 50th percentile', () => {
    const result = calculateIqPercentile({ iqScore: 100, standardDeviation: 16 });
    assert.ok(nearly(result.percentile, 50, 1e-10));
  });

  it('IQ 130, SD 15 → ~97.72nd percentile', () => {
    const result = calculateIqPercentile({ iqScore: 130, standardDeviation: 15 });
    assert.ok(nearly(result.percentile, 97.7249, 1e-3));
  });

  it('larger σ lowers z and percentile for IQ above the mean', () => {
    const sd15 = calculateIqPercentile({ iqScore: 116, standardDeviation: 15 });
    const sd16 = calculateIqPercentile({ iqScore: 116, standardDeviation: 16 });
    assert.ok(sd16.zScore < sd15.zScore);
    assert.ok(sd16.percentile < sd15.percentile);
  });
});

describe('IQ percentile chart and copy', () => {
  it('buildNormalCurve is symmetric around the mean', () => {
    const curve = buildNormalCurve(15);
    const mid = curve[Math.floor(curve.length / 2)]!;
    assert.ok(nearly(mid.iq, IQ_MEAN, 0.5));
    const peak = curve.reduce((best, pt) => (pt.density > best.density ? pt : best));
    assert.ok(Math.abs(peak.iq - IQ_MEAN) < 2);
  });

  it('explanation at IQ 100 mentions ~50%', () => {
    const text = explanationSentence(100, 50);
    assert.match(text, /50%/);
    assert.match(text, /at or below/);
  });
});

describe('IQ percentile validation', () => {
  it('default fixture → valid 50th percentile', () => {
    const v = validateIqPercentileInput(createDefaultInput());
    assert.equal(v.isValid, true);
    assert.ok(v.result);
    assert.ok(nearly(v.result!.percentile, 50, 1e-10));
  });

  it('empty IQ → error', () => {
    const errors = collectFieldErrors(createEmptyInput());
    assert.ok(errors.iqScore);
  });

  it('IQ below range → error', () => {
    const errors = collectFieldErrors({ iqScore: '30', standardDeviation: 15 });
    assert.ok(errors.iqScore);
  });

  it('non-numeric IQ → error', () => {
    const errors = collectFieldErrors({ iqScore: 'abc', standardDeviation: 15 });
    assert.ok(errors.iqScore);
  });
});

describe('worked example lock', () => {
  it('matches WORKED_EXAMPLE literals', () => {
    const example = calculateIqPercentile(WORKED_EXAMPLE.inputs);
    assert.equal(example.zScore, WORKED_EXAMPLE.outputs.zScore);
    assert.ok(Math.abs(example.percentile - WORKED_EXAMPLE.outputs.percentile) < 1e-6);
    assert.equal(example.formattedPercentile, WORKED_EXAMPLE.outputs.formattedPercentile);
    assert.equal(example.formattedZScore, WORKED_EXAMPLE.outputs.formattedZScore);
  });
});

const worked = calculateIqPercentile(WORKED_EXAMPLE.inputs);
assert.equal(worked.zScore, WORKED_EXAMPLE.outputs.zScore);
assert.ok(Math.abs(worked.percentile - WORKED_EXAMPLE.outputs.percentile) < 1e-6);
assert.equal(worked.formattedPercentile, WORKED_EXAMPLE.outputs.formattedPercentile);
assert.equal(worked.formattedZScore, WORKED_EXAMPLE.outputs.formattedZScore);
console.log('iq-percentile/calculation.test.ts: ok');
