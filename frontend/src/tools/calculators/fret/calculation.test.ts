import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildFretRows,
  calculateFrets,
  convertLength,
  distanceFromNut,
  fretSpacing,
  remainingLength,
  toMillimeters,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

function near(actual: number, expected: number, eps = 0.005) {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `expected ${expected}, got ${actual}`
  );
}

describe('Fret Calculator engine', () => {
  it('25.5 in reference frets 1–5, 12, 24 (table rounded)', () => {
    const L = 25.5;
    near(distanceFromNut(L, 1), 1.431);
    near(distanceFromNut(L, 2), 2.782);
    near(distanceFromNut(L, 3), 4.058);
    near(distanceFromNut(L, 5), 6.4);
    near(distanceFromNut(L, 12), 12.75, 1e-9);
    // Exact: D24 = 3L/4 = 19.125; table 19.094 is rounded/approx.
    near(distanceFromNut(L, 24), (3 * L) / 4, 1e-9);
    near(distanceFromNut(L, 24), 19.094, 0.04);
  });

  it('24 in scale: 1st, 12th, 24th', () => {
    const L = 24;
    near(distanceFromNut(L, 1), 1.347);
    near(distanceFromNut(L, 12), 12, 1e-9);
    near(distanceFromNut(L, 24), 18, 1e-9); // exact 3L/4
  });

  it('mm and cm match 25.5 in physically', () => {
    const inches = 25.5;
    const mm = toMillimeters(inches, 'in');
    near(mm, 647.7, 0.01);
    const d12in = distanceFromNut(inches, 12);
    const d12mm = distanceFromNut(mm, 12);
    near(d12mm / 25.4, d12in, 1e-9);
    const cm = convertLength(inches, 'in', 'cm');
    near(cm, 64.77, 0.01);
    near(distanceFromNut(cm, 12) / 2.54, d12in, 1e-9);
  });

  it('remaining length and spacing identities', () => {
    const L = 25.5;
    for (let n = 1; n <= 24; n++) {
      const d = distanceFromNut(L, n);
      const r = remainingLength(L, n);
      near(d + r, L, 1e-9);
      near(r, L / 2 ** (n / 12), 1e-12);
      const s = fretSpacing(L, n);
      if (n === 1) near(s, d, 1e-12);
      else near(s, d - distanceFromNut(L, n - 1), 1e-12);
    }
  });

  it('buildFretRows returns 24 dynamic rows', () => {
    const rows = buildFretRows(25.5, 'in', 24);
    assert.equal(rows.length, 24);
    near(rows[11]!.fromNut, 12.75, 1e-9);
    assert.match(rows[0]!.fromNutLabel, /in/);
  });

  it('unit conversion round-trip', () => {
    near(convertLength(25.5, 'in', 'mm'), 647.7, 0.01);
    near(convertLength(647.7, 'mm', 'in'), 25.5, 0.001);
    near(convertLength(64.77, 'cm', 'in'), 25.5, 0.001);
  });

  it('matches WORKED_EXAMPLE literals', () => {
    const r = calculateFrets(
      {
        scaleLength: WORKED_EXAMPLE.inputs.scaleLengthText,
        unit: WORKED_EXAMPLE.inputs.unit,
        fretCount: WORKED_EXAMPLE.inputs.fretCount,
      },
      WORKED_EXAMPLE.inputs.scaleLength,
    );
    assert.equal(r.scaleLength, WORKED_EXAMPLE.outputs.scaleLength);
    assert.ok(
      Math.abs(r.scaleLengthMm - WORKED_EXAMPLE.outputs.scaleLengthMm) < 1e-6,
    );
    assert.equal(r.unitLabel, WORKED_EXAMPLE.outputs.unitLabel);
    assert.equal(r.fretCount, WORKED_EXAMPLE.outputs.fretCount);
    assert.ok(
      Math.abs(r.frets[0]!.fromNut - WORKED_EXAMPLE.outputs.fret1FromNut) < 1e-6,
    );
    assert.equal(r.frets[0]!.fromNutLabel, WORKED_EXAMPLE.outputs.fret1FromNutLabel);
    assert.equal(r.frets[11]!.fromNut, WORKED_EXAMPLE.outputs.fret12FromNut);
    assert.equal(
      r.frets[11]!.fromNutLabel,
      WORKED_EXAMPLE.outputs.fret12FromNutLabel,
    );
    assert.equal(r.summaryText, WORKED_EXAMPLE.outputs.summaryText);
  });
});
