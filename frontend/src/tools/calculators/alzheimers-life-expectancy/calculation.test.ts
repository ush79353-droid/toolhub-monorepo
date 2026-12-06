import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  ALZHEIMERS_STAGES,
  lookupAlzheimersStage,
} from './calculation';
import { validateAlzheimersInput } from './validation';

describe('Alzheimer GDS lookup', () => {
  it('maps stage 1 to not applicable', () => {
    const r = lookupAlzheimersStage('1');
    assert.ok(r);
    assert.equal(r!.duration, 'Not applicable');
    assert.equal(r!.lifeExpectancy, 'Not applicable');
  });

  it('covers all seven stages with deterministic strings', () => {
    assert.equal(ALZHEIMERS_STAGES.length, 7);
    for (const row of ALZHEIMERS_STAGES) {
      const r = lookupAlzheimersStage(row.stage);
      assert.ok(r);
      assert.equal(r!.duration, row.duration);
      assert.equal(r!.lifeExpectancy, row.lifeExpectancy);
    }
  });

  it('stage 7 uses prompt LE ≤2.5 years wording', () => {
    const r = lookupAlzheimersStage('7');
    assert.ok(r);
    assert.equal(r!.lifeExpectancy, '2.5 years or less');
  });
});

describe('Alzheimer validation', () => {
  it('default stage 1 validates', () => {
    const v = validateAlzheimersInput({ stage: '1' });
    assert.equal(v.isValid, true);
    assert.equal(v.result?.duration, 'Not applicable');
  });
});
