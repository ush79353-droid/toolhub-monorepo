import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateLogReduction } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('log reduction', () => {
  it('defaults 1×10^7 → 1×10^5 = 2-log / 99%', () => {
    const r = calculateLogReduction({
      initialMantissa: 1,
      initialExponent: 7,
      finalMantissa: 1,
      finalExponent: 5,
    });
    assert.equal(r.logReduction, 2);
    assert.equal(r.percentageReduction, 99);
  });

  it('1-log → 90%', () => {
    const r = calculateLogReduction({
      initialMantissa: 1,
      initialExponent: 6,
      finalMantissa: 1,
      finalExponent: 5,
    });
    assert.equal(r.logReduction, 1);
    assert.equal(r.percentageReduction, 90);
  });

  it('rejects final > initial', () => {
    assert.throws(() =>
      calculateLogReduction({
        initialMantissa: 1,
        initialExponent: 5,
        finalMantissa: 1,
        finalExponent: 6,
      }),
    );
  });

});

{
  const r = calculateLogReduction({ ...WORKED_EXAMPLE.inputs });
  assert.equal(r.initialCfu, WORKED_EXAMPLE.outputs.initialCfu);
  assert.equal(r.finalCfu, WORKED_EXAMPLE.outputs.finalCfu);
  assert.equal(r.logReduction, WORKED_EXAMPLE.outputs.logReduction);
  assert.equal(r.percentageReduction, WORKED_EXAMPLE.outputs.percentageReduction);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('log-reduction/calculation.test.ts: ok');
