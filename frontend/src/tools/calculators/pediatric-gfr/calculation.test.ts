import assert from 'node:assert/strict';
import {
  bedsideSchwartzEgfr,
  calculatePediatricGfr,
  ckidCombinedEgfr,
  ckidCystatinOnlyEgfr,
} from './calculation';
import { validatePediatricGfrInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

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

{
  const example = calculatePediatricGfr({
    sex: WORKED_EXAMPLE.inputs.sex,
    heightCm: WORKED_EXAMPLE.inputs.heightCm,
    scrMgDl: WORKED_EXAMPLE.inputs.scrMgDl,
    cystatinMgL: WORKED_EXAMPLE.inputs.cystatinMgL,
    bunMgDl: WORKED_EXAMPLE.inputs.bunMgDl,
  });
  assert.equal(example.bedside.available, WORKED_EXAMPLE.outputs.bedsideAvailable);
  assert.ok(
    Math.abs(example.bedside.value - WORKED_EXAMPLE.outputs.bedsideValue) < 1e-6,
  );
  assert.equal(
    example.cystatinOnly.available,
    WORKED_EXAMPLE.outputs.cystatinOnlyAvailable,
  );
  assert.equal(
    example.combined.available,
    WORKED_EXAMPLE.outputs.combinedAvailable,
  );
}

console.log('pediatric-gfr calculation.test.ts: ok');
