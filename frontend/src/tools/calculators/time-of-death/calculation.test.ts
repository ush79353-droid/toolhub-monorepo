/**
 * Run: npx tsx --test src/tools/calculators/time-of-death/calculation.test.ts
 */
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateTimeOfDeath,
  coolingRateFPerHr,
  tempToF,
} from './calculation';
import { createDefaultInput } from './types';
import { validateTimeOfDeathInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('algor mortis cooling rate', () => {
  it('uses 1.5 °F/hr below freezing ambient', () => {
    assert.equal(coolingRateFPerHr(20), 1.5);
    // Exactly 0 °C = 32 °F uses the warm factor (≥ 32 °F → 0.75)
    assert.equal(coolingRateFPerHr(tempToF(0, 'C')), 0.75);
    assert.equal(coolingRateFPerHr(tempToF(-0.1, 'C')), 1.5);
  });

  it('uses 0.75 °F/hr at warm ambient', () => {
    assert.equal(coolingRateFPerHr(70), 0.75);
  });
});

describe('time since death', () => {
  it('living core at warm ambient → ~0 hr', () => {
    const r = calculateTimeOfDeath({
      ...createDefaultInput(),
      bodyTemperature: '98.6',
      ambientTemperature: '70',
      tempUnit: 'F',
    });
    assert.ok(r);
    assert.ok(r!.centralTime < 0.01);
  });

  it('body 86 °F, ambient 70 °F → 16.8 hr', () => {
    const r = calculateTimeOfDeath({
      ...createDefaultInput(),
      bodyTemperature: '86',
      ambientTemperature: '70',
      tempUnit: 'F',
      timeUnit: 'hr',
    });
    assert.ok(r);
    assert.ok(Math.abs(r!.centralTime - 16.8) < 1e-9);
  });
});

describe('reverse body temperature', () => {
  it('8 hr at 70 °F ambient → body ≈ 92.6 °F', () => {
    const r = calculateTimeOfDeath({
      ...createDefaultInput(),
      mode: 'bodyTemperature',
      ambientTemperature: '70',
      elapsedTime: '8',
      tempUnit: 'F',
      timeUnit: 'hr',
    });
    assert.ok(r?.formattedBodyTemp);
    assert.equal(r!.estimatedBodyTempDisplay!.toFixed(1), '92.6');
  });
});

describe('validation', () => {
  it('blank → no result', () => {
    assert.equal(validateTimeOfDeathInput(createDefaultInput()).result, null);
  });
});

{
  const worked = calculateTimeOfDeath({ ...WORKED_EXAMPLE.inputs });
  assert.ok(worked);
  assert.ok(Math.abs(worked!.centralTime - WORKED_EXAMPLE.outputs.centralTime) < 1e-6);
  assert.ok(Math.abs(worked!.minTime - WORKED_EXAMPLE.outputs.minTime) < 1e-6);
  assert.ok(Math.abs(worked!.maxTime - WORKED_EXAMPLE.outputs.maxTime) < 1e-6);
  assert.equal(worked!.formattedCentral, WORKED_EXAMPLE.outputs.formattedCentral);
  assert.equal(worked!.formattedMin, WORKED_EXAMPLE.outputs.formattedMin);
  assert.equal(worked!.formattedMax, WORKED_EXAMPLE.outputs.formattedMax);
  assert.equal(worked!.coolingRateFPerHr, WORKED_EXAMPLE.outputs.coolingRateFPerHr);
}
