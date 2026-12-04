import assert from 'node:assert/strict';
import { calculateDasi, calculateDasiFromInput, DASI_WEIGHTS } from './calculation';
import { validateDasiInput } from './validation';
import { createDefaultInput, type DasiInput } from './types';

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

console.log('dasi calculation.test.ts: ok');
