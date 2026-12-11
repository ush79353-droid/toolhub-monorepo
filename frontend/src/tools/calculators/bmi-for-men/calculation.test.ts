import assert from 'node:assert/strict';
import {
  calculateBmi,
  calculateBmiForMen,
  calculateBmiPrime,
  classifyWhoAdultBmi,
  heightToMeters,
  kgToWeight,
  metersToHeight,
  weightToKg,
} from './calculation';
import {
  createDefaultInput,
  createEmptyInput,
  createExampleInput,
} from './types';
import { validateBmiForMenInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// Fixture: 80 kg / 2 m → BMI 20, Prime 0.80
{
  const bmi = calculateBmi(2, 80);
  assert.equal(Number(bmi.toFixed(2)), 20);
  assert.equal(Number(calculateBmiPrime(bmi).toFixed(2)), 0.8);
  assert.equal(classifyWhoAdultBmi(bmi).id, 'normal');
}

{
  const result = calculateBmiForMen(createExampleInput());
  assert.ok(result);
  assert.equal(result!.formattedBmi, '20.00');
  assert.equal(result!.formattedBmiPrime, '0.80');
  assert.equal(result!.category?.id, 'normal');
  assert.equal(result!.ageInterpretation, 'adult');
}

// Unit round-trip preserves physical height/weight
{
  const m = heightToMeters(200, 'cm');
  assert.ok(Math.abs(m - 2) < 1e-12);
  assert.ok(Math.abs(metersToHeight(m, 'cm') - 200) < 1e-9);
  const kg = weightToKg(176.37, 'lb');
  assert.ok(Math.abs(kgToWeight(kg, 'lb') - 176.37) < 1e-6);
}

// Under-age: BMI still computed; adult category withheld
{
  const result = calculateBmiForMen({
    ...createExampleInput(),
    age: '17',
  });
  assert.ok(result);
  assert.equal(result!.formattedBmi, '20.00');
  assert.equal(result!.ageInterpretation, 'under_adult');
  assert.equal(result!.category, null);
  assert.equal(result!.formattedHealthyWeightRange, null);
}

// Empty / reset state
{
  const v = validateBmiForMenInput(createDefaultInput());
  assert.equal(v.isValid, true);
  assert.equal(v.result, null);
  assert.deepEqual(v.errors, {});
  assert.deepEqual(createEmptyInput(), createDefaultInput());
}

// Partial fill errors
{
  const v = validateBmiForMenInput({
    ...createDefaultInput(),
    height: '180',
  });
  assert.equal(v.isValid, false);
  assert.ok(v.errors.weight);
}

{
  const worked = calculateBmiForMen({ ...WORKED_EXAMPLE.inputs });
  assert.ok(worked);
  assert.equal(worked.bmi, WORKED_EXAMPLE.outputs.bmi);
  assert.ok(Math.abs(worked.bmiPrime - WORKED_EXAMPLE.outputs.bmiPrime) < 1e-6);
  assert.equal(worked.formattedBmi, WORKED_EXAMPLE.outputs.formattedBmi);
  assert.equal(worked.formattedBmiPrime, WORKED_EXAMPLE.outputs.formattedBmiPrime);
  assert.equal(worked.category?.id, WORKED_EXAMPLE.outputs.categoryId);
  assert.equal(worked.category?.label, WORKED_EXAMPLE.outputs.categoryLabel);
  assert.ok(
    Math.abs((worked.healthyWeightMinKg ?? NaN) - WORKED_EXAMPLE.outputs.healthyWeightMinKg) <
      1e-6,
  );
  assert.ok(
    Math.abs((worked.healthyWeightMaxKg ?? NaN) - WORKED_EXAMPLE.outputs.healthyWeightMaxKg) <
      1e-6,
  );
  assert.equal(
    worked.formattedHealthyWeightRange,
    WORKED_EXAMPLE.outputs.formattedHealthyWeightRange,
  );
  assert.equal(worked.ageInterpretation, WORKED_EXAMPLE.outputs.ageInterpretation);
}

console.log('bmi-for-men calculation.test.ts: ok');
