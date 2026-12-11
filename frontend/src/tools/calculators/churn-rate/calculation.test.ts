import assert from 'node:assert/strict';
import { calculateChurnRate, formatResultSummary } from './calculation';

{
  const result = calculateChurnRate({ startingCustomers: 1000, customersLost: 50 });
  assert.ok(result);
  assert.equal(result.churnRatePercent, 5);
  assert.equal(result.customerLifetimePeriods, 20);
  assert.equal(result.churnRateDisplay, '5');
  assert.equal(result.lifetimeDisplay, '20');
}

{
  const result = calculateChurnRate({ startingCustomers: 1000, customersLost: 0 });
  assert.ok(result);
  assert.equal(result.churnRatePercent, 0);
  assert.equal(result.lifetimeDisplay, 'No finite estimate');
}

assert.equal(calculateChurnRate({ startingCustomers: 0, customersLost: 0 }), null);
assert.equal(calculateChurnRate({ startingCustomers: 10, customersLost: 11 }), null);

{
  const r = calculateChurnRate({ startingCustomers: 1000, customersLost: 50 });
  assert.ok(r);
  const summary = formatResultSummary('Churn Rate Calculator', r, 'https://example.com/tools/churn-rate');
  assert.ok(summary.startsWith('Churn Rate Calculator | Omega Calculators'));
  assert.ok(summary.includes('Churn rate: 5%'));
}
assert.equal(formatResultSummary('Churn Rate Calculator', null, ''), '');

import { WORKED_EXAMPLE } from './worked-example';

{
  const example = calculateChurnRate({
    startingCustomers: WORKED_EXAMPLE.inputs.startingCustomers,
    customersLost: WORKED_EXAMPLE.inputs.customersLost,
  });
  assert.ok(example);
  assert.equal(example.churnRatePercent, WORKED_EXAMPLE.outputs.churnRatePercent);
  assert.equal(example.customerLifetimePeriods, WORKED_EXAMPLE.outputs.customerLifetimePeriods);
  assert.equal(example.churnRateDisplay, WORKED_EXAMPLE.outputs.churnRateDisplay);
  assert.equal(example.lifetimeDisplay, WORKED_EXAMPLE.outputs.lifetimeDisplay);
}

console.log('churn-rate calculation.test.ts: ok');
