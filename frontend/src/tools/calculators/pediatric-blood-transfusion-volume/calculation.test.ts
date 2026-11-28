import assert from 'node:assert/strict';
import {
  calculatePediatricBloodTransfusionVolume,
  lbToKg,
} from './calculation';
import { validatePediatricBloodTransfusionVolumeInput } from './validation';
import { createDefaultInput } from './types';

const synth = calculatePediatricBloodTransfusionVolume({
  weightKg: 10,
  hbIncrementGdL: 1,
  hematocritPercent: 60,
});
assert.equal(synth.volumeMl, 50);
assert.equal(synth.hematocritFraction, 0.6);

assert.ok(Math.abs(lbToKg(22.046) - 10) < 0.01);

assert.equal(
  validatePediatricBloodTransfusionVolumeInput(createDefaultInput()).result,
  null,
);

const zeroHct = validatePediatricBloodTransfusionVolumeInput({
  ...createDefaultInput(),
  weightRaw: '10',
  hbIncrementRaw: '1',
  hematocritPctRaw: '0',
});
assert.equal(zeroHct.result, null);
assert.match(zeroHct.errors.hematocritPctRaw ?? '', /zero/i);

const ok = validatePediatricBloodTransfusionVolumeInput({
  ...createDefaultInput(),
  weightRaw: '10',
  hbIncrementRaw: '1',
  hematocritPctRaw: '60',
});
assert.equal(ok.result?.volumeMl, 50);

console.log('pediatric-blood-transfusion-volume calculation.test.ts: ok');
