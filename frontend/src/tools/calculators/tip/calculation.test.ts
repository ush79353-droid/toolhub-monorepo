import assert from 'node:assert/strict';
import {
  calculateSharedBill,
  calculateStandardTip,
  calculateTip,
  calculateTotalWithTip,
  splitWithLastPersonAdjustment,
} from './calculation';
import {
  createBlankShared,
  createBlankStandard,
  createDefaultShared,
  createDefaultStandard,
  type SharedTipInput,
  type StandardTipInput,
} from './types';
import {
  clearShared,
  clearStandard,
  evaluateShared,
  evaluateStandard,
  resetShared,
  resetStandard,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function almost(a: number, b: number, eps = 1e-9) {
  assert.ok(Math.abs(a - b) <= eps, `${a} ≈ ${b}`);
}

function std(partial: Partial<StandardTipInput> = {}): StandardTipInput {
  return { ...createDefaultStandard(), ...partial };
}
function shared(partial: Partial<SharedTipInput> = {}): SharedTipInput {
  return { ...createDefaultShared(), ...partial };
}

// TEST 1 — 55 @ 15%
{
  almost(calculateTip(55, 15), 8.25);
  almost(calculateTotalWithTip(55, 8.25), 63.25);
  const r = calculateStandardTip(std({}));
  almost(r.tipAmount, 8.25);
  almost(r.total, 63.25);
}

// TEST 2 — 100 @ 20%
{
  const r = calculateStandardTip(std({ price: '100', tipPercent: '20' }));
  almost(r.tipAmount, 20);
  almost(r.total, 120);
}

// TEST 3 — 0% tip
{
  const r = calculateStandardTip(std({ price: '80', tipPercent: '0' }));
  almost(r.tipAmount, 0);
  almost(r.total, 80);
}

// TEST 4 — shared 55 / 15% / 4
{
  const r = calculateSharedBill(shared({ people: '4' }));
  almost(r.totalTip, 8.25);
  almost(r.totalBill, 63.25);
  almost(r.billPerPerson, 13.75);
  almost(r.tipPerPerson, 2.06, 0.011); // rounded money
  // raw before rounding 15.8125; USD rounds to 15.81
  almost(r.totalPerPerson, 15.81);
  almost(r.sharesSum, r.totalBill);
}

// TEST 5 — 100 / 20% / 5
{
  const r = calculateSharedBill(
    shared({ price: '100', tipPercent: '20', people: '5' }),
  );
  almost(r.totalTip, 20);
  almost(r.totalBill, 120);
  almost(r.tipPerPerson, 4);
  almost(r.totalPerPerson, 24);
}

// TEST 6 — 90 / 10% / 3
{
  const r = calculateSharedBill(
    shared({ price: '90', tipPercent: '10', people: '3' }),
  );
  almost(r.totalBill, 99);
  almost(r.totalPerPerson, 33);
}

// TEST 7–13 — validation
{
  assert.equal(evaluateStandard(std({ price: '-1' })).result, null);
  assert.equal(evaluateStandard(std({ tipPercent: '-5' })).result, null);
  assert.equal(evaluateShared(shared({ people: '0' })).result, null);
  assert.equal(evaluateShared(shared({ people: '1.5' })).result, null);
  assert.equal(evaluateStandard(std({ price: '' })).result, null);
  assert.equal(evaluateStandard(std({ price: 'abc' })).result, null);
  const large = calculateStandardTip(std({ price: '1000000', tipPercent: '10' }));
  almost(large.tipAmount, 100000);
}

// TEST 14–16 — currency denomination
{
  const usd = calculateStandardTip(std({ currency: 'USD' }));
  const pkr = calculateStandardTip(std({ currency: 'PKR' }));
  almost(usd.total, pkr.total);
  assert.match(usd.totalFormatted, /\$|USD|US/);
  assert.equal(pkr.currency, 'PKR');
}

// TEST 17–19 — clear / independence
{
  assert.equal(clearStandard().price, '');
  assert.equal(clearShared().people, '');
  assert.equal(resetStandard().price, '55');
  assert.equal(resetShared().people, '1');
  const s = createBlankStandard();
  const h = createBlankShared();
  assert.equal(s.tipPercent, '15');
  assert.equal(s.currency, 'USD');
  assert.equal(h.people, '');
  // Independence: clearing shared people does not change standard defaults
  assert.equal(createDefaultStandard().price, '55');
}

// TEST 20 — custom percent
{
  const r = calculateStandardTip(std({ tipPercent: '17.5' }));
  almost(r.tipAmount, 9.625, 0.01);
}

// TEST 21–22 — rounding / last person
{
  const split = splitWithLastPersonAdjustment(63.25, 4, 'USD');
  almost(split.sharesSum, split.roundedTotal);
  almost(split.each * 3 + split.last, split.roundedTotal, 0.02);
  const r = calculateSharedBill(shared({ people: '4' }));
  almost(r.sharesSum, r.totalBill);
}

{
  const r = calculateStandardTip({
    ...createDefaultStandard(),
    price: WORKED_EXAMPLE.inputs.price,
    tipPercent: WORKED_EXAMPLE.inputs.tipPercent,
    currency: WORKED_EXAMPLE.inputs.currency,
  });
  assert.ok(Math.abs(r.tipAmount - WORKED_EXAMPLE.outputs.tipAmount) < 1e-6);
  assert.ok(Math.abs(r.total - WORKED_EXAMPLE.outputs.total) < 1e-6);
  assert.equal(r.tipFormatted, WORKED_EXAMPLE.outputs.tipFormatted);
  assert.equal(r.totalFormatted, WORKED_EXAMPLE.outputs.totalFormatted);
}

console.log('tip calculation.test.ts: ok');
