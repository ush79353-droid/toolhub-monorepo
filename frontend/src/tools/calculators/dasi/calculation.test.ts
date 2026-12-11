import assert from 'node:assert/strict';
import { calculateDasi, calculateDasiFromInput, DASI_WEIGHTS } from './calculation';
import { validateDasiInput } from './validation';
import { createDefaultInput, type DasiInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

const allNo = calculateDasi(Array(12).fill(0));
assert.equal(allNo.dasi, 0);
assert.ok(Math.abs(allNo.vo2Peak - 9.6) < 1e-9);
assert.ok(Math.abs(allNo.mets - 9.6 / 3.5) < 1e-9);

const weights = Object.values(DASI_WEIGHTS);
const allYes = calculateDasi(weights);
assert.ok(Math.abs(allYes.dasi - 58.2) < 1e-9);
assert.ok(Math.abs(allYes.vo2Peak - (0.43 * 58.2 + 9.6)) < 1e-9);

const inputAllYes = createDefaultInput();
for (const k of Object.keys(inputAllYes) as (keyof DasiInput)[]) {
  inputAllYes[k] = 'yes';
}
assert.ok(Math.abs((calculateDasiFromInput(inputAllYes)?.dasi ?? 0) - 58.2) < 1e-9);

const partial = validateDasiInput({
  ...createDefaultInput(),
  selfCare: 'yes',
});
assert.equal(partial.result, null);
assert.equal(partial.answeredCount, 1);

const worked = calculateDasi([...WORKED_EXAMPLE.inputs.weightsYes]);
assert.equal(worked.dasi, WORKED_EXAMPLE.outputs.dasi);
assert.ok(Math.abs(worked.vo2Peak - WORKED_EXAMPLE.outputs.vo2Peak) < 1e-6);
assert.ok(Math.abs(worked.mets - WORKED_EXAMPLE.outputs.mets) < 1e-6);
assert.equal(worked.formattedDasi, WORKED_EXAMPLE.outputs.formattedDasi);
assert.equal(worked.formattedVo2, WORKED_EXAMPLE.outputs.formattedVo2);
assert.equal(worked.formattedMets, WORKED_EXAMPLE.outputs.formattedMets);

console.log('dasi calculation.test.ts: ok');
