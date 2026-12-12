import assert from 'node:assert/strict';
import {
  calculatePediatricBloodTransfusionVolume,
  lbToKg,
} from './calculation';
import { validatePediatricBloodTransfusionVolumeInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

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

{
  const example = calculatePediatricBloodTransfusionVolume({
    weightKg: WORKED_EXAMPLE.inputs.weightKg,
    hbIncrementGdL: WORKED_EXAMPLE.inputs.hbIncrementGdL,
    hematocritPercent: WORKED_EXAMPLE.inputs.hematocritPercent,
  });
  assert.equal(example.volumeMl, WORKED_EXAMPLE.outputs.volumeMl);
  assert.equal(
    example.hematocritFraction,
    WORKED_EXAMPLE.outputs.hematocritFraction,
  );
}

console.log('pediatric-blood-transfusion-volume calculation.test.ts: ok');
