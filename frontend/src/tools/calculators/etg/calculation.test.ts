import assert from 'node:assert/strict';
import { calculateEtg, UNAVAILABLE_REASON } from './calculation';
import { createDefaultInput } from './types';
import { validateEtgInput } from './validation';

{
  const r = calculateEtg(createDefaultInput());
  assert.equal(r.currentEtgNgMl, null);
  assert.equal(r.timeTo500, null);
  assert.equal(r.timeToZero, null);
  assert.match(r.unavailableReason, /unavailable/i);
  assert.equal(r.unavailableReason, UNAVAILABLE_REASON);
}

{
  const v = validateEtgInput({
    ...createDefaultInput(),
    drinksRaw: '2',
    weightRaw: '80',
    hoursRaw: '4',
    minutesRaw: '0',
  });
  assert.ok(v.result);
  assert.equal(v.result!.currentEtgNgMl, null);
}

console.log('etg calculation.test.ts: ok');
