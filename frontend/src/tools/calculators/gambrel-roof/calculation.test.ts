import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateGambrelHalfCircle,
  calculateGambrelHalfCircleFromLower,
  calculateGambrelTwoPitch,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('gambrel roof', () => {
  it('half-circle classic 22.5° / 67.5° on W=20 L=40', () => {
    const r = calculateGambrelHalfCircle({
      lengthM: 40,
      widthM: 20,
      upperAngleDeg: 22.5,
    });
    assert.equal(r.heightM, 10);
    assert.ok(Math.abs(r.lowerAngleDeg - 67.5) < 1e-9);
    assert.ok(Math.abs(r.upperRunM - 7.071068) < 1e-5);
    assert.ok(Math.abs(r.lowerRunM - 2.928932) < 1e-5);
    assert.ok(Math.abs(r.upperRiseM - 2.928932) < 1e-5);
    assert.ok(Math.abs(r.lowerRiseM - 7.071068) < 1e-5);
    assert.ok(Math.abs(r.upperRafterM - 7.653669) < 1e-5);
    assert.ok(Math.abs(r.lowerRafterM - 7.653669) < 1e-5);
    // Omni At = 2*((L)(R2)+(L)(R1+e))
    assert.ok(Math.abs(r.totalAreaM2 - 1224.587) < 0.01);
    // Omni attic prism
    assert.ok(Math.abs(r.atticVolumeM3 - 5656.854) < 0.05);
  });

  it('half-circle from lower angle matches upper', () => {
    const r = calculateGambrelHalfCircleFromLower({
      lengthM: 40,
      widthM: 20,
      lowerAngleDeg: 67.5,
    });
    assert.ok(Math.abs(r.upperAngleDeg - 22.5) < 1e-9);
  });

  it('two-pitch Omni FAQ W=5 H path θ=70 x1=1', () => {
    const r = calculateGambrelTwoPitch({
      lengthM: 10,
      widthM: 5,
      upperAngleDeg: 9.556,
      lowerAngleDeg: 70,
      lowerRunM: 1,
    });
    assert.ok(Math.abs(r.lowerRiseM - 2.7475) < 1e-3);
    assert.ok(Math.abs(r.upperRunM - 1.5) < 1e-9);
    assert.ok(Math.abs(r.upperRiseM - 0.2525) < 1e-3);
    assert.ok(Math.abs(r.heightM - 3) < 1e-2);
  });

  it('rejects non-gambrel upper>=lower', () => {
    assert.throws(() =>
      calculateGambrelTwoPitch({
        lengthM: 10,
        widthM: 8,
        upperAngleDeg: 40,
        lowerAngleDeg: 30,
        lowerRunM: 1,
      }),
    );
  });

  it('overhangs increase area and R1t', () => {
    const base = calculateGambrelHalfCircle({
      lengthM: 40,
      widthM: 20,
      upperAngleDeg: 22.5,
    });
    const withOh = calculateGambrelHalfCircle({
      lengthM: 40,
      widthM: 20,
      eavesM: 0.5,
      gableM: 0.25,
      upperAngleDeg: 22.5,
    });
    assert.ok(withOh.totalAreaM2 > base.totalAreaM2);
    assert.ok(
      Math.abs(withOh.lowerRafterTotalM - (withOh.lowerRafterM + 0.5)) < 1e-9,
    );
  });
});

{
  const example = calculateGambrelHalfCircle({ ...WORKED_EXAMPLE.inputs });
  assert.equal(example.heightM, WORKED_EXAMPLE.outputs.heightM);
  assert.ok(Math.abs(example.lowerAngleDeg - WORKED_EXAMPLE.outputs.lowerAngleDeg) < 1e-6);
  assert.ok(Math.abs(example.upperRunM - WORKED_EXAMPLE.outputs.upperRunM) < 1e-6);
  assert.ok(Math.abs(example.upperRiseM - WORKED_EXAMPLE.outputs.upperRiseM) < 1e-6);
  assert.ok(Math.abs(example.lowerRunM - WORKED_EXAMPLE.outputs.lowerRunM) < 1e-6);
  assert.ok(Math.abs(example.lowerRiseM - WORKED_EXAMPLE.outputs.lowerRiseM) < 1e-6);
  assert.ok(Math.abs(example.upperRafterM - WORKED_EXAMPLE.outputs.upperRafterM) < 1e-6);
  assert.ok(Math.abs(example.lowerRafterM - WORKED_EXAMPLE.outputs.lowerRafterM) < 1e-6);
  assert.ok(Math.abs(example.totalAreaM2 - WORKED_EXAMPLE.outputs.totalAreaM2) < 1e-6);
  assert.ok(Math.abs(example.atticVolumeM3 - WORKED_EXAMPLE.outputs.atticVolumeM3) < 1e-6);
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('gambrel-roof calculation.test.ts: ok');
