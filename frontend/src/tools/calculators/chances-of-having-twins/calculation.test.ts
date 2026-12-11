/**
 * Chances of Having Twins — assert-based engine check.
 * Run: cd frontend && npx tsx src/tools/calculators/chances-of-having-twins/calculation.test.ts
 */
import assert from 'node:assert/strict';
import {
  AGE_BAND_RATES,
  OVERALL_US_TWIN_RATE_2024,
  RACE_RATES,
  calculateTwinBirthRate,
  resolveAgeBand,
  twinRateToOneInN,
  twinRateToPercent,
} from './calculation';
import { createEmptyInput, createExampleInput } from './types';
import { validateTwinsInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function check(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

function assertClose(actual: number, expected: number, tol = 0.001): void {
  if (!Number.isFinite(actual) || Math.abs(actual - expected) > tol) {
    throw new Error(`expected ~${expected}, got ${actual}`);
  }
}

// Age band boundaries
check(resolveAgeBand(19) === 'under_20', 'age 19');
check(resolveAgeBand(20) === '20_24', 'age 20');
check(resolveAgeBand(32) === '30_34', 'age 32');
check(resolveAgeBand(40) === '40_plus', 'age 40');
check(resolveAgeBand(55) === '40_plus', 'age 55');
check(resolveAgeBand(11) === null, 'age 11 invalid');
check(resolveAgeBand(56) === null, 'age 56 invalid');

// Published age rates
assertClose(AGE_BAND_RATES['30_34'].rate, 33.2);
assertClose(AGE_BAND_RATES.under_20.rate, 16.1);
assertClose(AGE_BAND_RATES['40_plus'].rate, 35.6);

// Example age 32
{
  const r = calculateTwinBirthRate({ stratumMode: 'by_age', motherAgeYears: 32 });
  check(r != null, 'age 32 result');
  assertClose(r!.twinBirthsPerThousand, 33.2);
  assertClose(r!.percentTwinBirths, 3.32);
  check(r!.oneInN === 30, `1 in N for 33.2, got ${r!.oneInN}`);
  check(r!.formattedOneInN === 'about 1 in 30', r!.formattedOneInN);
}

assertClose(twinRateToPercent(33.2), 3.32);
check(twinRateToOneInN(33.2) === 30, 'round 1000/33.2');

// Overall US reference
assertClose(OVERALL_US_TWIN_RATE_2024, 30.1);

// Race stratum — NH Black highest listed
{
  const r = calculateTwinBirthRate({
    stratumMode: 'by_race',
    raceEthnicity: 'nh_black',
  });
  check(r != null, 'nh black');
  assertClose(r!.twinBirthsPerThousand, 42.0);
  check(twinRateToOneInN(42.0) === 24, '1 in 24 for 42');
}

for (const [key, rate] of Object.entries(RACE_RATES)) {
  const r = calculateTwinBirthRate({
    stratumMode: 'by_race',
    raceEthnicity: key as keyof typeof RACE_RATES,
  });
  check(r != null && r.twinBirthsPerThousand === rate, `race ${key}`);
}

// validateTwinsInput — example
{
  const v = validateTwinsInput(createExampleInput());
  check(v.isValid && v.result != null, 'example valid');
  assertClose(v.result!.twinBirthsPerThousand, 33.2);
  check(v.result!.oneInN === 30, 'example one in N');
}

// blank inactive
{
  const v = validateTwinsInput(createEmptyInput());
  check(!v.isValid && v.result == null, 'blank inactive');
}

// by_race requires selection
{
  const v = validateTwinsInput({
    ...createEmptyInput(),
    stratumMode: 'by_race',
  });
  check(!v.isValid && v.result == null, 'race mode no selection');
}

{
  const v = validateTwinsInput({
    stratumMode: 'by_race',
    motherAgeYears: '',
    raceEthnicity: 'hispanic',
  });
  check(v.isValid && v.result != null, 'hispanic');
  assertClose(v.result!.twinBirthsPerThousand, 23.4);
}

{
  const r = calculateTwinBirthRate(WORKED_EXAMPLE.inputs);
  assert.ok(r);
  assert.ok(
    Math.abs(r.twinBirthsPerThousand - WORKED_EXAMPLE.outputs.twinBirthsPerThousand) < 1e-6,
  );
  assert.ok(
    Math.abs(r.percentTwinBirths - WORKED_EXAMPLE.outputs.percentTwinBirths) < 1e-6,
  );
  assert.equal(r.formattedRatePerThousand, WORKED_EXAMPLE.outputs.formattedRatePerThousand);
  assert.equal(r.formattedPercent, WORKED_EXAMPLE.outputs.formattedPercent);
  assert.equal(r.oneInN, WORKED_EXAMPLE.outputs.oneInN);
  assert.equal(r.formattedOneInN, WORKED_EXAMPLE.outputs.formattedOneInN);
  assert.equal(r.stratumDescription, WORKED_EXAMPLE.outputs.stratumDescription);
  assert.ok(
    Math.abs(r.overallUsReferenceRate - WORKED_EXAMPLE.outputs.overallUsReferenceRate) < 1e-6,
  );
}

console.log('chances-of-having-twins calculation ok');