import assert from 'node:assert/strict';
import {
  calculateExclusivePumping,
  DAYS_PER_MONTH,
  ML_PER_US_FL_OZ,
} from './calculation';
import { validateExclusivePumpingInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

// Unknown intake: 4 kg, 1–3 mo band (150 mL/kg) → 600 mL; 8 feeds → 75 mL
{
  const r = calculateExclusivePumping(
    { ...createDefaultInput(), ageBand: 'months1to3' },
    {
      weightKg: 4,
      feedings: 8,
      pumpedFlOz: null,
      consumedFlOz: null,
      ageNowMos: null,
      ageTargetMos: null,
      stashFlOz: 0,
    },
  );
  assert.equal(r.estimatedDailyMl, 600);
  assert.equal(r.estimatedPerFeedMl, 75);
}

// 100 days × 25 oz, stash 0, pump 25 → 100 days; volume 2500
{
  const D = 100;
  const mos = D / DAYS_PER_MONTH;
  const r = calculateExclusivePumping(
    { ...createDefaultInput(), buffer: 'none' },
    {
      weightKg: null,
      feedings: null,
      pumpedFlOz: 25,
      consumedFlOz: 25,
      ageNowMos: 0,
      ageTargetMos: mos,
      stashFlOz: 0,
    },
  );
  assert.ok(r.horizonDays != null && Math.abs(r.horizonDays - 100) < 0.02);
  assert.ok(r.volumeNeededFlOz != null && Math.abs(r.volumeNeededFlOz - 2500) < 1);
  assert.ok(r.pumpingDays != null && Math.abs(r.pumpingDays - 100) < 0.05);
  assert.equal(r.dailySurplusFlOz, 0);
}

// Buffer +1 oz/day
{
  const r = calculateExclusivePumping(
    { ...createDefaultInput(), buffer: '1oz' },
    {
      weightKg: null,
      feedings: null,
      pumpedFlOz: 30,
      consumedFlOz: 25,
      ageNowMos: 0,
      ageTargetMos: DAYS_PER_MONTH / DAYS_PER_MONTH, // 1 month
      stashFlOz: 0,
    },
  );
  assert.equal(r.dailySurplusFlOz, 5);
  assert.ok(r.volumeNeededFlOz != null);
  assert.ok(Math.abs(r.volumeNeededFlOz - 26 * DAYS_PER_MONTH) < 0.5);
}

// Stash already sufficient → 0 days
{
  const r = calculateExclusivePumping(
    { ...createDefaultInput(), buffer: 'none' },
    {
      weightKg: null,
      feedings: null,
      pumpedFlOz: 20,
      consumedFlOz: 10,
      ageNowMos: 11,
      ageTargetMos: 12,
      stashFlOz: 1_000_000,
    },
  );
  assert.equal(r.stashSufficient, true);
  assert.equal(r.pumpingDays, 0);
}

// Zero pumping, still need milk → null days + flag
{
  const r = calculateExclusivePumping(
    { ...createDefaultInput(), buffer: 'none' },
    {
      weightKg: null,
      feedings: null,
      pumpedFlOz: 0,
      consumedFlOz: 20,
      ageNowMos: 0,
      ageTargetMos: 1,
      stashFlOz: 0,
    },
  );
  assert.equal(r.zeroPumping, true);
  assert.equal(r.pumpingDays, null);
  assert.ok(r.deficitNote);
}

// fl oz ↔ mL round-trip constant
assert.ok(Math.abs(ML_PER_US_FL_OZ - 29.5735295625) < 1e-9);

// Defaults validate without errors (blank known panel)
{
  const v = validateExclusivePumpingInput(createDefaultInput());
  assert.deepEqual(v.errors, {});
  assert.ok(v.result);
  assert.equal(v.result.pumpingDays, null);
}

{
  const example = calculateExclusivePumping(
    { ...createDefaultInput(), ageBand: WORKED_EXAMPLE.inputs.ageBand },
    {
      weightKg: WORKED_EXAMPLE.inputs.weightKg,
      feedings: WORKED_EXAMPLE.inputs.feedings,
      pumpedFlOz: null,
      consumedFlOz: null,
      ageNowMos: null,
      ageTargetMos: null,
      stashFlOz: 0,
    },
  );
  assert.equal(example.estimatedDailyMl, WORKED_EXAMPLE.outputs.estimatedDailyMl);
  assert.equal(example.estimatedPerFeedMl, WORKED_EXAMPLE.outputs.estimatedPerFeedMl);
  assert.ok(
    Math.abs(example.estimatedDailyFlOz! - WORKED_EXAMPLE.outputs.estimatedDailyFlOz) < 1e-6,
  );
  assert.ok(
    Math.abs(example.estimatedPerFeedFlOz! - WORKED_EXAMPLE.outputs.estimatedPerFeedFlOz) < 1e-6,
  );
}

console.log('exclusive-pumping calculation.test.ts: ok');
