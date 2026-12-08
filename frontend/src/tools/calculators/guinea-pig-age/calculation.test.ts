import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { guineaPigYearsToHuman } from './calculation';

describe('guinea-pig-age', () => {
  it('Omni get_age piecewise', () => {
    assert.equal(guineaPigYearsToHuman(0), 0);
    assert.equal(guineaPigYearsToHuman(1), 14); // 1*6+8
    assert.equal(guineaPigYearsToHuman(2), 20); // 2*6+8
    assert.equal(guineaPigYearsToHuman(5), 29); // 5*3+14
    assert.equal(guineaPigYearsToHuman(20), 60); // 20*2+20
  });
});
