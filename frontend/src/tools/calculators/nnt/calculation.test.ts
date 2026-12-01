import assert from 'node:assert/strict';
import { calculateNntFromRisks } from './calculation';

{
  const r = calculateNntFromRisks(0.2, 0.1);
  assert.equal(r.arrPercentagePoints, 10);
  assert.equal(r.metric, 'NNT');
  assert.equal(r.nntOrNnh, 10);
}

{
  const r = calculateNntFromRisks(0.1, 0.2);
  assert.equal(r.metric, 'NNH');
  assert.equal(r.nntOrNnh, 10);
}

{
  const r = calculateNntFromRisks(0.15, 0.15);
  assert.equal(r.metric, 'none');
  assert.equal(r.nntOrNnh, null);
}

console.log('nnt calculation.test.ts: ok');
