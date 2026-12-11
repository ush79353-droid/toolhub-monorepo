import assert from 'node:assert/strict';
import { calculateConversionRate, formatResultSummary } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(
  formatResultSummary('Conversion Rate Calculator', { mode: 'ads', totalConversions: 0, totalClicksOrVisits: 0 }, null),
  '',
);

{
  const result = calculateConversionRate({
    mode: 'ads',
    totalConversions: 50,
    totalClicksOrVisits: 1000,
  });
  assert.ok(result);
  assert.equal(result.conversionRatePercent, 5);
  assert.equal(result.rateDisplay, '5');
}

{
  const result = calculateConversionRate({
    mode: 'websites',
    totalConversions: 0,
    totalClicksOrVisits: 100,
  });
  assert.ok(result);
  assert.equal(result.conversionRatePercent, 0);
}

assert.equal(
  calculateConversionRate({ mode: 'ads', totalConversions: 10, totalClicksOrVisits: 0 }),
  null
);
assert.equal(
  calculateConversionRate({ mode: 'ads', totalConversions: 20, totalClicksOrVisits: 10 }),
  null
);

{
  const result = calculateConversionRate({ ...WORKED_EXAMPLE.inputs });
  assert.ok(result);
  assert.equal(result.conversionRatePercent, WORKED_EXAMPLE.outputs.conversionRatePercent);
  assert.equal(result.rateDisplay, WORKED_EXAMPLE.outputs.rateDisplay);
}

console.log('conversion-rate calculation.test.ts: ok');

