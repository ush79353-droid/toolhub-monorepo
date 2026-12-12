/**
 * Run: cd frontend && npx tsx src/tools/calculators/rbc-indices/calculation.test.ts
 */
import assert from 'node:assert/strict';
import {
  calculateRbcIndices,
  meanCorpuscularHemoglobin,
  meanCorpuscularHemoglobinConcentration,
  meanCorpuscularVolume,
} from './calculation';
import { createDefaultInput } from './types';
import { validateRbcIndicesInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assertOk(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

{
  // Prompt fixture: Hb 15 / Hct 45 / RBC 5 → 30 / 33.33 / 90
  assertOk(meanCorpuscularHemoglobin(15, 5) === 30, 'mch');
  assertOk(
    Math.abs(meanCorpuscularHemoglobinConcentration(15, 45) - 33.3333333333) <
      1e-9,
    'mchc raw',
  );
  assertOk(meanCorpuscularVolume(45, 5) === 90, 'mcv');

  const r = calculateRbcIndices({
    sex: 'female',
    hemoglobinText: '15',
    hematocritText: '45',
    rbcText: '5',
  });
  assertOk(r.mchPg === 30, `mch ${r.mchPg}`);
  assertOk(r.mchcGDl === 33.33, `mchc ${r.mchcGDl}`);
  assertOk(r.mcvFl === 90, `mcv ${r.mcvFl}`);
  assertOk(r.formattedMch === '30', r.formattedMch);
  assertOk(r.formattedMchc === '33.33', r.formattedMchc);
  assertOk(r.formattedMcv === '90', r.formattedMcv);
}

{
  const v = validateRbcIndicesInput(createDefaultInput());
  assertOk(v.result != null && v.result.mchPg == null, 'blank');
  assertOk(createDefaultInput().sex === 'female', 'female default');
}

{
  const v = validateRbcIndicesInput({
    sex: 'male',
    hemoglobinText: '0',
    hematocritText: '45',
    rbcText: '5',
  });
  assertOk(v.errors.hemoglobinText != null, 'zero hb');
}

{
  const v = validateRbcIndicesInput({
    sex: 'female',
    hemoglobinText: '15',
    hematocritText: '45',
    rbcText: '0',
  });
  assertOk(v.errors.rbcText != null, 'zero rbc');
}

{
  const example = calculateRbcIndices(WORKED_EXAMPLE.inputs);
  assert.equal(example.mchPg, WORKED_EXAMPLE.outputs.mchPg);
  assert.ok(Math.abs((example.mchcGDl ?? NaN) - WORKED_EXAMPLE.outputs.mchcGDl) < 1e-6);
  assert.equal(example.mcvFl, WORKED_EXAMPLE.outputs.mcvFl);
  assert.equal(example.formattedMch, WORKED_EXAMPLE.outputs.formattedMch);
  assert.equal(example.formattedMchc, WORKED_EXAMPLE.outputs.formattedMchc);
  assert.equal(example.formattedMcv, WORKED_EXAMPLE.outputs.formattedMcv);
}

console.log('rbc-indices calculation.test.ts: ok');
