import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateDogQualityOfLife,
  classifyDogQolTotal,
} from './calculation';
import type { DogQualityOfLifeInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

const all = (v: 0 | 1 | 2): DogQualityOfLifeInput => ({
  mobility: v,
  nutrition: v,
  hydration: v,
  elimination: v,
  interaction: v,
  favoriteThings: v,
});

describe('dog-quality-of-life', () => {
  it('all zeros → total 0 low band', () => {
    const r = calculateDogQualityOfLife(all(0));
    assert.equal(r.total, 0);
    assert.equal(r.band, 'low');
  });

  it('all twos → total 12 good band', () => {
    const r = calculateDogQualityOfLife(all(2));
    assert.equal(r.total, 12);
    assert.equal(r.band, 'good');
  });

  it('band edges match Omni', () => {
    assert.equal(classifyDogQolTotal(5).band, 'low');
    assert.equal(classifyDogQolTotal(6).band, 'moderate');
    assert.equal(classifyDogQolTotal(8).band, 'moderate');
    assert.equal(classifyDogQolTotal(9).band, 'good');
  });
});

const example = calculateDogQualityOfLife(WORKED_EXAMPLE.inputs);
assert.equal(example.total, WORKED_EXAMPLE.outputs.total);
assert.equal(example.band, WORKED_EXAMPLE.outputs.band);
assert.equal(example.bandLabel, WORKED_EXAMPLE.outputs.bandLabel);
assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
