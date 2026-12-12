import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateCostPerPerson,
  calculateTipAmount,
  calculateTipPerPerson,
  calculateTotalBill,
  generatePizzaTipResult,
} from './calculation';
import { getRecommendedTipPercentage } from './tip-policy';
import { createEmptyInput } from './types';
import {
  applyCustomTipChoice,
  applyServiceOrDeliveryChange,
  evaluatePizzaTip,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('pizza-tip-calculator', () => {
  it('Good / no delivery / 1000 / 2 people → tip 150, total 1150, 575 each', () => {
    assert.equal(getRecommendedTipPercentage('good', false), 15);
    assert.equal(calculateTipAmount(1000, 15), 150);
    assert.equal(calculateTotalBill(1000, 150), 1150);
    assert.equal(calculateCostPerPerson(1150, 2), 575);
    assert.equal(calculateTipPerPerson(150, 2), 75);

    const r = generatePizzaTipResult({
      people: 2,
      bill: 1000,
      currency: 'PKR',
      service: 'good',
      delivered: false,
      tipPercent: 15,
      usingCustomTip: false,
      splitEqually: true,
    });
    assert.equal(r.tipAmount, 150);
    assert.equal(r.total, 1150);
    assert.equal(r.costPerPerson, 575);
    assert.equal(r.tipPerPerson, 75);
  });

  it('delivery adds +3 pp to base service tip', () => {
    assert.equal(getRecommendedTipPercentage('good', true), 18);
    assert.equal(getRecommendedTipPercentage('excellent', true), 23);
  });

  it('custom tip is not overwritten by service change', () => {
    let input = createEmptyInput();
    input = applyCustomTipChoice(input, 'sure');
    input = { ...input, tipPercent: '25' };
    input = applyServiceOrDeliveryChange(input, { service: 'poor' });
    assert.equal(input.tipPercent, '25');
    input = applyCustomTipChoice(input, 'nah');
    assert.equal(input.tipPercent, '10');
  });

  it('evaluate default empty input', () => {
    const ok = evaluatePizzaTip(createEmptyInput());
    assert.ok(ok.result);
    assert.equal(ok.result!.recommendedPercent, 15);
    assert.equal(ok.result!.total, 1150);
  });

  it('rejects invalid people and negative bill', () => {
    const people = evaluatePizzaTip({
      ...createEmptyInput(),
      people: '0',
    });
    assert.equal(people.result, null);
    assert.ok(people.errors.people);

    const bill = evaluatePizzaTip({
      ...createEmptyInput(),
      bill: '-5',
    });
    assert.equal(bill.result, null);
    assert.ok(bill.errors.bill);
  });

  it('split off hides per-person totals', () => {
    const r = generatePizzaTipResult({
      people: 2,
      bill: 1000,
      currency: 'PKR',
      service: 'good',
      delivered: false,
      tipPercent: 15,
      usingCustomTip: false,
      splitEqually: false,
    });
    assert.equal(r.costPerPerson, null);
    assert.equal(r.tipPerPerson, null);
  });
});

{
  const example = generatePizzaTipResult({ ...WORKED_EXAMPLE.inputs });
  assert.equal(
    example.recommendedPercent,
    WORKED_EXAMPLE.outputs.recommendedPercent,
  );
  assert.equal(example.tipAmount, WORKED_EXAMPLE.outputs.tipAmount);
  assert.equal(example.total, WORKED_EXAMPLE.outputs.total);
  assert.equal(example.costPerPerson, WORKED_EXAMPLE.outputs.costPerPerson);
  assert.equal(example.tipPerPerson, WORKED_EXAMPLE.outputs.tipPerPerson);
}
