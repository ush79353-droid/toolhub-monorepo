import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateRawDogFood,
  massPercentOfBody,
} from './calculation';
import { createDefaultInput } from './types';

describe('raw dog food', () => {
  it('adult 20 kg → 0.5 kg/day; muscle 0.35 kg', () => {
    const r = calculateRawDogFood(createDefaultInput());
    assert.equal(r.massPercent, 0.025);
    assert.equal(r.dailyFoodKg, 0.5);
    assert.equal(r.muscleKg, 0.35);
  });

  it('puppy mass percents by age', () => {
    assert.equal(massPercentOfBody('puppy', 3), 0.08);
    assert.equal(massPercentOfBody('puppy', 5), 0.07);
    assert.equal(massPercentOfBody('puppy', 8), 0.04);
    assert.equal(massPercentOfBody('puppy', 11), 0.03);
  });
});
