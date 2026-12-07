import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateDogQualityOfLife,
  classifyDogQolTotal,
} from './calculation';
import type { DogQualityOfLifeInput } from './types';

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
