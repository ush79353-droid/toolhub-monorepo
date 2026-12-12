import assert from 'node:assert/strict';
import {
  AU_NZ_STANDARD_DRINK_GRAMS,
  ethanolGramsFromVolumeAbv,
  calculateStandardDrinks,
  US_STANDARD_DRINK_GRAMS,
} from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

const g355 = ethanolGramsFromVolumeAbv(355, 5, 1);
assert.ok(Math.abs(g355 - 14) < 0.05, `355 mL 5% ≈ 14 g, got ${g355}`);

const us = calculateStandardDrinks({
  ...createDefaultInput(),
  region: 'us_canada',
  regularBeerCount: '1',
});
assert.equal(us.gramsPerStandardDrink, US_STANDARD_DRINK_GRAMS);
assert.ok(us.standardDrinks > 0.95 && us.standardDrinks < 1.05);
assert.match(us.regionNote, /13\.45/);

const au = calculateStandardDrinks({
  ...createDefaultInput(),
  region: 'au_nz',
  regularBeerCount: '1',
});
assert.equal(au.gramsPerStandardDrink, AU_NZ_STANDARD_DRINK_GRAMS);
assert.ok(au.standardDrinks > us.standardDrinks);

const custom = calculateStandardDrinks({
  ...createDefaultInput(),
  customVolumeRaw: '355',
  customVolumeUnit: 'mL',
  customAbvRaw: '5',
  customCountRaw: '1',
});
assert.ok(Math.abs(custom.customEthanolGrams - 14) < 0.05);
assert.ok(Math.abs(custom.standardDrinks - 1) < 0.05);

const zero = calculateStandardDrinks(createDefaultInput());
assert.equal(zero.standardDrinks, 0);

{
  const example = calculateStandardDrinks(WORKED_EXAMPLE.inputs);
  assert.equal(example.region, WORKED_EXAMPLE.outputs.region);
  assert.equal(
    example.gramsPerStandardDrink,
    WORKED_EXAMPLE.outputs.gramsPerStandardDrink,
  );
  assert.ok(
    Math.abs(example.totalEthanolGrams - WORKED_EXAMPLE.outputs.totalEthanolGrams) < 1e-6,
  );
  assert.ok(
    Math.abs(example.standardDrinks - WORKED_EXAMPLE.outputs.standardDrinks) < 1e-6,
  );
  assert.equal(
    example.customEthanolGrams,
    WORKED_EXAMPLE.outputs.customEthanolGrams,
  );
  assert.equal(
    example.customStandardDrinks,
    WORKED_EXAMPLE.outputs.customStandardDrinks,
  );
  assert.equal(example.regionNote, WORKED_EXAMPLE.outputs.regionNote);
}

console.log('standard-drink calculation.test.ts: ok');
