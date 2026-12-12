import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateFinalTotal,
  calculateGrossPrice,
  calculateNetPrice,
  calculateTipAmount,
  generateTipFromNetResult,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateTipFromNet } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('tip-from-net-price-calculator', () => {
  it('net $50 tax 20% tip 15% → gross 60 tip 7.50 total 67.50', () => {
    assert.equal(calculateGrossPrice(50, 20), 60);
    assert.equal(calculateTipAmount(50, 15), 7.5);
    assert.equal(calculateFinalTotal(60, 7.5), 67.5);

    const r = generateTipFromNetResult({
      netPrice: 50,
      taxPercent: 20,
      tipPercent: 15,
      currency: 'USD',
    });
    assert.equal(r.grossPrice, 60);
    assert.equal(r.tipAmount, 7.5);
    assert.equal(r.total, 67.5);
  });

  it('gross $60 tax 20% derives net $50 and same tip/total', () => {
    const net = calculateNetPrice(60, 20);
    assert.equal(net, 50);
    const tip = calculateTipAmount(net, 15);
    assert.equal(tip, 7.5);
    assert.equal(calculateFinalTotal(60, tip), 67.5);

    const ev = evaluateTipFromNet({
      ...createEmptyInput(),
      netPrice: '',
      grossPrice: '60',
      taxPercent: '20',
      tipPercent: '15',
      priceSource: 'gross',
    });
    assert.ok(ev.result);
    assert.equal(ev.result!.netPrice, 50);
    assert.equal(ev.result!.tipAmount, 7.5);
    assert.equal(ev.result!.total, 67.5);
  });

  it('gross $100 tax 20% tip 10% → net ≈83.33 tip ≈8.33 total ≈108.33', () => {
    const net = calculateNetPrice(100, 20);
    assert.ok(Math.abs(net - 100 / 1.2) < 1e-12);
    const tip = calculateTipAmount(net, 10);
    const r = generateTipFromNetResult({
      netPrice: net,
      taxPercent: 20,
      tipPercent: 10,
      currency: 'USD',
    });
    assert.equal(r.netPrice, 83.33);
    assert.equal(r.tipAmount, 8.33);
    assert.equal(r.total, 108.33);
    assert.ok(Math.abs(tip - 8.3333333333) < 1e-6);
  });

  it('zero tax: tip still on net', () => {
    const r = generateTipFromNetResult({
      netPrice: 100,
      taxPercent: 0,
      tipPercent: 10,
      currency: 'USD',
    });
    assert.equal(r.grossPrice, 100);
    assert.equal(r.tipAmount, 10);
    assert.equal(r.total, 110);
  });

  it('default fixture evaluates; negative rejected', () => {
    const ok = evaluateTipFromNet(createEmptyInput());
    assert.ok(ok.result);
    assert.equal(ok.result!.total, 67.5);

    const bad = evaluateTipFromNet({
      ...createEmptyInput(),
      netPrice: '-1',
      priceSource: 'net',
    });
    assert.equal(bad.result, null);
  });
});

{
  const r = generateTipFromNetResult(WORKED_EXAMPLE.inputs);
  assert.ok(Math.abs(r.grossPrice - WORKED_EXAMPLE.outputs.grossPrice) < 1e-6);
  assert.ok(Math.abs(r.tipAmount - WORKED_EXAMPLE.outputs.tipAmount) < 1e-6);
  assert.ok(Math.abs(r.total - WORKED_EXAMPLE.outputs.total) < 1e-6);
  assert.equal(r.grossFormatted, WORKED_EXAMPLE.outputs.grossFormatted);
  assert.equal(r.tipFormatted, WORKED_EXAMPLE.outputs.tipFormatted);
  assert.equal(r.totalFormatted, WORKED_EXAMPLE.outputs.totalFormatted);
}
