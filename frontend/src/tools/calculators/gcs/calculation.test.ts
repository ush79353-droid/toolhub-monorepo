import assert from 'node:assert/strict';
import { calculateGcs } from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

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

{
  const example = calculateGcs({
    eye: WORKED_EXAMPLE.inputs.eye,
    verbal: WORKED_EXAMPLE.inputs.verbal,
    motor: WORKED_EXAMPLE.inputs.motor,
  });
  assert.equal(example.total, WORKED_EXAMPLE.outputs.total);
  assert.equal(example.notation, WORKED_EXAMPLE.outputs.notation);
}

console.log('gcs calculation.test.ts: ok');
