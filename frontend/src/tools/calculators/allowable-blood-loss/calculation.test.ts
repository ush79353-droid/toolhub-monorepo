/**
 * Allowable Blood Loss — assert-based engine check.
 * Run: npx tsx src/tools/calculators/allowable-blood-loss/calculation.test.ts
 */
import assert from 'node:assert/strict';
import {
  allowableBloodLossMl,
  calculateAllowableBloodLoss,
  estimatedBloodVolumeMl,
} from './calculation';
import { createDefaultInput } from './types';
import { validateAllowableBloodLossInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function check(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

{
  const mabl = allowableBloodLossMl(4550, 12, 12);
  check(mabl === 0, `equal Hb MABL ${mabl}`);
}

{
  let threw = false;
  try {
    allowableBloodLossMl(4550, 10, 12);
  } catch {
    threw = true;
  }
  check(threw, 'lowest > initial throws');
}

{
  const ebv = estimatedBloodVolumeMl(70, 'adult_female');
  check(ebv === 4550, `EBV ${ebv}`);
  const mabl = allowableBloodLossMl(ebv, 14, 10);
  check(Math.round(mabl) === 1517, `MABL ${mabl}`);
}

{
  const v = validateAllowableBloodLossInput(createDefaultInput());
  check(v.result != null && v.result.allowableBloodLossMl == null, 'blank');
}

{
  const v = validateAllowableBloodLossInput({
    ...createDefaultInput(),
    weightKgText: '70',
    initialHemoglobinGPerDlText: '10',
    lowestAcceptableHemoglobinGPerDlText: '11',
  });
  check(
    v.errors.lowestAcceptableHemoglobinGPerDlText != null,
    'ordering error',
  );
}

{
  const r = calculateAllowableBloodLoss({
    ageSexCategory: 'adult_female',
    weightKgText: '70',
    initialHemoglobinGPerDlText: '14',
    lowestAcceptableHemoglobinGPerDlText: '10',
  });
  check(r.allowableBloodLossMl != null && Math.round(r.allowableBloodLossMl) === 1517, 'calc path');
}

{
  const example = calculateAllowableBloodLoss(WORKED_EXAMPLE.inputs);
  assert.equal(
    example.estimatedBloodVolumeMl,
    WORKED_EXAMPLE.outputs.estimatedBloodVolumeMl,
  );
  assert.ok(
    Math.abs(
      (example.allowableBloodLossMl ?? NaN) -
        WORKED_EXAMPLE.outputs.allowableBloodLossMl,
    ) < 1e-6,
  );
}

console.log('allowable-blood-loss calculation.test.ts: ok');
