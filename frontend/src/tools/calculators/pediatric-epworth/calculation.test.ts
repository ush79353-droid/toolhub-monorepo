import assert from 'node:assert/strict';
import { bandForTotal, calculatePediatricEpworth } from './calculation';
import type { PediatricEpworthAnswer, PediatricEpworthInput } from './types';
import { createDefaultInput } from './types';
import { validatePediatricEpworthInput } from './validation';

function fill(score: PediatricEpworthAnswer): PediatricEpworthInput {
  const base = createDefaultInput();
  (Object.keys(base) as (keyof PediatricEpworthInput)[]).forEach((k) => {
    base[k] = score;
  });
  return base;
}

assert.equal(bandForTotal(0).bandId, 'lowerNormal');
assert.equal(bandForTotal(24).bandId, 'severeExcessive');
assert.equal(calculatePediatricEpworth(createDefaultInput()), null);

const z = calculatePediatricEpworth(fill('0'));
assert.ok(z);
assert.equal(z.total, 0);

const h = calculatePediatricEpworth(fill('3'));
assert.ok(h);
assert.equal(h.total, 24);

const partial = validatePediatricEpworthInput({
  ...createDefaultInput(),
  reading: '2',
});
assert.equal(partial.isValid, false);
assert.equal(partial.answeredCount, 1);

console.log('pediatric-epworth calculation.test.ts: ok');
