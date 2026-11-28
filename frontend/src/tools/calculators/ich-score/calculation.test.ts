import assert from 'node:assert/strict';
import { calculateIchScore, gcsPoints } from './calculation';
import { createDefaultInput } from './types';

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

console.log('ich-score calculation.test.ts: ok');
