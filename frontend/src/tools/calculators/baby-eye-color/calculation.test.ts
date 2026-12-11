import assert from 'node:assert/strict';
import { calculateBabyEyeColor } from './calculation';
import {
  createDefaultInput,
  defaultMixForColor,
} from './types';
import { validateBabyEyeColorInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// Default brown × brown → 75 / 18.75 / 6.25
{
  const r = calculateBabyEyeColor(createDefaultInput());
  assert.equal(r.brownPercent, 75);
  assert.equal(r.greenPercent, 18.75);
  assert.equal(r.bluePercent, 6.25);
}

// Blue × blue → 100% blue
{
  const r = calculateBabyEyeColor({
    fatherColor: 'blue',
    motherColor: 'blue',
    fatherGenes: defaultMixForColor('blue'),
    motherGenes: defaultMixForColor('blue'),
  });
  assert.equal(r.brownPercent, 0);
  assert.equal(r.greenPercent, 0);
  assert.equal(r.bluePercent, 100);
}

// Reject mixes that do not total 100
{
  const bad = createDefaultInput();
  bad.fatherGenes['brown-green'] = 40;
  const v = validateBabyEyeColorInput(bad);
  assert.equal(v.result, null);
  assert.ok(v.errors.fatherGenes);
}

// Validated default passes
{
  const v = validateBabyEyeColorInput(createDefaultInput());
  assert.ok(v.result);
  assert.equal(v.result!.brownPercent + v.result!.greenPercent + v.result!.bluePercent, 100);
}

{
  const example = calculateBabyEyeColor(WORKED_EXAMPLE.inputs);
  assert.equal(example.brownPercent, WORKED_EXAMPLE.outputs.brownPercent);
  assert.equal(example.greenPercent, WORKED_EXAMPLE.outputs.greenPercent);
  assert.equal(example.bluePercent, WORKED_EXAMPLE.outputs.bluePercent);
}

console.log('baby-eye-color calculation.test.ts: ok');
