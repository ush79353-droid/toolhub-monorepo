import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateApplicationCount,
  calculateBodySurfaceArea,
  calculateExposedBodyArea,
  calculateRequiredPackages,
  calculateSunscreen,
  calculateSunscreenPerApplication,
  convertSunscreenMassToVolume,
  toCm,
  toKg,
} from './calculation';
import { createEmptyInput, EXAMPLE_PATCH } from './types';
import { evaluateSunscreen } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('sunscreen', () => {
  it('Mosteller BSA ≈ 1.82 m² for 170 cm / 70 kg', () => {
    const bsa = calculateBodySurfaceArea(170, 70, 'adult');
    assert.ok(Math.abs(bsa - Math.sqrt((170 * 70) / 3600)) < 1e-12);
    assert.ok(Math.abs(bsa - 1.818) < 0.01);
  });

  it('full-body sunscreen ≈ 36.4 g at 2 mg/cm²', () => {
    const bsa = calculateBodySurfaceArea(170, 70, 'adult');
    const exposed = calculateExposedBodyArea(bsa, 1);
    const g = calculateSunscreenPerApplication(exposed, 2);
    assert.ok(Math.abs(g - (bsa * 10000 * 2) / 1000) < 1e-9);
  });

  it('40% coverage scales mass', () => {
    const bsa = 1.82;
    const exposed = calculateExposedBodyArea(bsa, 0.4);
    assert.ok(Math.abs(exposed - 0.728) < 1e-12);
  });

  it('mass→volume at 1 g/mL', () => {
    assert.equal(convertSunscreenMassToVolume(36.4, 1), 36.4);
  });

  it('reapplication: 5 h / 2 h → 3 applications', () => {
    assert.equal(calculateApplicationCount(5, 2), 3);
    assert.equal(calculateApplicationCount(4, 2), 2);
    assert.equal(calculateApplicationCount(0, 2), 0);
  });

  it('packages ceil(420/100) = 5', () => {
    assert.equal(calculateRequiredPackages(420, 100), 5);
  });

  it('unit conversions', () => {
    assert.ok(Math.abs(toKg(154.3236, 'lb') - 70) < 0.01);
    assert.equal(toCm(1.7, 'm'), 170);
  });

  it('evaluate example: BSA ~1.82, 3 apps/day, 7 days', () => {
    const { errors, result } = evaluateSunscreen({
      ...createEmptyInput(),
      ...EXAMPLE_PATCH,
    });
    assert.deepEqual(errors, {});
    assert.ok(result);
    assert.ok(Math.abs(result.bodySurfaceAreaM2 - 1.818) < 0.01);
    assert.equal(result.applicationsPerDay, 3);
    assert.ok(result.sunscreenPerApplicationGrams > 30);
    assert.equal(result.packagesNeeded, Math.ceil(result.totalSunscreenMl / 50 - 1e-12));
  });

  it('rejects zero weight', () => {
    const { errors, result } = evaluateSunscreen({
      ...createEmptyInput(),
      weight: '0',
    });
    assert.ok(errors.weight);
    assert.equal(result, null);
  });

  it('rejects coverage over 100%', () => {
    const { errors, result } = evaluateSunscreen({
      ...createEmptyInput(),
      bodyCoverage: 'custom',
      customExposedPercent: '120',
    });
    assert.ok(errors.customExposedPercent);
    assert.equal(result, null);
  });

  it('child uses Mosteller with same math', () => {
    const a = calculateBodySurfaceArea(120, 25, 'child');
    const b = calculateBodySurfaceArea(120, 25, 'adult');
    assert.equal(a, b);
  });

  it('family multiplies total', () => {
    const solo = evaluateSunscreen({
      ...createEmptyInput(),
      ...EXAMPLE_PATCH,
      people: '1',
    }).result!;
    const family = evaluateSunscreen({
      ...createEmptyInput(),
      ...EXAMPLE_PATCH,
      people: '4',
    }).result!;
    assert.ok(
      Math.abs(family.totalSunscreenGrams - solo.totalSunscreenGrams * 4) < 1e-6
    );
  });

  it('WORKED_EXAMPLE matches engine', () => {
    const r = calculateSunscreen({ ...WORKED_EXAMPLE.inputs });
    assert.ok(
      Math.abs(r.bodySurfaceAreaM2 - WORKED_EXAMPLE.outputs.bodySurfaceAreaM2) < 1e-6,
    );
    assert.ok(
      Math.abs(
        r.sunscreenPerApplicationGrams -
          WORKED_EXAMPLE.outputs.sunscreenPerApplicationGrams,
      ) < 1e-6,
    );
    assert.equal(r.applicationsPerDay, WORKED_EXAMPLE.outputs.applicationsPerDay);
    assert.ok(
      Math.abs(r.totalSunscreenMl - WORKED_EXAMPLE.outputs.totalSunscreenMl) < 1e-6,
    );
    assert.equal(r.packagesNeeded, WORKED_EXAMPLE.outputs.packagesNeeded);
  });
});
