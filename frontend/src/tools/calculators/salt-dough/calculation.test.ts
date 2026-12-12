import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  dryToGrams,
  generateSaltDoughResult,
  scaleRecipeFromFlour,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateSaltDough } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('salt-dough-calculator', () => {
  it('classic 200 g flour → 200 salt / 125 water', () => {
    const s = scaleRecipeFromFlour(200, 'classic');
    assert.equal(s.flour, 200);
    assert.equal(s.salt, 200);
    assert.equal(s.water, 125);

    const r = generateSaltDoughResult({
      recipeId: 'classic',
      editedAmount: 200,
      lastEdited: 'flour',
      flourUnit: 'g',
      saltUnit: 'g',
      waterUnit: 'ml',
    });
    assert.equal(r.flour, 200);
    assert.equal(r.salt, 200);
    assert.equal(r.water, 125);
  });

  it('classic 400 / 100 / 800 g flour scales', () => {
    assert.deepEqual(scaleRecipeFromFlour(400, 'classic'), {
      flour: 400,
      salt: 400,
      water: 250,
    });
    assert.deepEqual(scaleRecipeFromFlour(100, 'classic'), {
      flour: 100,
      salt: 100,
      water: 62.5,
    });
    assert.deepEqual(scaleRecipeFromFlour(800, 'classic'), {
      flour: 800,
      salt: 800,
      water: 500,
    });
  });

  it('volume recipe 2 cups flour → 1 salt / 0.75 water', () => {
    const r = generateSaltDoughResult({
      recipeId: 'volume',
      editedAmount: 2,
      lastEdited: 'flour',
      flourUnit: 'cups',
      saltUnit: 'cups',
      waterUnit: 'cups',
    });
    assert.equal(r.flour, 2);
    assert.equal(r.salt, 1);
    assert.equal(r.water, 0.75);
  });

  it('flour cups use flour density not salt density', () => {
    assert.equal(dryToGrams(1, 'cups', 'flour'), 120);
    assert.equal(dryToGrams(1, 'cups', 'salt'), 273);
  });

  it('evaluate default classic fixture and reject zero flour', () => {
    const ok = evaluateSaltDough(createEmptyInput());
    assert.ok(ok.result);
    assert.equal(ok.result!.flour, 200);
    assert.equal(ok.result!.salt, 200);
    assert.equal(ok.result!.water, 125);

    const bad = evaluateSaltDough({
      ...createEmptyInput(),
      flour: '0',
      lastEdited: 'flour',
    });
    assert.equal(bad.result, null);
    assert.match(bad.errors.flour ?? '', /greater than zero/);
  });
});

const example = generateSaltDoughResult({
  recipeId: WORKED_EXAMPLE.inputs.recipeId,
  editedAmount: WORKED_EXAMPLE.inputs.editedAmount,
  lastEdited: WORKED_EXAMPLE.inputs.lastEdited,
  flourUnit: WORKED_EXAMPLE.inputs.flourUnit,
  saltUnit: WORKED_EXAMPLE.inputs.saltUnit,
  waterUnit: WORKED_EXAMPLE.inputs.waterUnit,
});
assert.ok(Math.abs(example.flour - WORKED_EXAMPLE.outputs.flour) < 1e-6);
assert.ok(Math.abs(example.salt - WORKED_EXAMPLE.outputs.salt) < 1e-6);
assert.ok(Math.abs(example.water - WORKED_EXAMPLE.outputs.water) < 1e-6);
assert.equal(example.flourDisplay, WORKED_EXAMPLE.outputs.flourDisplay);
assert.equal(example.saltDisplay, WORKED_EXAMPLE.outputs.saltDisplay);
assert.equal(example.waterDisplay, WORKED_EXAMPLE.outputs.waterDisplay);

console.log('salt-dough calculation.test.ts: worked example locked');
