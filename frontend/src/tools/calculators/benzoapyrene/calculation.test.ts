import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateBenzoapyrene } from './calculation';
import { createDefaultInput } from './types';

describe('calculateBenzoapyrene', () => {
  it('Cracow defaults → ~36160 ng/yr and ~2434 cig-eq/yr', () => {
    const r = calculateBenzoapyrene(createDefaultInput());
    assert.equal(r.bapInhaledNgYear, 36160);
    assert.equal(r.mainstreamNgPerCigarette, 14.86);
    assert.equal(r.cigaretteEquivalencePerYear, 2434);
  });

  it('rejects outdoor time > 24 h', () => {
    assert.throws(
      () =>
        calculateBenzoapyrene({
          ...createDefaultInput(),
          timeOutdoorsHrs: '25',
        }),
      /24/,
    );
  });
});
