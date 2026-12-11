/**
 * Run: npx tsx src/tools/calculators/carboplatin/calculation.test.ts
 */
import nodeAssert from 'node:assert/strict';
import {
  cockcroftGaultGfrMlMin,
  calvertDoseMg,
  calculateCarboplatin,
  EXAMPLE_MALE,
  formatResultSummary,
  GFR_CAP_ML_MIN,
} from './calculation';
import { createDefaultInput } from './types';
import { validateCarboplatinInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function check(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

{
  const gfr = cockcroftGaultGfrMlMin(
    EXAMPLE_MALE.sex,
    EXAMPLE_MALE.age,
    EXAMPLE_MALE.weightKg,
    EXAMPLE_MALE.scrMgDl,
  );
  check(Math.abs(gfr - 100) < 0.5, `male GFR ${gfr}`);
  const dose = calvertDoseMg(EXAMPLE_MALE.targetAuc, gfr);
  check(Math.abs(dose - 625) < 0.5, `dose ${dose}`);
}

{
  const gfr = cockcroftGaultGfrMlMin('female', 60, 65, 1.2);
  const male = cockcroftGaultGfrMlMin('male', 60, 65, 1.2);
  check(gfr < male, 'female 0.85 factor');
}

{
  const r = calculateCarboplatin({
    ...createDefaultInput(),
    ageYearsText: '50',
    weightText: '80',
    scrMgDlText: '1',
    targetAucText: '5',
  });
  check(
    r.gfrMlMin != null &&
      Math.abs(r.carboplatinDoseMg! - 625) < 1 &&
      r.maximumDoseMg! >= r.carboplatinDoseMg!,
    'full calc',
  );
}

{
  const highGfr = cockcroftGaultGfrMlMin('male', 25, 90, 0.7);
  check(highGfr > GFR_CAP_ML_MIN, 'high gfr for cap test');
  const r = calculateCarboplatin({
    ...createDefaultInput(),
    ageYearsText: '25',
    weightText: '90',
    scrMgDlText: '0.7',
    targetAucText: '6',
  });
  check(r.gfrUsedForMax === GFR_CAP_ML_MIN, 'cap applied');
}

{
  const v = validateCarboplatinInput(createDefaultInput());
  check(v.result != null && v.result.gfrMlMin == null, 'blank');
  check(formatResultSummary('Carboplatin Calculator', createDefaultInput(), v.result!, '') === '', 'empty summary');
}

{
  const input = {
    ...createDefaultInput(),
    ageYearsText: '50',
    weightText: '80',
    scrMgDlText: '1',
    targetAucText: '5',
  };
  const r = calculateCarboplatin(input);
  const summary = formatResultSummary('Carboplatin Calculator', input, r, 'https://example.com/tools/carboplatin-calculator');
  check(summary.startsWith('Carboplatin Calculator | Omega Calculators'), 'summary header');
  check(summary.includes('GFR: 100'), 'summary gfr');
}

{
  const example = calculateCarboplatin({ ...WORKED_EXAMPLE.inputs });
  nodeAssert.ok(example.gfrMlMin != null);
  nodeAssert.ok(
    Math.abs(example.gfrMlMin - WORKED_EXAMPLE.outputs.gfrMlMin) < 1e-6,
  );
  nodeAssert.ok(example.carboplatinDoseMg != null);
  nodeAssert.ok(
    Math.abs(
      example.carboplatinDoseMg - WORKED_EXAMPLE.outputs.carboplatinDoseMg,
    ) < 1e-6,
  );
  nodeAssert.ok(example.maximumDoseMg != null);
  nodeAssert.equal(
    example.maximumDoseMg,
    WORKED_EXAMPLE.outputs.maximumDoseMg,
  );
  nodeAssert.equal(
    example.gfrUsedForMax,
    WORKED_EXAMPLE.outputs.gfrUsedForMax,
  );
  nodeAssert.equal(
    example.statusDetail,
    WORKED_EXAMPLE.outputs.statusDetail,
  );
}

console.log('carboplatin calculation.test.ts: ok');
