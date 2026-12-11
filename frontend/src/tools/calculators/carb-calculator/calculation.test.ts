/**
 * Run: npx tsx src/tools/calculators/carb-calculator/calculation.test.ts
 */
import nodeAssert from 'node:assert/strict';
import {
  carbGramsFromKcalAndShare,
  calculateCarbCalculator,
  ADULT_RDA_G,
} from './calculation';
import { createDefaultInput } from './types';
import { validateCarbCalculatorInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function check(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

check(
  Math.abs(carbGramsFromKcalAndShare(2000, 50) - 250) < 0.01,
  '2000 kcal 50% → 250 g',
);

{
  const r = calculateCarbCalculator({
    ...createDefaultInput(),
    totalKcalText: '2000',
  });
  const row50 = r.carbRows.find((x) => x.sharePercent === 50);
  check(row50 != null && Math.abs(row50.carbGramsPerDay - 250) < 0.01, 'row 50%');
  check(r.rdaGrams === ADULT_RDA_G, 'rda');
}

{
  const r = calculateCarbCalculator({
    ...createDefaultInput(),
    sex: 'female',
    ageYearsText: '30',
    heightText: '165',
    weightText: '60',
    activityId: 'light',
  });
  check(r.totalKcalPerDay != null && r.carbRows.length === 5, 'tdee path');
}

{
  const v = validateCarbCalculatorInput({
    ...createDefaultInput(),
    ageYearsText: '12',
  });
  check(v.errors.ageYearsText != null, 'invalid age');
}

{
  const example = calculateCarbCalculator({ ...WORKED_EXAMPLE.inputs });
  nodeAssert.equal(
    example.totalKcalPerDay,
    WORKED_EXAMPLE.outputs.totalKcalPerDay,
  );
  const row50 = example.carbRows.find((x) => x.sharePercent === 50);
  nodeAssert.ok(row50);
  nodeAssert.ok(
    Math.abs(
      row50.carbGramsPerDay - WORKED_EXAMPLE.outputs.carbGramsAt50Percent,
    ) < 1e-6,
  );
  nodeAssert.equal(example.rdaGrams, WORKED_EXAMPLE.outputs.rdaGrams);
  nodeAssert.equal(
    example.statusDetail,
    WORKED_EXAMPLE.outputs.statusDetail,
  );
}

console.log('carb-calculator calculation.test.ts: ok');
