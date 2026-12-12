/**
 * Run: npx tsx --test src/tools/calculators/tinetti/calculation.test.ts
 */
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  BALANCE_MAX,
  calculateTinetti,
  classifyRisk,
  GAIT_MAX,
  screenshotFixtureInput,
  TOTAL_MAX,
} from './calculation';
import { createDefaultInput } from './types';
import { validateTinettiInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('Tinetti POMA totals', () => {
  it('screenshot fixture → 10 + 10 = 20 moderate', () => {
    const r = calculateTinetti(screenshotFixtureInput());
    assert.ok(r);
    assert.equal(r!.balanceTotal, 10);
    assert.equal(r!.gaitTotal, 10);
    assert.equal(r!.total, 20);
    assert.equal(r!.riskBand, 'moderate');
  });

  it('maxima are 16 + 12 = 28', () => {
    assert.equal(BALANCE_MAX + GAIT_MAX, TOTAL_MAX);
  });
});

describe('risk bands', () => {
  it('≤18 high, 19–23 moderate, ≥24 low', () => {
    assert.equal(classifyRisk(18).band, 'high');
    assert.equal(classifyRisk(19).band, 'moderate');
    assert.equal(classifyRisk(23).band, 'moderate');
    assert.equal(classifyRisk(24).band, 'low');
  });
});

describe('validation', () => {
  it('blank → no result', () => {
    assert.equal(validateTinettiInput(createDefaultInput()).result, null);
  });
});

{
  const r = calculateTinetti(WORKED_EXAMPLE.inputs);
  assert.ok(r);
  assert.equal(r!.balanceTotal, WORKED_EXAMPLE.outputs.balanceTotal);
  assert.equal(r!.gaitTotal, WORKED_EXAMPLE.outputs.gaitTotal);
  assert.equal(r!.total, WORKED_EXAMPLE.outputs.total);
  assert.equal(r!.riskBand, WORKED_EXAMPLE.outputs.riskBand);
  assert.equal(r!.riskLabel, WORKED_EXAMPLE.outputs.riskLabel);
}
