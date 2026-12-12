import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateRawDogFood,
  massPercentOfBody,
} from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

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

  it('worked example matches engine', () => {
    const example = calculateRawDogFood(WORKED_EXAMPLE.inputs);
    assert.equal(example.dailyFoodKg, WORKED_EXAMPLE.outputs.dailyFoodKg);
    assert.equal(example.massPercent, WORKED_EXAMPLE.outputs.massPercent);
    assert.equal(example.muscleKg, WORKED_EXAMPLE.outputs.muscleKg);
    assert.equal(example.boneKg, WORKED_EXAMPLE.outputs.boneKg);
    assert.equal(example.liverKg, WORKED_EXAMPLE.outputs.liverKg);
    assert.equal(example.organKg, WORKED_EXAMPLE.outputs.organKg);
    assert.equal(example.veggieKg, WORKED_EXAMPLE.outputs.veggieKg);
    assert.equal(example.seedsKg, WORKED_EXAMPLE.outputs.seedsKg);
    assert.equal(example.fruitsKg, WORKED_EXAMPLE.outputs.fruitsKg);
    assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});

{
  const example = calculateRawDogFood(WORKED_EXAMPLE.inputs);
  assert.equal(example.dailyFoodKg, WORKED_EXAMPLE.outputs.dailyFoodKg);
  assert.equal(example.massPercent, WORKED_EXAMPLE.outputs.massPercent);
  assert.equal(example.muscleKg, WORKED_EXAMPLE.outputs.muscleKg);
  assert.equal(example.boneKg, WORKED_EXAMPLE.outputs.boneKg);
  assert.equal(example.liverKg, WORKED_EXAMPLE.outputs.liverKg);
  assert.equal(example.organKg, WORKED_EXAMPLE.outputs.organKg);
  assert.equal(example.veggieKg, WORKED_EXAMPLE.outputs.veggieKg);
  assert.equal(example.seedsKg, WORKED_EXAMPLE.outputs.seedsKg);
  assert.equal(example.fruitsKg, WORKED_EXAMPLE.outputs.fruitsKg);
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}
