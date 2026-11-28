import assert from 'node:assert/strict';
import {
  AU_NZ_STANDARD_DRINK_GRAMS,
  ethanolGramsFromVolumeAbv,
  calculateStandardDrinks,
  US_STANDARD_DRINK_GRAMS,
} from './calculation';
import { createDefaultInput } from './types';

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

console.log('standard-drink calculation.test.ts: ok');
