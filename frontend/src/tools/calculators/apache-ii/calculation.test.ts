import assert from 'node:assert/strict';
import {
  agePoints,
  calculateApacheIi,
  chronicHealthPoints,
  toCelsius,
} from './calculation';
import type { ApacheIiInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function base(over: Partial<ApacheIiInput> = {}): ApacheIiInput {
  return {
    age: 40,
    organInsufficiency: 'no',
    surgeryCategory: 'none',
    renalFailure: 'none',
    temperature: 37,
    temperatureUnit: 'C',
    gcs: 15,
    map: 90,
    heartRate: 80,
    respiratoryRate: 16,
    fio2Branch: 'lt50',
    pao2Band: 'gt70',
    aaGradient: null,
    hematocrit: 40,
    wbcPerUl: 8000,
    arterialPh: 7.4,
    potassium: 4,
    sodium: 140,
    creatinine: 1,
    ...over,
  };
}

// Normal physiology, age <45 → 0
{
  const r = calculateApacheIi(base());
  assert.ok(r);
  assert.equal(r!.total, 0);
  assert.equal(agePoints(44), 0);
}

// Age bin edges
assert.equal(agePoints(45), 2);
assert.equal(agePoints(55), 3);
assert.equal(agePoints(65), 5);
assert.equal(agePoints(75), 6);

// Chronic health elective vs emergency
assert.equal(chronicHealthPoints(true, 'elective'), 2);
assert.equal(chronicHealthPoints(true, 'emergency'), 5);
assert.equal(chronicHealthPoints(true, 'none'), 5);
assert.equal(chronicHealthPoints(false, 'none'), 0);

// Acute renal failure doubles creatinine points (Cr 2.0 → 3 → 6)
{
  const acute = calculateApacheIi(
    base({ creatinine: 2, renalFailure: 'acute' }),
  );
  const chronic = calculateApacheIi(
    base({ creatinine: 2, renalFailure: 'chronic' }),
  );
  assert.ok(acute && chronic);
  assert.equal(acute!.total - chronic!.total, 3);
}

// FiO2 ≥50 uses A-a; high A-a scores 4
{
  const r = calculateApacheIi(
    base({
      fio2Branch: 'gte50',
      pao2Band: null,
      aaGradient: 500,
    }),
  );
  assert.ok(r);
  assert.ok(r!.acutePhysiology >= 4);
}

// GCS contribution 15−GCS
{
  const r = calculateApacheIi(base({ gcs: 10 }));
  assert.ok(r);
  assert.equal(r!.gcsPoints, 5);
}

assert.ok(Math.abs(toCelsius(98.6, 'F') - 37) < 0.05);

{
  const example = calculateApacheIi(WORKED_EXAMPLE.inputs);
  assert.ok(example);
  assert.equal(example.total, WORKED_EXAMPLE.outputs.total);
  assert.equal(
    example.acutePhysiology,
    WORKED_EXAMPLE.outputs.acutePhysiology,
  );
  assert.equal(example.agePoints, WORKED_EXAMPLE.outputs.agePoints);
  assert.equal(
    example.chronicHealthPoints,
    WORKED_EXAMPLE.outputs.chronicHealthPoints,
  );
  assert.equal(example.gcsPoints, WORKED_EXAMPLE.outputs.gcsPoints);
}

console.log('apache-ii calculation.test.ts: ok');
