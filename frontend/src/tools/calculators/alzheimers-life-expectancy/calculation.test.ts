import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  ALZHEIMERS_STAGES,
  lookupAlzheimersStage,
} from './calculation';
import { validateAlzheimersInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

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

{
  const example = lookupAlzheimersStage(WORKED_EXAMPLE.inputs.stage);
  assert.ok(example);
  assert.equal(example.stage, WORKED_EXAMPLE.outputs.stage);
  assert.equal(example.stageLabel, WORKED_EXAMPLE.outputs.stageLabel);
  assert.equal(example.duration, WORKED_EXAMPLE.outputs.duration);
  assert.equal(example.lifeExpectancy, WORKED_EXAMPLE.outputs.lifeExpectancy);
}

console.log('alzheimers-life-expectancy calculation.test.ts: ok');
