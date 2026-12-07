import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateAngleCut } from './calculation';

/** Omni article: A=40 cm, C=60 cm, t=10 cm */
const A = 40;
const C = 60;
const B = Math.sqrt(C * C - A * A); // √2000
const t = 10;
const alpha = Math.acos(A / C);
const ag = t / Math.sin(alpha);
const bp = t / Math.cos(alpha);

describe('angle-cut', () => {
  it('Omni sample A=40, C=60, t=10 → α≈48.19°, C_A≈8.944, C_B≈11.180', () => {
    const r = calculateAngleCut({
      thicknessCm: t,
      dims: { A, B, ag },
      providedKeys: ['A', 'B', 'ag'],
    });
    assert.ok(Math.abs(r.alphaDeg - 48.1896851) < 0.01);
    assert.ok(Math.abs(r.betaDeg - 41.8103149) < 0.01);
    assert.ok(Math.abs(r.C - 60) < 1e-6);
    assert.ok(Math.abs(r.CA - 8.94427191) < 1e-4);
    assert.ok(Math.abs(r.CB - 11.18033989) < 1e-4);
    assert.ok(Math.abs(r.bp - 15) < 1e-4);
    assert.ok(r.c > 0);
  });

  it('A, a, B combination recovers complementary β', () => {
    const a = A - ag;
    const r = calculateAngleCut({
      thicknessCm: t,
      dims: { A, a, B },
      providedKeys: ['A', 'a', 'B'],
    });
    assert.ok(Math.abs(r.alphaDeg + r.betaDeg - 90) < 1e-6);
    assert.ok(Math.abs(r.ag - ag) < 1e-4);
  });

  it('rejects fewer than three bracing dimensions', () => {
    assert.throws(() =>
      calculateAngleCut({
        thicknessCm: t,
        dims: { A, B },
        providedKeys: ['A', 'B'],
      }),
    );
  });

  it('rejects inconsistent knee sides', () => {
    assert.throws(() =>
      calculateAngleCut({
        thicknessCm: t,
        dims: { A, ag: 20, bp: 10 },
        providedKeys: ['A', 'ag', 'bp'],
      }),
    );
  });
});
