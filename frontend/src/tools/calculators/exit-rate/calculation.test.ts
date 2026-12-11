import assert from 'node:assert/strict';
import { calculateExitRate } from './calculation';
import { validateExitRateInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const res = calculateExitRate(1_000, 250);
  assert.ok(res);
  assert.equal(res.exitRatePercent, 25);
  assert.equal(res.formattedRate, '25');
}

{
  const res = calculateExitRate(1_000, 0);
  assert.ok(res);
  assert.equal(res.exitRatePercent, 0);
}

{
  assert.equal(calculateExitRate(0, 10), null);
  assert.equal(calculateExitRate(100, 101), null);
  assert.equal(calculateExitRate(-1, 1), null);
  assert.equal(calculateExitRate(10, Number.NaN), null);
}

{
  const v = validateExitRateInput({ pageviews: '1000', exits: '250' });
  assert.equal(v.isValid, true);
}

{
  const v = validateExitRateInput({ pageviews: '', exits: '10' });
  assert.equal(v.isValid, false);
  assert.equal(Object.keys(v.errors).length, 0);
}

{
  const example = calculateExitRate(
    WORKED_EXAMPLE.inputs.pageviews,
    WORKED_EXAMPLE.inputs.exits,
  );
  assert.ok(example);
  assert.ok(
    Math.abs(example.exitRatePercent - WORKED_EXAMPLE.outputs.exitRatePercent) < 1e-6,
  );
  assert.equal(example.formattedRate, WORKED_EXAMPLE.outputs.formattedRate);
}

console.log('exit-rate calculation.test ok');
