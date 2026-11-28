import assert from 'node:assert/strict';
import { calculateGcs } from './calculation';
import { createDefaultInput } from './types';

// Unset → no total
{
  const r = calculateGcs(createDefaultInput());
  assert.equal(r.total, null);
  assert.equal(r.notation, 'E?V?M?');
}

// E4 V5 M6 → 15
{
  const r = calculateGcs({ eye: '4', verbal: '5', motor: '6' });
  assert.equal(r.total, 15);
  assert.equal(r.notation, 'E4V5M6');
}

// E1 V1 M1 → 3
{
  const r = calculateGcs({ eye: '1', verbal: '1', motor: '1' });
  assert.equal(r.total, 3);
  assert.equal(r.notation, 'E1V1M1');
}

// NT blocks total but keeps notation
{
  const r = calculateGcs({ eye: '4', verbal: 'NT', motor: '6' });
  assert.equal(r.total, null);
  assert.equal(r.notation, 'E4VNTM6');
}

console.log('gcs calculation.test.ts: ok');
