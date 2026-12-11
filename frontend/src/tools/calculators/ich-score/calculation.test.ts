import assert from 'node:assert/strict';
import { calculateIchScore, gcsPoints } from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

// GCS cut points 12 → 1, 13 → 0
assert.equal(gcsPoints(12), 1);
assert.equal(gcsPoints(13), 0);
assert.equal(gcsPoints(4), 2);
assert.equal(gcsPoints(5), 1);

// Volume 30 and age 80 add 1 each
{
  const r = calculateIchScore(
    { ...createDefaultInput(), intraventricular: false, infratentorial: false },
    { age: 80, gcs: 15, volumeMl: 30 },
  );
  assert.equal(r.agePoints, 1);
  assert.equal(r.volumePoints, 1);
  assert.equal(r.gcsPoints, 0);
  assert.equal(r.totalScore, 2);
}

// Volume 29.9 → 0 volume points
{
  const r = calculateIchScore(createDefaultInput(), {
    age: 79,
    gcs: 15,
    volumeMl: 29.9,
  });
  assert.equal(r.volumePoints, 0);
  assert.equal(r.agePoints, 0);
  assert.equal(r.totalScore, 0);
}

// Max with checkboxes
{
  const r = calculateIchScore(
    {
      ...createDefaultInput(),
      intraventricular: true,
      infratentorial: true,
    },
    { age: 80, gcs: 3, volumeMl: 30 },
  );
  assert.equal(r.totalScore, 6);
}

{
  const example = calculateIchScore(
    {
      ...createDefaultInput(),
      intraventricular: WORKED_EXAMPLE.inputs.intraventricular,
      infratentorial: WORKED_EXAMPLE.inputs.infratentorial,
    },
    {
      age: WORKED_EXAMPLE.inputs.age,
      gcs: WORKED_EXAMPLE.inputs.gcs,
      volumeMl: WORKED_EXAMPLE.inputs.volumeMl,
    },
  );
  assert.equal(example.totalScore, WORKED_EXAMPLE.outputs.totalScore);
  assert.equal(example.gcsPoints, WORKED_EXAMPLE.outputs.gcsPoints);
  assert.equal(example.agePoints, WORKED_EXAMPLE.outputs.agePoints);
  assert.equal(example.volumePoints, WORKED_EXAMPLE.outputs.volumePoints);
  assert.equal(example.ivhPoints, WORKED_EXAMPLE.outputs.ivhPoints);
  assert.equal(
    example.infratentorialPoints,
    WORKED_EXAMPLE.outputs.infratentorialPoints,
  );
  assert.equal(
    example.mortality30DayPercent,
    WORKED_EXAMPLE.outputs.mortality30DayPercent,
  );
}

console.log('ich-score calculation.test.ts: ok');
