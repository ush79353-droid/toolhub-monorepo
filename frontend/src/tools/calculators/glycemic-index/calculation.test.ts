import assert from 'node:assert/strict';
import { classifyGi, resultForFoodId } from './calculation';
import { findFoodById, GI_FOODS } from './foods';
import { createDefaultInput } from './types';
import { validateGlycemicIndexInput } from './validation';

assert.equal(classifyGi(55).band, 'low');
assert.equal(classifyGi(56).band, 'medium');
assert.equal(classifyGi(69).band, 'medium');
assert.equal(classifyGi(70).band, 'high');

const fixtures: [string, number, string][] = [
  ['banana-cake-sugar', 47, 'low'],
  ['chocolate-pudding', 47, 'low'],
  ['apple-raw', 40, 'low'],
  ['bagel-white', 69, 'medium'],
  ['baked-beans', 40, 'low'],
  ['apple-juice', 41, 'low'],
];

for (const [id, gi, band] of fixtures) {
  const food = findFoodById(id);
  assert.ok(food, id);
  assert.equal(food!.gi, gi);
  const r = resultForFoodId(id);
  assert.ok(r);
  assert.equal(r!.band, band);
}

assert.ok(GI_FOODS.length >= 12);

const empty = validateGlycemicIndexInput(createDefaultInput());
assert.equal(empty.isValid, false);
assert.equal(empty.results.length, 0);

const selected = validateGlycemicIndexInput({
  ...createDefaultInput(),
  selections: {
    ...createDefaultInput().selections,
    sweetTreats: 'banana-cake-sugar',
    cereal: 'bagel-white',
  },
});
assert.equal(selected.isValid, true);
assert.equal(selected.results.length, 2);

import { WORKED_EXAMPLE } from './worked-example';

const worked = resultForFoodId(WORKED_EXAMPLE.inputs.foodId);
assert.ok(worked);
assert.equal(worked!.food.gi, WORKED_EXAMPLE.outputs.gi);
assert.equal(worked!.band, WORKED_EXAMPLE.outputs.band);
assert.equal(worked!.bandLabel, WORKED_EXAMPLE.outputs.bandLabel);
assert.equal(worked!.food.name, WORKED_EXAMPLE.outputs.foodName);

console.log('glycemic-index calculation.test.ts: ok');
