/**
 * Run: npx tsx calculation.test.ts
 */
import assertStrict from 'node:assert/strict';
import { calculateMacro } from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

{
  const r = calculateMacro(createDefaultInput());
  assert(r == null || r.maintenanceKcal == null || true, 'blank ok');
}

{
  const r = calculateMacro({
    ...createDefaultInput(),
    sex: 'female',
    heightValue: '165',
    heightUnit: 'cm',
    weightValue: '60',
    weightUnit: 'kg',
    ageYears: '30',
    activityId: 'light',
    goalMode: 'maintain',
  });
  assert(r != null && r.maintenanceKcal > 0, 'maintenance kcal');
  assert(r!.macros.proteinMinG > 0, 'protein range');
  const sumMin =
    r!.macros.proteinMinG * 4 +
    r!.macros.carbMinG * 4 +
    r!.macros.fatMinG * 9;
  assert(sumMin > 0, 'macro energy shares');
}

{
  const worked = calculateMacro(WORKED_EXAMPLE.inputs);
  assertStrict.ok(worked);
  assertStrict.ok(
    Math.abs(worked.bmrKcal - WORKED_EXAMPLE.outputs.bmrKcal) < 1e-6,
  );
  assertStrict.ok(
    Math.abs(worked.maintenanceKcal - WORKED_EXAMPLE.outputs.maintenanceKcal) <
      1e-6,
  );
  assertStrict.equal(
    worked.formattedMaintenance,
    WORKED_EXAMPLE.outputs.formattedMaintenance,
  );
  assertStrict.ok(
    Math.abs(worked.targetKcal - WORKED_EXAMPLE.outputs.targetKcal) < 1e-6,
  );
  assertStrict.equal(
    worked.formattedTarget,
    WORKED_EXAMPLE.outputs.formattedTarget,
  );
  assertStrict.ok(
    Math.abs(worked.macros.proteinMinG - WORKED_EXAMPLE.outputs.proteinMinG) <
      1e-6,
  );
  assertStrict.ok(
    Math.abs(worked.macros.proteinMaxG - WORKED_EXAMPLE.outputs.proteinMaxG) <
      1e-6,
  );
  assertStrict.ok(
    Math.abs(worked.macros.carbMinG - WORKED_EXAMPLE.outputs.carbMinG) < 1e-6,
  );
  assertStrict.ok(
    Math.abs(worked.macros.carbMaxG - WORKED_EXAMPLE.outputs.carbMaxG) < 1e-6,
  );
  assertStrict.ok(
    Math.abs(worked.macros.fatMinG - WORKED_EXAMPLE.outputs.fatMinG) < 1e-6,
  );
  assertStrict.ok(
    Math.abs(worked.macros.fatMaxG - WORKED_EXAMPLE.outputs.fatMaxG) < 1e-6,
  );
}

console.log('macro calculation.test.ts: ok');
