import assert from 'node:assert/strict';
import {
  calculateGlycemicLoad,
  classifyGl,
  glycemicLoad,
} from './calculation';
import { createDefaultInput } from './types';
import { validateGlycemicLoadInput } from './validation';

assert.equal(glycemicLoad(80, 7), 5.6);
assert.equal(classifyGl(5.6).band, 'low');
assert.equal(classifyGl(10).band, 'low');
assert.equal(classifyGl(11).band, 'medium');
assert.equal(classifyGl(19).band, 'medium');
assert.equal(classifyGl(20).band, 'high');

const r = calculateGlycemicLoad({ gi: 80, carbsGrams: 7 });
assert.equal(r.formattedGl, '5.6');
assert.equal(r.band, 'low');

assert.equal(glycemicLoad(0, 50), 0);
assert.equal(glycemicLoad(100, 0), 0);

const blank = validateGlycemicLoadInput(createDefaultInput());
assert.equal(blank.isValid, false);

const ok = validateGlycemicLoadInput({
  ...createDefaultInput(),
  gi: '80',
  carbsGrams: '7',
});
assert.equal(ok.isValid, true);
assert.equal(ok.synced.gl, '5.6');

const bad = validateGlycemicLoadInput({
  ...createDefaultInput(),
  gi: 'abc',
  carbsGrams: '7',
});
assert.equal(bad.isValid, false);

import { WORKED_EXAMPLE } from './worked-example';

const worked = calculateGlycemicLoad({
  gi: WORKED_EXAMPLE.inputs.gi,
  carbsGrams: WORKED_EXAMPLE.inputs.carbsGrams,
});
assert.ok(Math.abs(worked.gl - WORKED_EXAMPLE.outputs.gl) < 1e-6);
assert.equal(worked.band, WORKED_EXAMPLE.outputs.band);
assert.equal(worked.bandLabel, WORKED_EXAMPLE.outputs.bandLabel);
assert.equal(worked.formattedGl, WORKED_EXAMPLE.outputs.formattedGl);

console.log('glycemic-load calculation.test.ts: ok');
