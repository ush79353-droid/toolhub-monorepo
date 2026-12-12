import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateVerticalCurve, elevationAt } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('vertical-curve', () => {
  it('PVI and EVC for BVC=100, g1=2%, g2=-2%, L=200', () => {
    const r = calculateVerticalCurve({
      elevationBvcM: 100,
      g1Percent: 2,
      g2Percent: -2,
      lengthM: 200,
    });
    // g1=0.02 → PVI = 100 + 0.02*100 = 102
    assert.equal(r.elevationPviM, 102);
    // EVC = 100 + ((0.02-0.02)/2)*200 = 100
    assert.equal(r.elevationEvcM, 100);
  });

  it('midpoint on crest curve is below PVI', () => {
    // Ex = 100 + 2 + (−0.04)×10000/(400) = 101; PVI tangent intersection is 102
    const y = elevationAt(100, 0.02, -0.02, 200, 100);
    assert.equal(y, 101);
  });

  it('rejects non-positive L', () => {
    assert.throws(() =>
      calculateVerticalCurve({
        elevationBvcM: 1,
        g1Percent: 1,
        g2Percent: 1,
        lengthM: 0,
      }),
    );
  });

  it('WORKED_EXAMPLE locked to engine', () => {
    const example = calculateVerticalCurve({ ...WORKED_EXAMPLE.inputs });
    assert.equal(
      example.elevationPviM,
      WORKED_EXAMPLE.outputs.elevationPviM,
    );
    assert.equal(
      example.elevationEvcM,
      WORKED_EXAMPLE.outputs.elevationEvcM,
    );
  });
});
