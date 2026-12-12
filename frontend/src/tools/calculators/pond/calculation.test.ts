import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculatePond } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('pond', () => {
  it('rectangle 4×3×0.6 m with 0.5 m overlap', () => {
    const r = calculatePond({
      shape: 'rectangle',
      lengthM: 4,
      widthM: 3,
      depthM: 0.6,
      overlapM: 0.5,
    });
    assert.equal(r.pondAreaM2, 12);
    assert.equal(r.volumeL, 7200);
    // liner = 4+2(0.6+0.5)=6.2 ; 3+2(1.1)=5.2
    assert.equal(r.linerLengthM, 6.2);
    assert.equal(r.linerWidthM, 5.2);
    assert.ok(Math.abs(r.linerAreaM2 - 32.24) < 1e-9);
  });

  it('Omni FAQ circle diameter 2 m depth 0.6 m', () => {
    const r = calculatePond({
      shape: 'circle',
      diameterM: 2,
      depthM: 0.6,
      overlapM: 0.5,
    });
    assert.ok(Math.abs(r.pondAreaM2 - Math.round(Math.PI * 1e6) / 1e6) < 1e-12);
    assert.ok(Math.abs(r.volumeL - Math.round(Math.PI * 0.6 * 1000 * 1e4) / 1e4) < 1e-9);
  });

  it('rejects negative overlap', () => {
    assert.throws(() =>
      calculatePond({
        shape: 'rectangle',
        lengthM: 2,
        widthM: 2,
        depthM: 1,
        overlapM: -0.1,
      }),
    );
  });

  it('worked example matches engine', () => {
    const example = calculatePond(WORKED_EXAMPLE.inputs);
    assert.equal(example.pondAreaM2, WORKED_EXAMPLE.outputs.pondAreaM2);
    assert.equal(example.volumeL, WORKED_EXAMPLE.outputs.volumeL);
    assert.equal(example.linerLengthM, WORKED_EXAMPLE.outputs.linerLengthM);
    assert.equal(example.linerWidthM, WORKED_EXAMPLE.outputs.linerWidthM);
    assert.ok(
      Math.abs(example.linerAreaM2 - WORKED_EXAMPLE.outputs.linerAreaM2) < 1e-6,
    );
  });
});
