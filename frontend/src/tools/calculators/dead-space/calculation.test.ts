import assert from 'node:assert/strict';
import { calculateDeadSpace } from './calculation';
import { createDefaultInput, createExampleInput } from './types';
import { validateDeadSpaceInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

const ex = calculateDeadSpace(createExampleInput());
assert.ok(Math.abs(ex.deadSpaceMl - 150) < 1e-9, `VD ${ex.deadSpaceMl}`);
assert.ok(Math.abs(ex.vdVtRatio - 0.3) < 1e-9, 'VD/VT');
assert.equal(validateDeadSpaceInput(createDefaultInput()).result, null, 'blank');
assert.equal(
  validateDeadSpaceInput({ ...createExampleInput(), alveolarCo2: 0 }).result,
  null,
  'zero PACO2',
);
assert.equal(
  validateDeadSpaceInput({ ...createExampleInput(), exhaledCo2: null }).result,
  null,
  'missing PECO2',
);

{
  const example = calculateDeadSpace({ ...WORKED_EXAMPLE.inputs });
  assert.ok(Math.abs(example.deadSpaceMl - WORKED_EXAMPLE.outputs.deadSpaceMl) < 1e-6);
  assert.ok(Math.abs(example.vdVtRatio - WORKED_EXAMPLE.outputs.vdVtRatio) < 1e-6);
  assert.equal(example.formattedDeadSpace, WORKED_EXAMPLE.outputs.formattedDeadSpace);
}

console.log('dead-space calculation.test.ts: ok');
