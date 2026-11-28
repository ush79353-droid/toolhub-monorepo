import assert from 'node:assert/strict';
import { calculateIss } from './calculation';
import { createDefaultInput } from './types';

assert.equal(calculateIss(createDefaultInput()).iss, 0);

// 4,3,2,1,0,0 → 16+9+4 = 29
{
  const r = calculateIss({
    headNeck: 4,
    face: 3,
    chest: 2,
    abdomen: 1,
    extremities: 0,
    external: 0,
  });
  assert.equal(r.iss, 29);
}

// Isolated AIS 6 → 75
{
  const r = calculateIss({
    ...createDefaultInput(),
    chest: 6,
  });
  assert.equal(r.iss, 75);
}

console.log('injury-severity-score calculation.test.ts: ok');
