/**
 * Run: npx tsx src/tools/calculators/carbohydrate-calculator/calculation.test.ts
 */
import nodeAssert from 'node:assert/strict';
import {
  calculateCarbohydrateCalculator,
  formatResultSummary,
  resolveHeightWeightCmKg,
} from './calculation';
import { createDefaultInput } from './types';
import { validateCarbohydrateCalculatorInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function check(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

{
  const input = { ...createDefaultInput(), isSubmitted: true };
  const hw = resolveHeightWeightCmKg(input);
  check(hw != null && hw.heightCm === 180 && hw.weightKg === 60, 'metric hw');
  const r = calculateCarbohydrateCalculator(input);
  check(r.maintenanceKcalPerDay != null && r.carbRows.length === 5, 'submitted');
}

{
  const v = validateCarbohydrateCalculatorInput(createDefaultInput());
  check(v.result != null && v.result.maintenanceKcalPerDay == null, 'not submitted');
}

{
  const v = validateCarbohydrateCalculatorInput({
    ...createDefaultInput(),
    isSubmitted: true,
    ageYearsText: '17',
  });
  check(v.errors.ageYearsText != null, 'age boundary');
}

{
  const input = { ...createDefaultInput(), isSubmitted: true };
  const r = calculateCarbohydrateCalculator(input);
  const summary = formatResultSummary('Carbohydrate Calculator', input, r, 'https://example.com/tools/x');
  check(summary.includes('Maintenance:'), 'summary maintenance');
  check(summary.split('\n')[0].includes('Omega Calculators'), 'summary header');
  check(formatResultSummary('T', createDefaultInput(), r, '') === '', 'not submitted');
}

{
  const example = calculateCarbohydrateCalculator({ ...WORKED_EXAMPLE.inputs });
  nodeAssert.ok(example.maintenanceKcalPerDay != null);
  nodeAssert.ok(
    Math.abs(
      example.maintenanceKcalPerDay -
        WORKED_EXAMPLE.outputs.maintenanceKcalPerDay,
    ) < 1e-6,
  );
  const row50 = example.carbRows.find((x) => x.sharePercent === 50);
  nodeAssert.ok(row50);
  nodeAssert.ok(
    Math.abs(
      row50.carbGramsPerDay - WORKED_EXAMPLE.outputs.carbGramsAt50Percent,
    ) < 1e-6,
  );
  nodeAssert.equal(
    example.equationLabel,
    WORKED_EXAMPLE.outputs.equationLabel,
  );
  nodeAssert.equal(
    example.statusDetail,
    WORKED_EXAMPLE.outputs.statusDetail,
  );
}

console.log('carbohydrate-calculator calculation.test.ts: ok');
