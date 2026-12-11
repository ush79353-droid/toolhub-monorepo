/**
 * Run: npx tsx src/tools/calculators/mean-sac-diameter/calculation.test.ts
 */
import assertStrict from 'node:assert/strict';
import {
  MAX_MSD_FOR_AGE_MM,
  approximateGaDaysFromMsdMm,
  calculateMeanSacDiameter,
  dimToMm,
  meanSacDiameterMm,
  mmToDimUnit,
} from './calculation';
import { validateMeanSacDiameterInput } from './validation';
import { createExampleInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

function nearly(a: number, b: number, eps = 1e-9): boolean {
  return Math.abs(a - b) <= eps;
}

assert(nearly(meanSacDiameterMm(12, 15, 18)!, 15), '12/15/18 → 15');
assert(approximateGaDaysFromMsdMm(15) === 45, '15 mm → 45 days');
assert(approximateGaDaysFromMsdMm(MAX_MSD_FOR_AGE_MM + 0.01) === null, 'age gated high');
assert(approximateGaDaysFromMsdMm(1) === null, 'age gated low');
assert(nearly(dimToMm(1, 'cm')!, 10), '1 cm → 10 mm');
assert(nearly(mmToDimUnit(25.4, 'in'), 1), '25.4 mm → 1 in');

const ok = validateMeanSacDiameterInput(createExampleInput());
assert(ok.isValid && ok.result, 'example valid');
assert(nearly(ok.result!.msdMm, 15), 'example MSD');
assert(ok.result!.gestationalAgeDays === 45, 'example GA');

const partial = validateMeanSacDiameterInput({
  ...createExampleInput(),
  heightValue: '',
});
assert(!partial.isValid && partial.result === null, 'partial blank');

const mixed = validateMeanSacDiameterInput({
  ...createExampleInput(),
  lengthValue: '1.2',
  lengthUnit: 'cm',
  widthValue: '15',
  heightValue: '18',
});
assert(mixed.isValid && nearly(mixed.result!.msdMm, 15), 'mixed units');

{
  const example = calculateMeanSacDiameter(
    {
      msdDisplayUnit: WORKED_EXAMPLE.inputs.msdDisplayUnit,
      gaDisplayUnit: WORKED_EXAMPLE.inputs.gaDisplayUnit,
    },
    WORKED_EXAMPLE.inputs.lengthMm,
    WORKED_EXAMPLE.inputs.widthMm,
    WORKED_EXAMPLE.inputs.heightMm,
  );
  assertStrict.ok(example);
  assertStrict.ok(Math.abs(example.msdMm - WORKED_EXAMPLE.outputs.msdMm) < 1e-6);
  assertStrict.equal(example.gestationalAgeDays, WORKED_EXAMPLE.outputs.gestationalAgeDays);
  assertStrict.equal(example.formattedMsd, WORKED_EXAMPLE.outputs.formattedMsd);
  assertStrict.equal(
    example.formattedGestationalAge,
    WORKED_EXAMPLE.outputs.formattedGestationalAge,
  );
  assertStrict.equal(example.explanation, WORKED_EXAMPLE.outputs.explanation);
}

console.log('mean-sac-diameter calculation.test.ts: ok');
