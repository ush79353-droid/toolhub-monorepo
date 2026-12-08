import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateAiWaterFootprint } from './calculation';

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
