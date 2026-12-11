import assert from 'node:assert/strict';
import { calculateCanadaGstQst } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number, expected: number) {
  assert.ok(
    Math.abs(actual - expected) < 1e-9,
    `expected ~${expected}, got ${actual}`
  );
}

// Alberta GST-only: $100 → GST $5 → $105
{
  const result = calculateCanadaGstQst({
    province: 'AB',
    amountBeforeTax: 100,
  });
  assert.ok(result);
  assert.equal(result.lines.length, 1);
  assert.equal(result.lines[0]!.key, 'GST');
  approx(result.lines[0]!.amount, 5);
  approx(result.amountAfterTax, 105);
}

// Ontario HST 13%: $100 → $13 → $113 (no separate GST)
{
  const result = calculateCanadaGstQst({
    province: 'ON',
    amountBeforeTax: 100,
  });
  assert.ok(result);
  assert.equal(result.lines.length, 1);
  assert.equal(result.lines[0]!.key, 'HST');
  approx(result.lines[0]!.amount, 13);
  approx(result.amountAfterTax, 113);
}

// Nova Scotia HST 14% (on/after 2025-04-01)
{
  const result = calculateCanadaGstQst({
    province: 'NS',
    amountBeforeTax: 100,
  });
  assert.ok(result);
  approx(result.lines[0]!.amount, 14);
  approx(result.amountAfterTax, 114);
}

// Quebec GST + QST on pre-tax amount
{
  const result = calculateCanadaGstQst({
    province: 'QC',
    amountBeforeTax: 100,
  });
  assert.ok(result);
  assert.equal(result.lines.length, 2);
  approx(result.lines[0]!.amount, 5);
  approx(result.lines[1]!.amount, 9.975);
  approx(result.amountAfterTax, 114.975);
}

// Zero amount allowed
{
  const result = calculateCanadaGstQst({
    province: 'BC',
    amountBeforeTax: 0,
  });
  assert.ok(result);
  approx(result.totalTax, 0);
  approx(result.amountAfterTax, 0);
}

// Negative rejected
{
  assert.equal(
    calculateCanadaGstQst({ province: 'AB', amountBeforeTax: -1 }),
    null
  );
}

{
  const result = calculateCanadaGstQst(WORKED_EXAMPLE.inputs);
  assert.ok(result);
  assert.equal(result.provinceName, WORKED_EXAMPLE.outputs.provinceName);
  assert.equal(result.totalTax, WORKED_EXAMPLE.outputs.totalTax);
  assert.equal(result.amountAfterTax, WORKED_EXAMPLE.outputs.amountAfterTax);
  assert.equal(result.lines[0]!.amount, WORKED_EXAMPLE.outputs.gstAmount);
  assert.equal(result.lines[0]!.rate, WORKED_EXAMPLE.outputs.gstRate);
}

console.log('canada-gst-qst calculation.test.ts: all assertions passed');
