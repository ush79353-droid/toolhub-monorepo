/**
 * Identity + privacy share self-check.
 * Run: npx tsx src/tools/calculators/excessive-weight-gain-in-pregnancy/calculation.test.ts
 */
import { calculatePregnancyWeightGain as canonical } from '../pregnancy-weight-gain/calculation';
import {
  calculatePregnancyWeightGain,
  shareExcessiveWeightGainText,
} from './calculation';
import { createDefaultInput, createExampleInput } from './types';
import { validateExcessiveWeightGainInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

const defaults = createDefaultInput();
assert(defaults.twins === false, 'twins default No');
assert(defaults.week === '40', 'week 40');
assert(defaults.height === '' && defaults.weight === '', 'blank anthropometry');

const input = createExampleInput();
const a = calculatePregnancyWeightGain(input);
const b = canonical(input);
assert(a != null && b != null, 'both engines return');
assert(a!.bmi === b!.bmi, 'BMI identity');
assert(Math.abs(a!.bmi - 22.04) < 0.01, '165cm/60kg BMI ≈ 22.04');
assert(a!.minGainKg === 11.5 && a!.maxGainKg === 16, 'singleton term gain');
assert(a!.minWeightKg === 71.5 && a!.maxWeightKg === 76, 'singleton term weight');
assert(a!.minGainKg === b!.minGainKg && a!.maxGainKg === b!.maxGainKg, 'gain identity');
assert(a!.minWeightKg === b!.minWeightKg && a!.maxWeightKg === b!.maxWeightKg, 'weight identity');

const twin = calculatePregnancyWeightGain({ ...input, twins: true });
assert(twin != null && twin.minGainKg === 17 && twin.maxGainKg === 25, 'twin normal band');

const v = validateExcessiveWeightGainInput(input);
assert(v.isValid && v.result != null, 'validation ok');

const share = shareExcessiveWeightGainText(
  'https://example.com/tools/excessive-weight-gain-in-pregnancy',
);
assert(!share.includes('165'), 'share omits height');
assert(!share.includes('60'), 'share omits weight');
assert(share.includes('excessive-weight-gain-in-pregnancy'), 'share has slug');

{
  const example = calculatePregnancyWeightGain({
    ...createDefaultInput(),
    height: WORKED_EXAMPLE.inputs.height,
    heightUnit: WORKED_EXAMPLE.inputs.heightUnit,
    weight: WORKED_EXAMPLE.inputs.weight,
    weightUnit: WORKED_EXAMPLE.inputs.weightUnit,
    week: WORKED_EXAMPLE.inputs.week,
    twins: WORKED_EXAMPLE.inputs.twins,
  });
  assert(example != null, 'worked example returns');
  assert(
    Math.abs(example!.bmi - WORKED_EXAMPLE.outputs.bmi) < 1e-6,
    'worked example bmi',
  );
  assert(example!.formattedBmi === WORKED_EXAMPLE.outputs.formattedBmi, 'formattedBmi');
  assert(example!.bmiCategory === WORKED_EXAMPLE.outputs.bmiCategory, 'bmiCategory');
  assert(example!.week === WORKED_EXAMPLE.outputs.week, 'week');
  assert(example!.twins === WORKED_EXAMPLE.outputs.twins, 'twins');
  assert(example!.minGainKg === WORKED_EXAMPLE.outputs.minGainKg, 'minGainKg');
  assert(example!.maxGainKg === WORKED_EXAMPLE.outputs.maxGainKg, 'maxGainKg');
  assert(example!.minWeightKg === WORKED_EXAMPLE.outputs.minWeightKg, 'minWeightKg');
  assert(example!.maxWeightKg === WORKED_EXAMPLE.outputs.maxWeightKg, 'maxWeightKg');
  assert(
    example!.formattedMinGain === WORKED_EXAMPLE.outputs.formattedMinGain,
    'formattedMinGain',
  );
  assert(
    example!.formattedMaxGain === WORKED_EXAMPLE.outputs.formattedMaxGain,
    'formattedMaxGain',
  );
  assert(
    example!.formattedMinWeight === WORKED_EXAMPLE.outputs.formattedMinWeight,
    'formattedMinWeight',
  );
  assert(
    example!.formattedMaxWeight === WORKED_EXAMPLE.outputs.formattedMaxWeight,
    'formattedMaxWeight',
  );
}

console.log('excessive-weight-gain-in-pregnancy calculation.test.ts: ok');
