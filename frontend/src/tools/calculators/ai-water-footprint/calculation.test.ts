import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateAiWaterFootprint } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateAiWaterFootprint', () => {
  it('ChatGPT 8 queries × 1 user → 302.48 mL/day', () => {
    const r = calculateAiWaterFootprint({
      modelId: 'chatgpt',
      queriesPerDay: '8',
      userScale: 'you',
    });
    assert.equal(r.waterMlPerDay, 302.48);
    assert.equal(r.energyWhPerDay, 81.92);
  });

  it('requires user scale', () => {
    assert.throws(
      () =>
        calculateAiWaterFootprint({
          modelId: 'chatgpt',
          queriesPerDay: '8',
          userScale: '',
        }),
      /select who/i,
    );
  });

  it('scales to 10 users', () => {
    const r = calculateAiWaterFootprint({
      modelId: 'gemini',
      queriesPerDay: '8',
      userScale: 'small',
    });
    assert.equal(r.waterMlPerDay, 288.8);
  });
});

const worked = calculateAiWaterFootprint(WORKED_EXAMPLE.inputs);
assert.equal(worked.users, WORKED_EXAMPLE.outputs.users);
assert.ok(Math.abs(worked.waterMlPerDay - WORKED_EXAMPLE.outputs.waterMlPerDay) < 1e-6);
assert.ok(Math.abs(worked.energyWhPerDay - WORKED_EXAMPLE.outputs.energyWhPerDay) < 1e-6);
assert.ok(Math.abs(worked.showersPerYear - WORKED_EXAMPLE.outputs.showersPerYear) < 1e-6);
assert.ok(Math.abs(worked.bottlesPerYear - WORKED_EXAMPLE.outputs.bottlesPerYear) < 1e-6);
