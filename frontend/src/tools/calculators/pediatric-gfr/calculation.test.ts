import assert from 'node:assert/strict';
import {
  bedsideSchwartzEgfr,
  calculatePediatricGfr,
  ckidCombinedEgfr,
  ckidCystatinOnlyEgfr,
} from './calculation';
import { validatePediatricGfrInput } from './validation';
import { createDefaultInput } from './types';

assert.equal(bedsideSchwartzEgfr(100, 1), 41.3);
assert.ok(Math.abs(ckidCystatinOnlyEgfr(1) - 70.69) < 0.01);

const combined = ckidCombinedEgfr({
  heightCm: 140,
  scrMgDl: 1,
  cystatinMgL: 1,
  bunMgDl: 30,
  sex: 'female',
});
assert.ok(combined > 0 && Number.isFinite(combined));

const partial = calculatePediatricGfr({
  sex: 'female',
  heightCm: 100,
  scrMgDl: 1,
  cystatinMgL: null,
  bunMgDl: null,
});
assert.equal(partial.bedside.available, true);
assert.equal(partial.bedside.value, 41.3);
assert.equal(partial.cystatinOnly.available, false);
assert.equal(partial.combined.available, false);

assert.equal(createDefaultInput().sex, 'female');
assert.equal(validatePediatricGfrInput(createDefaultInput()).result, null);

const ok = validatePediatricGfrInput({
  ...createDefaultInput(),
  heightRaw: '100',
  creatinineRaw: '1',
});
assert.equal(ok.result?.bedside.value, 41.3);

console.log('pediatric-gfr calculation.test.ts: ok');
