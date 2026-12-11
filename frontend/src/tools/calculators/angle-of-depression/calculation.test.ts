import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateAngleOfDepression } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('angle-of-depression', () => {
  it('Omni sample 1.5 m / 3.0 m → ≈26.565°', () => {
    const r = calculateAngleOfDepression({
      verticalM: 1.5,
      horizontalM: 3,
    });
    assert.equal(r.solvedField, 'angleDeg');
    assert.ok(Math.abs(r.angleDeg - 26.56505118) < 1e-5);
  });

  it('solves vertical from horizontal and angle', () => {
    const angleDeg = (Math.atan(0.5) * 180) / Math.PI;
    const r = calculateAngleOfDepression({ horizontalM: 3, angleDeg });
    assert.equal(r.solvedField, 'verticalM');
    assert.ok(Math.abs(r.verticalM - 1.5) < 1e-6);
  });

  it('solves horizontal from vertical and angle', () => {
    const angleDeg = (Math.atan(0.5) * 180) / Math.PI;
    const r = calculateAngleOfDepression({ verticalM: 1.5, angleDeg });
    assert.equal(r.solvedField, 'horizontalM');
    assert.ok(Math.abs(r.horizontalM - 3) < 1e-6);
  });

  it('rejects non-positive horizontal', () => {
    assert.throws(() =>
      calculateAngleOfDepression({ verticalM: 1, horizontalM: 0 }),
    );
  });
});

{
  const example = calculateAngleOfDepression({
    verticalM: WORKED_EXAMPLE.inputs.verticalM,
    horizontalM: WORKED_EXAMPLE.inputs.horizontalM,
  });
  assert.equal(example.verticalM, WORKED_EXAMPLE.outputs.verticalM);
  assert.equal(example.horizontalM, WORKED_EXAMPLE.outputs.horizontalM);
  assert.ok(Math.abs(example.angleDeg - WORKED_EXAMPLE.outputs.angleDeg) < 1e-6);
  assert.equal(example.solvedField, WORKED_EXAMPLE.outputs.solvedField);
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('angle-of-depression calculation.test.ts: ok');
