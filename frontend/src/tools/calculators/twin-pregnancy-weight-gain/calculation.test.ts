/**
 * Run: npx tsx src/tools/calculators/twin-pregnancy-weight-gain/calculation.test.ts
 */
import { calculatePregnancyWeightGain } from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

const defaults = createDefaultInput();
assert(defaults.twins === true, 'twins default yes');
assert(defaults.week === '40', 'week 40');

const r = calculatePregnancyWeightGain({
  ...defaults,
  height: '165',
  weight: '60',
});
assert(r != null && r.twins === true, 'compute twins');
assert(r!.availability === 'ok', 'term twin ok for normal BMI');
assert(r!.minGainKg === 17 && r!.maxGainKg === 25, 'twin normal band');

const mid = calculatePregnancyWeightGain({
  ...defaults,
  height: '165',
  weight: '60',
  week: '20',
});
assert(
  mid != null && mid.availability === 'twins_midpregnancy_unavailable',
  'mid blocked',
);

const singleton = calculatePregnancyWeightGain({
  ...defaults,
  height: '165',
  weight: '60',
  twins: false,
});
assert(
  singleton != null &&
    singleton.minGainKg === 11.5 &&
    singleton.maxGainKg === 16,
  'singleton band',
);

{
  const worked = calculatePregnancyWeightGain({
    ...createDefaultInput(),
    ...WORKED_EXAMPLE.inputs,
  });
  assert(worked != null, 'worked example');
  assert(
    Math.abs(worked!.bmi - WORKED_EXAMPLE.outputs.bmi) < 1e-6,
    'worked bmi',
  );
  assert(worked!.formattedBmi === WORKED_EXAMPLE.outputs.formattedBmi, 'worked formattedBmi');
  assert(worked!.minGainKg === WORKED_EXAMPLE.outputs.minGainKg, 'worked minGainKg');
  assert(worked!.maxGainKg === WORKED_EXAMPLE.outputs.maxGainKg, 'worked maxGainKg');
  assert(worked!.minWeightKg === WORKED_EXAMPLE.outputs.minWeightKg, 'worked minWeightKg');
  assert(worked!.maxWeightKg === WORKED_EXAMPLE.outputs.maxWeightKg, 'worked maxWeightKg');
  assert(
    worked!.formattedMinGain === WORKED_EXAMPLE.outputs.formattedMinGain,
    'worked formattedMinGain',
  );
  assert(
    worked!.formattedMaxGain === WORKED_EXAMPLE.outputs.formattedMaxGain,
    'worked formattedMaxGain',
  );
}

console.log('twin-pregnancy-weight-gain calculation.test.ts: ok');
