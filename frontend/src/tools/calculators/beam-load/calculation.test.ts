import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateBeamLoad } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('Beam load reactions', () => {
  it('single midspan 10 kN on 10 m → RA=RB=5', () => {
    const result = calculateBeamLoad({
      spanM: 10,
      loads: [{ forceKn: 10, distanceM: 5 }],
    });
    assert.equal(result.raKn, 5);
    assert.equal(result.rbKn, 5);
  });

  it('load at B yields RA=0, RB=F', () => {
    const result = calculateBeamLoad({
      spanM: 8,
      loads: [{ forceKn: 12, distanceM: 8 }],
    });
    assert.equal(result.raKn, 0);
    assert.equal(result.rbKn, 12);
  });

  it('accepts upward (negative) force', () => {
    const result = calculateBeamLoad({
      spanM: 10,
      loads: [{ forceKn: -4, distanceM: 2.5 }],
    });
    assert.equal(result.rbKn, -1);
    assert.equal(result.raKn, -3);
  });
});

const worked = calculateBeamLoad({
  spanM: WORKED_EXAMPLE.inputs.spanM,
  loads: WORKED_EXAMPLE.inputs.loads.map((load) => ({ ...load })),
});
assert.equal(worked.raKn, WORKED_EXAMPLE.outputs.raKn);
assert.equal(worked.rbKn, WORKED_EXAMPLE.outputs.rbKn);
assert.equal(worked.sumForcesKn, WORKED_EXAMPLE.outputs.sumForcesKn);
