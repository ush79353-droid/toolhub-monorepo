import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateCarbonEquivalent } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('Carbon equivalent', () => {
  it('Engineering Bible S355-style fixture', () => {
    const r = calculateCarbonEquivalent({
      c: 0.18,
      mn: 1.4,
      si: 0.3,
      cr: 0.05,
      mo: 0.02,
      v: 0.01,
      cu: 0.1,
      ni: 0.05,
      b: 0,
    });
    assert.equal(r.ceIiw, 0.4393);
    assert.equal(r.ceAws, 0.4893);
    assert.ok(Math.abs(r.pcm - 0.2707) < 0.0002);
    assert.ok(Math.abs(r.ceJwes - 0.4428) < 0.0002);
  });

  it('rejects negative composition', () => {
    assert.throws(() =>
      calculateCarbonEquivalent({
        c: -0.1,
        mn: 0,
        si: 0,
        cr: 0,
        mo: 0,
        v: 0,
        cu: 0,
        ni: 0,
        b: 0,
      }),
    );
  });
});

{
  const example = calculateCarbonEquivalent({ ...WORKED_EXAMPLE.inputs });
  assert.equal(example.ceAws, WORKED_EXAMPLE.outputs.ceAws);
  assert.equal(example.ceIiw, WORKED_EXAMPLE.outputs.ceIiw);
  assert.ok(Math.abs(example.ceJwes - WORKED_EXAMPLE.outputs.ceJwes) < 1e-6);
  assert.ok(Math.abs(example.pcm - WORKED_EXAMPLE.outputs.pcm) < 1e-6);
  assert.equal(
    example.interpretation,
    WORKED_EXAMPLE.outputs.interpretation,
  );
}

console.log('carbon-equivalent/calculation.test.ts: ok');
