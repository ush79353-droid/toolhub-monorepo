import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateGlobalPlasticPolicy } from './calculation';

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
