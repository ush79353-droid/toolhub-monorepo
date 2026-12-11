/**
 * Overweight Calculator — assert-based engine check.
 * Run: npx tsx src/tools/calculators/overweight/calculation.test.ts
 */
import assert from 'node:assert/strict';
import {
  adultPonderalIndex,
  calculateBmi,
  calculateOverweight,
  classifyWhoBmi,
} from './calculation';
import { createDefaultInput } from './types';
import { validateOverweightInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assertOk(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

{
  const bmi = calculateBmi(80, 1.75);
  assertOk(Math.abs(bmi - 80 / (1.75 * 1.75)) < 1e-9, `bmi ${bmi}`);
  assertOk(classifyWhoBmi(bmi).id === 'overweight', 'WHO overweight');
}

{
  const pi = adultPonderalIndex(80, 2);
  assertOk(pi === 10, `ponderal ${pi}`);
}

{
  const r = calculateOverweight({
    ...createDefaultInput(),
    weightText: '80',
    heightText: '1.75',
  });
  assertOk(r.bmi != null && Math.abs(r.bmi - 26.122448979591837) < 1e-6, 'adult bmi');
  assertOk(r.category?.id === 'overweight', 'adult cat');
  assertOk(r.percentile === null, 'no pct adult');
}

{
  const r = calculateOverweight({
    ...createDefaultInput(),
    childMode: true,
    weightText: '50',
    heightText: '1.5',
    weightUnit: 'kg',
    heightUnit: 'm',
    sex: 'male',
    ageText: '15',
  });
  assertOk(r.bmi != null, 'child bmi');
  assertOk(r.category != null, 'child category with demographics');
  assertOk(r.percentile != null, 'child percentile');
}

{
  const r = calculateOverweight({
    ...createDefaultInput(),
    childMode: true,
    weightText: '50',
    heightText: '1.5',
    sex: '',
    ageText: '',
  });
  assertOk(r.bmi != null && r.category === null, 'child missing demos');
}

{
  const v = validateOverweightInput(createDefaultInput());
  assertOk(v.result != null && v.result.bmi == null, 'blank');
}

{
  const example = calculateOverweight({ ...WORKED_EXAMPLE.inputs });
  assert.ok(example.bmi != null);
  assert.ok(Math.abs(example.bmi - WORKED_EXAMPLE.outputs.bmi) < 1e-6);
  assert.ok(example.ponderalIndex != null);
  assert.ok(
    Math.abs(example.ponderalIndex - WORKED_EXAMPLE.outputs.ponderalIndex) < 1e-6,
  );
  assert.equal(example.formattedBmi, WORKED_EXAMPLE.outputs.formattedBmi);
  assert.equal(example.formattedPonderal, WORKED_EXAMPLE.outputs.formattedPonderal);
  assert.equal(example.category?.id, WORKED_EXAMPLE.outputs.categoryId);
  assert.equal(example.category?.label, WORKED_EXAMPLE.outputs.categoryLabel);
  assert.equal(example.heightMeters, WORKED_EXAMPLE.outputs.heightMeters);
  assert.equal(example.weightKg, WORKED_EXAMPLE.outputs.weightKg);
}

console.log('overweight calculation.test.ts: ok');
