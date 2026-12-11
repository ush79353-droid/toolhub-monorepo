import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildEnergyResult,
  calculateEnergyRatio,
  calculateMomentMagnitude,
  calculateSeismicEnergyJoules,
  calculateSeismicMoment,
  convertEnergyFromJoules,
  formatScientific,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateEarthquake } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('earthquake-calculator', () => {
  it('M 6.0 → E = 10^13.8 J', () => {
    const e = calculateSeismicEnergyJoules(6);
    assert.ok(Math.abs(e - 10 ** 13.8) / e < 1e-12);
  });

  it('M 5 vs M 6 energy ratio ≈ 31.62', () => {
    const r = calculateEnergyRatio(5, 6);
    assert.ok(Math.abs(r - 10 ** 1.5) < 1e-10);
    assert.ok(Math.abs(r - 31.6227766) < 1e-5);
  });

  it('Mw from M₀ = 10^19.1 → Mw 6.666… (log identity)', () => {
    // Mw = (2/3)(log10(M0)-9.1); pick M0 so log10(M0)=19.1 → Mw=20/3≈6.667
    const m0 = 10 ** 19.1;
    const mw = calculateMomentMagnitude(m0);
    assert.ok(Math.abs(mw - 20 / 3) < 1e-10);
  });

  it('M₀ = μ A D with μ=30 GPa, A=100 km², D=1 m', () => {
    const m0 = calculateSeismicMoment(30e9, 100e6, 1);
    assert.equal(m0, 3e18);
    const mw = calculateMomentMagnitude(m0);
    assert.ok(Math.abs(mw - (2 / 3) * (Math.log10(3e18) - 9.1)) < 1e-12);
  });

  it('energy unit conversion TJ', () => {
    const e = calculateSeismicEnergyJoules(6);
    const tj = convertEnergyFromJoules(e, 'TJ');
    assert.ok(Math.abs(tj - e / 1e12) < 1e-9);
  });

  it('default fixture evaluates energy, compare, and moment', () => {
    const ev = evaluateEarthquake(createEmptyInput());
    assert.ok(ev.result?.energy);
    assert.ok(Math.abs(ev.result!.energy!.energyJoules - 10 ** 13.8) / 10 ** 13.8 < 1e-10);
    assert.ok(ev.result?.compare);
    assert.ok(Math.abs(ev.result!.compare!.energyRatio - 10 ** 1.5) < 1e-8);
    assert.ok(ev.result?.moment);
    assert.equal(ev.result!.moment!.seismicMomentNm, 3e18);
  });

  it('rejects non-positive moment and invalid magnitude text', () => {
    assert.throws(() => calculateMomentMagnitude(0));
    const bad = evaluateEarthquake({
      ...createEmptyInput(),
      magnitude: 'abc',
      magnitude1: '',
      magnitude2: '',
      shearModulus: '',
      ruptureArea: '',
      averageSlip: '',
    });
    assert.equal(bad.result, null);
    assert.ok(bad.errors.magnitude);
  });

  it('formatScientific handles large energy', () => {
    const s = formatScientific(10 ** 13.8);
    assert.ok(/e[+-]?\d+/i.test(s));
  });
});

{
  const r = buildEnergyResult(
    WORKED_EXAMPLE.inputs.magnitude,
    WORKED_EXAMPLE.inputs.energyUnit,
  );
  assert.equal(r.magnitude, WORKED_EXAMPLE.outputs.magnitude);
  assert.ok(
    Math.abs(r.energyJoules - WORKED_EXAMPLE.outputs.energyJoules) < 1e-6,
  );
  assert.ok(
    Math.abs(
      r.energyInSelectedUnit - WORKED_EXAMPLE.outputs.energyInSelectedUnit,
    ) < 1e-6,
  );
  assert.equal(r.energyUnit, WORKED_EXAMPLE.outputs.energyUnit);
  assert.equal(r.energyFormatted, WORKED_EXAMPLE.outputs.energyFormatted);
}