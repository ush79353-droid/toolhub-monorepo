import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateLigation } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('ligation', () => {
  it('insert mass at 3:1', () => {
    // 50 * (1/3) * 3 = 50
    const r = calculateLigation({
      insertLengthKb: 1,
      vectorLengthKb: 3,
      vectorMassNg: 50,
      ratio: 3,
    });
    assert.equal(r.insertMassNg, 50);
  });

  it('rejects zero vector length', () => {
    assert.throws(() =>
      calculateLigation({
        insertLengthKb: 1,
        vectorLengthKb: 0,
        vectorMassNg: 50,
        ratio: 3,
      }),
    );
  });

  it('worked example locked to WORKED_EXAMPLE', () => {
    const r = calculateLigation(WORKED_EXAMPLE.inputs);
    assert.equal(r.insertMassNg, WORKED_EXAMPLE.outputs.insertMassNg);
  });
});
