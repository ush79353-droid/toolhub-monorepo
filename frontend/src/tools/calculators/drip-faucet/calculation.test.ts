import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDripFaucet, toMinutes } from './calculation';
import { createDefaultInput, ML_PER_BATH, ML_PER_DRIP } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateDripFaucet', () => {
  it('1 drip/min × 1 month × 1 faucet → Omni volume and baths', () => {
    const minutes = toMinutes(1, 'mos');
    const drips = minutes; // 1 dpm
    const ml = drips * ML_PER_DRIP;
    const r = calculateDripFaucet(createDefaultInput());
    assert.equal(r.dripCount, Math.round(drips));
    assert.equal(r.wastedWaterL, Math.round((ml / 1000) * 10000) / 10000);
    assert.equal(r.potentialBaths, Math.round((ml / ML_PER_BATH) * 10) / 10);
  });

  it('independent: 20 dpm for 1 day → 28800 drips, 7.2 L', () => {
    const r = calculateDripFaucet({
      faucetCount: '1',
      dripsPerMinute: '20',
      timeValue: '1',
      timeUnit: 'days',
    });
    assert.equal(r.dripCount, 28800);
    assert.equal(r.wastedWaterL, 7.2);
    assert.equal(r.potentialBaths, 0);
  });
});

{
  const r = calculateDripFaucet(WORKED_EXAMPLE.inputs);
  assert.equal(r.dripCount, WORKED_EXAMPLE.outputs.dripCount);
  assert.ok(Math.abs(r.wastedWaterL - WORKED_EXAMPLE.outputs.wastedWaterL) < 1e-6);
  assert.ok(Math.abs(r.potentialBaths - WORKED_EXAMPLE.outputs.potentialBaths) < 1e-6);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}
