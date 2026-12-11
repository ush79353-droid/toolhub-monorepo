import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateCatQualityOfLife,
  classifyQolTotal,
  sumQolScores,
} from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('cat-quality-of-life', () => {
  it('defaults sum to 70 excellent', () => {
    const input = createDefaultInput();
    assert.equal(sumQolScores(input), 70);
    const r = calculateCatQualityOfLife(input);
    assert.equal(r.band, 'excellent');
  });

  it('band thresholds', () => {
    assert.equal(classifyQolTotal(35).band, 'unacceptable');
    assert.equal(classifyQolTotal(36).band, 'acceptable');
    assert.equal(classifyQolTotal(69).band, 'acceptable');
    assert.equal(classifyQolTotal(70).band, 'excellent');
  });

  it('all 1s → 7 unacceptable', () => {
    const input = {
      hurt: 1,
      hunger: 1,
      hydration: 1,
      hygiene: 1,
      happiness: 1,
      mobility: 1,
      moreGoodDays: 1,
    } as const;
    const r = calculateCatQualityOfLife(input);
    assert.equal(r.total, 7);
    assert.equal(r.band, 'unacceptable');
  });
});

{
  const r = calculateCatQualityOfLife(WORKED_EXAMPLE.inputs);
  assert.equal(r.total, WORKED_EXAMPLE.outputs.total);
  assert.equal(r.band, WORKED_EXAMPLE.outputs.band);
  assert.equal(r.bandLabel, WORKED_EXAMPLE.outputs.bandLabel);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}
