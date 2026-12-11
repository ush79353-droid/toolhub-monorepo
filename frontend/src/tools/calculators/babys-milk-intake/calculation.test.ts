import assert from 'node:assert/strict';
import { RATE_BY_BAND, calculateBabysMilkIntake } from './calculation';
import { createDefaultInput } from './types';
import { validateBabysMilkIntakeInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// 600 mL / 8 feeds → 75 mL
{
  const r = calculateBabysMilkIntake(
    { ...createDefaultInput(), ageBand: 'months1to3' },
    4,
    8,
  );
  assert.equal(r.dailyMl, 600);
  assert.equal(r.perFeedMl, 75);
}

// Empty weight → no result
{
  const v = validateBabysMilkIntakeInput(createDefaultInput());
  assert.equal(v.result, null);
}

// Age group change changes rate
{
  assert.equal(RATE_BY_BAND.newborn, 60);
  assert.equal(RATE_BY_BAND.under1month, 180);
  assert.equal(RATE_BY_BAND.months1to3, 150);
  assert.equal(RATE_BY_BAND.months3to6, 120);
  assert.equal(RATE_BY_BAND.months6to9, 100);
  assert.equal(RATE_BY_BAND.months9to12, 90);
}

// Weight without feedings → daily only
{
  const v = validateBabysMilkIntakeInput({
    ...createDefaultInput(),
    ageBand: 'months1to3',
    weightRaw: '4',
  });
  assert.ok(v.result);
  assert.equal(v.result!.dailyMl, 600);
  assert.equal(v.result!.perFeedMl, null);
}

{
  const example = calculateBabysMilkIntake(
    { ...createDefaultInput(), ageBand: WORKED_EXAMPLE.inputs.ageBand },
    WORKED_EXAMPLE.inputs.weightKg,
    WORKED_EXAMPLE.inputs.feedings,
  );
  assert.equal(example.dailyMl, WORKED_EXAMPLE.outputs.dailyMl);
  assert.equal(example.perFeedMl, WORKED_EXAMPLE.outputs.perFeedMl);
  assert.equal(example.rateMlPerKg, WORKED_EXAMPLE.outputs.rateMlPerKg);
}

console.log('babys-milk-intake calculation.test.ts: ok');
