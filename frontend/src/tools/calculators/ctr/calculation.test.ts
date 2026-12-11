import assert from 'node:assert/strict';
import { calculateCtr } from './calculation';
import { validateCtrInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const res = calculateCtr(10_000, 250);
  assert.ok(res);
  assert.equal(res.ctrPercent, 2.5);
  assert.equal(res.formattedRate, '2.5');
}

{
  const res = calculateCtr(1_000, 0);
  assert.ok(res);
  assert.equal(res.ctrPercent, 0);
}

{
  assert.equal(calculateCtr(0, 10), null);
  assert.equal(calculateCtr(100, 101), null);
  assert.equal(calculateCtr(-1, 1), null);
  assert.equal(calculateCtr(10, Number.NaN), null);
}

{
  const v = validateCtrInput({ impressions: '10000', clicks: '250' });
  assert.equal(v.isValid, true);
}

{
  const v = validateCtrInput({ impressions: '', clicks: '10' });
  assert.equal(v.isValid, false);
  assert.equal(Object.keys(v.errors).length, 0);
}

{
  const res = calculateCtr(
    WORKED_EXAMPLE.inputs.impressions,
    WORKED_EXAMPLE.inputs.clicks,
  );
  assert.ok(res);
  assert.ok(Math.abs(res.ctrPercent - WORKED_EXAMPLE.outputs.ctrPercent) < 1e-6);
  assert.equal(res.formattedRate, WORKED_EXAMPLE.outputs.formattedRate);
}

console.log('ctr calculation.test ok');
