import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculatePool } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('pool', () => {
  it('rectangle 15.24×3.66 m depths 1.219–1.829 → Omni ~22442 US gal', () => {
    // 50×12 ft, 4–6 ft → 22441.57 US gal ≈ 84946 L
    const r = calculatePool({
      shape: 'rectangle',
      lengthM: 50 * 0.3048,
      widthM: 12 * 0.3048,
      depth1M: 4 * 0.3048,
      depth2M: 6 * 0.3048,
    });
    const usGal = r.volumeL / 3.785411784;
    assert.ok(Math.abs(usGal - 22441.57) < 2);
  });

  it('oval uses πLW/4', () => {
    const r = calculatePool({
      shape: 'oval',
      lengthM: 10,
      widthM: 4,
      depth1M: 1,
      depth2M: 1,
    });
    // Omni oval: V = π(L/2)(W/2)avgDepth = πLW(d1+d2)/8
    const expectedArea = (Math.PI * 10 * 4) / 4;
    assert.equal(r.areaM2, round6(expectedArea));
    assert.equal(r.volumeL, round4(expectedArea * 1000));
  });

  it('rejects non-positive depth', () => {
    assert.throws(() =>
      calculatePool({
        shape: 'rectangle',
        lengthM: 5,
        widthM: 3,
        depth1M: 0,
        depth2M: 1,
      }),
    );
  });

  it('worked example matches engine', () => {
    const example = calculatePool(WORKED_EXAMPLE.inputs);
    assert.ok(Math.abs(example.areaM2 - WORKED_EXAMPLE.outputs.areaM2) < 1e-6);
    assert.equal(example.avgDepthM, WORKED_EXAMPLE.outputs.avgDepthM);
    assert.ok(
      Math.abs(example.volumeL - WORKED_EXAMPLE.outputs.volumeL) < 1e-6,
    );
  });
});

function round4(n: number): number {
  return Math.round(n * 1e4) / 1e4;
}

function round6(n: number): number {
  return Math.round(n * 1e6) / 1e6;
}
