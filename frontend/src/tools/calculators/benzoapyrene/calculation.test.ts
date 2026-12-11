import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateBenzoapyrene } from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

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

  it('locks WORKED_EXAMPLE to calculation.ts', () => {
    const worked = calculateBenzoapyrene({ ...WORKED_EXAMPLE.inputs });
    assert.equal(
      worked.bapInhaledNgYear,
      WORKED_EXAMPLE.outputs.bapInhaledNgYear,
    );
    assert.ok(
      Math.abs(
        worked.mainstreamNgPerCigarette -
          WORKED_EXAMPLE.outputs.mainstreamNgPerCigarette,
      ) < 1e-6,
    );
    assert.equal(
      worked.cigaretteEquivalencePerYear,
      WORKED_EXAMPLE.outputs.cigaretteEquivalencePerYear,
    );
    assert.ok(
      Math.abs(worked.indoorsBapNgM3 - WORKED_EXAMPLE.outputs.indoorsBapNgM3) <
        1e-6,
    );
  });
});
