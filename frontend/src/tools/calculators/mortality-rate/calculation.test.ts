import assert from 'node:assert/strict';
import { calculateMortalityRate } from './calculation';

{
  const r = calculateMortalityRate({
    mode: 'crude',
    numerator: 10,
    denominator: 10_000,
    scaleK: '100000',
  });
  assert.equal(r.value, 100);
}

{
  const infant = calculateMortalityRate({
    mode: 'infant',
    numerator: 10,
    denominator: 10_000,
    scaleK: '100000',
  });
  assert.equal(infant.value, 1);

  const maternal = calculateMortalityRate({
    mode: 'maternal',
    numerator: 10,
    denominator: 10_000,
    scaleK: '100000',
  });
  assert.equal(maternal.value, 100);

  const prop = calculateMortalityRate({
    mode: 'proportionate',
    numerator: 10,
    denominator: 10_000,
    scaleK: '100000',
  });
  assert.equal(prop.value, 0.1);
}

{
  const z = calculateMortalityRate({
    mode: 'crude',
    numerator: 5,
    denominator: 0,
    scaleK: '100000',
  });
  assert.equal(z.value, null);
  assert.ok(z.unavailableReason);
}

console.log('mortality-rate calculation.test.ts: ok');
