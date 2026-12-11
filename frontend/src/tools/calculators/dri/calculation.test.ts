/**
 * Run: npx tsx src/tools/calculators/dri/calculation.test.ts
 */
import assert from 'node:assert/strict';
import {
  buildNutrientRows,
  calculateDri,
  harrisBenedictBmrKcal,
  macroRangeFromKcal,
  totalDailyCaloriesKcal,
} from './calculation';
import { createDefaultInput } from './types';
import { validateDriInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function check(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

// Fixture: male 180 cm / 80 kg / 19–50 / sedentary → 2,280 kcal (Harris age 25 → BMR 1900×1.2)
{
  const kcal = totalDailyCaloriesKcal('male', 80, 180, 'y19_50', 'little_no');
  check(kcal === 2280, `sedentary male calories ${kcal}`);
}

// Activity 3–5×/week uses PAL 1.75 → 3,325
{
  const kcal = totalDailyCaloriesKcal('male', 80, 180, 'y19_50', 'ex_3_5');
  check(kcal === 3325, `active male calories ${kcal}`);
}

// BMI 80 kg @ 180 cm
{
  const r = calculateDri({
    ...createDefaultInput(),
    heightText: '180',
    weightText: '80',
  });
  check(r.bmi != null && Math.abs(r.bmi - 24.691) < 0.01, `bmi ${r.bmi}`);
  check(r.caloriesDisplay === '2,280', `cal display ${r.caloriesDisplay}`);
  check(r.carbs?.lowGrams === 257 && r.carbs.highGrams === 371, `carbs ${JSON.stringify(r.carbs)}`);
  check(r.protein?.lowGrams === 57 && r.protein.highGrams === 200, `protein ${JSON.stringify(r.protein)}`);
  check(r.fat?.lowGrams === 51 && r.fat.highGrams === 89, `fat ${JSON.stringify(r.fat)}`);
  check(r.fiberGrams === 32, `fiber ${r.fiberGrams}`);
  check(r.waterLiters === 2.3, `water ${r.waterLiters}`);
  const vitC = r.nutrientRows.find((n) => n.id === 'vit_c');
  check(vitC?.display === '90', `vit C ${vitC?.display}`);
  const iron = r.nutrientRows.find((n) => n.id === 'iron');
  check(iron?.display === '8', `iron ${iron?.display}`);
  const mg = r.nutrientRows.find((n) => n.id === 'magnesium');
  check(mg?.display === '410', `magnesium ${mg?.display}`);
}

// Smoker adds +35 mg vitamin C only
{
  const rows = buildNutrientRows('male', 'y19_50', true);
  const vitC = rows.find((n) => n.id === 'vit_c');
  check(vitC?.display === '125', `smoker vit C ${vitC?.display}`);
  const iron = rows.find((n) => n.id === 'iron');
  check(iron?.display === '8', 'iron unchanged by smoker');
}

// Female 19–50 iron RDA 18 mg; vit C 75 nonsmoker
{
  const rows = buildNutrientRows('female', 'y19_50', false);
  check(rows.find((n) => n.id === 'iron')?.display === '18', 'female iron');
  check(rows.find((n) => n.id === 'vit_c')?.display === '75', 'female vit C');
}

// Unit equivalence: 180 cm / 80 kg == 70.866 in / 176.37 lb (approx)
{
  const metric = calculateDri({
    ...createDefaultInput(),
    heightText: '180',
    weightText: '80',
  });
  const imperial = calculateDri({
    ...createDefaultInput(),
    heightText: '70.8661417',
    heightUnit: 'in',
    weightText: '176.3698097',
    weightUnit: 'lb',
  });
  check(
    metric.caloriesKcal != null &&
      imperial.caloriesKcal != null &&
      Math.abs(metric.caloriesKcal - imperial.caloriesKcal) < 1,
    `unit parity ${metric.caloriesKcal} vs ${imperial.caloriesKcal}`,
  );
}

// Age band boundary: 51–70 uses older representative age → lower BMR than 19–50
{
  const young = harrisBenedictBmrKcal('male', 80, 180, 25);
  const older = harrisBenedictBmrKcal('male', 80, 180, 60);
  check(older < young, 'older BMR lower');
}

// AMDR helper
{
  const p = macroRangeFromKcal(2280, 10, 35, 4);
  check(p.lowGrams === 57 && p.highGrams === 200, 'amdr protein adult 10–35%');
}

// Empty / invalid
{
  const blank = validateDriInput(createDefaultInput());
  check(blank.result?.caloriesKcal == null, 'blank calories');
  const bad = validateDriInput({
    ...createDefaultInput(),
    heightText: '-1',
    weightText: '80',
  });
  check(bad.errors.heightText, 'negative height error');
  check(bad.result == null, 'no result on error');
}

{
  const kcal = totalDailyCaloriesKcal(
    WORKED_EXAMPLE.inputs.sex,
    WORKED_EXAMPLE.inputs.weightKg,
    WORKED_EXAMPLE.inputs.heightCm,
    WORKED_EXAMPLE.inputs.ageBand,
    WORKED_EXAMPLE.inputs.activityId
  );
  assert.equal(kcal, WORKED_EXAMPLE.outputs.caloriesKcal);
  const r = calculateDri({
    ...createDefaultInput(),
    sex: WORKED_EXAMPLE.inputs.sex,
    ageBand: WORKED_EXAMPLE.inputs.ageBand,
    activityId: WORKED_EXAMPLE.inputs.activityId,
    heightText: String(WORKED_EXAMPLE.inputs.heightCm),
    weightText: String(WORKED_EXAMPLE.inputs.weightKg),
  });
  assert.equal(r.caloriesKcal, WORKED_EXAMPLE.outputs.caloriesKcal);
  assert.equal(r.caloriesDisplay, WORKED_EXAMPLE.outputs.caloriesDisplay);
  assert.ok(Math.abs(r.bmi! - WORKED_EXAMPLE.outputs.bmi) < 1e-6);
  assert.equal(r.carbs?.lowGrams, WORKED_EXAMPLE.outputs.carbsLowGrams);
  assert.equal(r.carbs?.highGrams, WORKED_EXAMPLE.outputs.carbsHighGrams);
  assert.equal(r.protein?.lowGrams, WORKED_EXAMPLE.outputs.proteinLowGrams);
  assert.equal(r.protein?.highGrams, WORKED_EXAMPLE.outputs.proteinHighGrams);
  assert.equal(r.fat?.lowGrams, WORKED_EXAMPLE.outputs.fatLowGrams);
  assert.equal(r.fat?.highGrams, WORKED_EXAMPLE.outputs.fatHighGrams);
  assert.equal(r.fiberGrams, WORKED_EXAMPLE.outputs.fiberGrams);
  assert.ok(
    Math.abs(r.waterLiters! - WORKED_EXAMPLE.outputs.waterLiters) < 1e-6
  );
}

console.log('dri calculation.test.ts: ok');
