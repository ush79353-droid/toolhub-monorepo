import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateGlobalPlasticPolicy } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateGlobalPlasticPolicy', () => {
  it('Global + ban 60% cuts waste and CO2 by 60%', () => {
    const r = calculateGlobalPlasticPolicy({
      regionId: 'global',
      policyId: 'ban',
      customCutPercent: '',
      useCustom: false,
    });
    // 81.9+169+145.5+173 = 569.4
    assert.equal(r.wasteGeneratedMt, 569.4);
    assert.equal(r.wasteCutMt, 341.6);
    assert.equal(r.wasteAfterMt, 227.8);
    assert.equal(r.baselineCo2Mt, 427.1);
    assert.equal(r.co2AvoidedMt, 256.2);
    assert.equal(r.oceanTonnesAvoided, 3_660_000);
  });

  it('requires region', () => {
    assert.throws(() =>
      calculateGlobalPlasticPolicy({
        regionId: '',
        policyId: 'ban',
        customCutPercent: '',
        useCustom: false,
      }),
    );
  });
});

{
  const r = calculateGlobalPlasticPolicy(WORKED_EXAMPLE.inputs);
  assert.ok(
    Math.abs(r.wasteGeneratedMt - WORKED_EXAMPLE.outputs.wasteGeneratedMt) <
      1e-6,
  );
  assert.ok(Math.abs(r.wasteCutMt - WORKED_EXAMPLE.outputs.wasteCutMt) < 1e-6);
  assert.ok(
    Math.abs(r.wasteAfterMt - WORKED_EXAMPLE.outputs.wasteAfterMt) < 1e-6,
  );
  assert.ok(
    Math.abs(r.baselineCo2Mt - WORKED_EXAMPLE.outputs.baselineCo2Mt) < 1e-6,
  );
  assert.ok(
    Math.abs(r.co2AvoidedMt - WORKED_EXAMPLE.outputs.co2AvoidedMt) < 1e-6,
  );
  assert.equal(r.oceanTonnesAvoided, WORKED_EXAMPLE.outputs.oceanTonnesAvoided);
}

console.log('global-plastic-policy calculation.test.ts: ok');
