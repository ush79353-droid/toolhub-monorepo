import assert from 'node:assert/strict';
import { calculateAttritionRate, formatResultSummary } from './calculation';
import { validateAttritionRateInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// Example test case: Start = 100, End = 90, Left = 10 -> Attrition rate = 10.53%
{
  const res = calculateAttritionRate(100, 90, 10);
  assert.ok(res !== null);
  assert.equal(res.averageEmployees, 95);
  assert.equal(Number(res.attritionRatePercent.toFixed(2)), 10.53);
  assert.equal(res.formattedRate, '10.53');
}

// Zero left -> 0%
{
  const res = calculateAttritionRate(100, 100, 0);
  assert.ok(res !== null);
  assert.equal(res.averageEmployees, 100);
  assert.equal(res.attritionRatePercent, 0);
  assert.equal(res.formattedRate, '0');
}

// Turnover above 100%
{
  const res = calculateAttritionRate(50, 50, 60);
  assert.ok(res !== null);
  assert.equal(res.attritionRatePercent, 120);
  assert.equal(res.formattedRate, '120');
}

// Zero average -> null
{
  const res = calculateAttritionRate(0, 0, 5);
  assert.equal(res, null);
}

// Negative values -> null
{
  const res = calculateAttritionRate(-10, 50, 5);
  assert.equal(res, null);
}

// Validation tests
{
  const v = validateAttritionRateInput({ startEmployees: '100', endEmployees: '90', leftEmployees: '10' });
  assert.equal(v.isValid, true);
  assert.deepEqual(v.parsedValues, { start: 100, end: 90, left: 10 });
}

{
  const v = validateAttritionRateInput({ startEmployees: '', endEmployees: '90', leftEmployees: '10' });
  assert.equal(v.isValid, false);
}

{
  const example = calculateAttritionRate(
    WORKED_EXAMPLE.inputs.start,
    WORKED_EXAMPLE.inputs.end,
    WORKED_EXAMPLE.inputs.left,
  );
  assert.ok(example);
  assert.equal(example.averageEmployees, WORKED_EXAMPLE.outputs.averageEmployees);
  assert.ok(
    Math.abs(example.attritionRatePercent - WORKED_EXAMPLE.outputs.attritionRatePercent) < 1e-6,
  );
  assert.equal(example.formattedRate, WORKED_EXAMPLE.outputs.formattedRate);
}

{
  const input = { startEmployees: '100', endEmployees: '90', leftEmployees: '10' };
  const res = calculateAttritionRate(100, 90, 10);
  assert.ok(res);
  const summary = formatResultSummary('Attrition Rate Calculator', input, res, 'https://example.com/tools/attrition-rate');
  assert.match(summary, /Attrition Rate Calculator \| Omega Calculators/);
  assert.match(summary, /Attrition rate: 10\.53%/);
  assert.equal(formatResultSummary('Attrition Rate Calculator', input, null), '');
}

console.log('attrition rate calculation.test ok');
