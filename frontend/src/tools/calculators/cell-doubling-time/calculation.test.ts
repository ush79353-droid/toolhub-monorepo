import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateCellDoublingTime } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('cell-doubling-time', () => {
  it('Omni fixture: 10400→27600 in 72 h → Td≈51.11 h, r≈0.01356', () => {
    const r = calculateCellDoublingTime({
      n0: 10400,
      nt: 27600,
      timeHours: 72,
    });
    // Independent: ln(27600/10400)/72 and ln(2)/r
    const expectedR = Math.log(27600 / 10400) / 72;
    const expectedTd = Math.LN2 / expectedR;
    assert.ok(Math.abs(r.growthRate - expectedR) < 1e-9);
    assert.ok(r.doublingHours != null);
    assert.ok(Math.abs(r.doublingHours! - expectedTd) < 1e-6);
    // Omni page shows ≈51.11 h / 0.01356 /hr; exact continuous math ≈51.13 h.
    assert.ok(Math.abs(r.doublingHours! - 51.13) < 0.02);
    assert.ok(Math.abs(r.growthRate - 0.01356) < 5e-5);
  });

  it('N0=100, Nt=200, t=5 h → Td=5', () => {
    const r = calculateCellDoublingTime({
      n0: 100,
      nt: 200,
      timeHours: 5,
    });
    assert.ok(r.doublingHours != null);
    assert.ok(Math.abs(r.doublingHours! - 5) < 1e-6);
  });

  it('solve Nt from N0, r, t', () => {
    const rate = Math.LN2 / 2;
    const r = calculateCellDoublingTime({
      n0: 100,
      growthRate: rate,
      timeHours: 10,
    });
    assert.ok(Math.abs(r.nt - 3200) < 1e-4);
    assert.ok(r.doublingHours != null);
    assert.ok(Math.abs(r.doublingHours! - 2) < 1e-6);
  });

  it('decline → null doubling time', () => {
    const r = calculateCellDoublingTime({
      n0: 1000,
      nt: 250,
      timeHours: 4,
    });
    assert.ok(r.growthRate < 0);
    assert.equal(r.doublingHours, null);
  });

  it('WORKED_EXAMPLE matches engine', () => {
    const r = calculateCellDoublingTime({ ...WORKED_EXAMPLE.inputs });
    assert.equal(r.n0, WORKED_EXAMPLE.outputs.n0);
    assert.equal(r.nt, WORKED_EXAMPLE.outputs.nt);
    assert.equal(r.timeHours, WORKED_EXAMPLE.outputs.timeHours);
    assert.ok(Math.abs(r.growthRate - WORKED_EXAMPLE.outputs.growthRate) < 1e-6);
    assert.ok(r.doublingHours != null);
    assert.ok(
      Math.abs(r.doublingHours! - WORKED_EXAMPLE.outputs.doublingHours) < 1e-6,
    );
  });
});
