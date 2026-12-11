import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateFreightCost,
  calculateFreightDensity,
  calculatePalletVolume,
  convertLength,
  convertWeight,
  determineFreightClass,
  generateFreightClassResult,
  lengthToMeters,
  massToKg,
} from './calculation';
import { evaluateFreightClass } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('fixture 4×4×3 ft / 960 lb → class 70', () => {
  it('volume 48 ft³, density 20, class 70', () => {
    const L = lengthToMeters(4, 'ft');
    const W = lengthToMeters(4, 'ft');
    const H = lengthToMeters(3, 'ft');
    const vol = calculatePalletVolume(L, W, H);
    assert.ok(Math.abs(vol.ft3 - 48) < 1e-9);

    const weightLb = convertWeight(960, 'lb', 'lb');
    const density = calculateFreightDensity(weightLb, vol.ft3)!;
    assert.ok(Math.abs(density - 20) < 1e-9);

    const klass = determineFreightClass(density)!;
    assert.equal(klass.freightClass, 70);

    const r = generateFreightClassResult({
      lengthM: L,
      widthM: W,
      heightM: H,
      massKg: massToKg(960, 'lb'),
      ratePerCwt: null,
      currency: 'USD',
    });
    assert.ok(Math.abs(r.volumeFt3 - 48) < 1e-9);
    assert.ok(Math.abs(r.densityLbFt3 - 20) < 1e-9);
    assert.equal(r.freightClass, 70);
    assert.equal(r.totalFreightCost, null);
  });
});

describe('conversions', () => {
  it('meters ↔ feet', () => {
    assert.ok(Math.abs(convertLength(1, 'm', 'ft') - 3.280839895) < 1e-9);
    assert.ok(Math.abs(convertLength(1, 'ft', 'm') - 0.3048) < 1e-12);
  });

  it('cm ↔ in', () => {
    assert.ok(Math.abs(convertLength(2.54, 'cm', 'in') - 1) < 1e-12);
  });

  it('kg ↔ lb', () => {
    assert.ok(Math.abs(convertWeight(1, 'kg', 'lb') - 2.2046226218) < 1e-9);
  });
});

describe('cost and edges', () => {
  it('CWT cost: 960 lb @ $45/cwt → 432', () => {
    const cost = calculateFreightCost(960, 45)!;
    assert.equal(cost, 432);
  });

  it('class 50 for density ≥ 50', () => {
    assert.equal(determineFreightClass(50)!.freightClass, 50);
    assert.equal(determineFreightClass(80)!.freightClass, 50);
  });

  it('class 500 for density < 1', () => {
    assert.equal(determineFreightClass(0.5)!.freightClass, 500);
  });

  it('validation rejects zero length', () => {
    const { result, errors } = evaluateFreightClass({
      length: '0',
      width: '4',
      height: '3',
      lengthUnit: 'ft',
      widthUnit: 'ft',
      heightUnit: 'ft',
      mass: '960',
      massUnit: 'lb',
      ratePerCwt: '',
      currency: 'USD',
    });
    assert.equal(result, null);
    assert.ok(errors.length);
  });

  it('evaluate fixture through validation', () => {
    const { result, errors } = evaluateFreightClass({
      length: '4',
      width: '4',
      height: '3',
      lengthUnit: 'ft',
      widthUnit: 'ft',
      heightUnit: 'ft',
      mass: '960',
      massUnit: 'lb',
      ratePerCwt: '50',
      currency: 'USD',
    });
    assert.equal(Object.keys(errors).length, 0);
    assert.equal(result?.freightClass, 70);
    assert.equal(result?.totalFreightCost, 480);
  });
});

describe('worked example', () => {
  it('matches WORKED_EXAMPLE literals', () => {
    const r = generateFreightClassResult({
      lengthM: lengthToMeters(WORKED_EXAMPLE.inputs.lengthFt, 'ft'),
      widthM: lengthToMeters(WORKED_EXAMPLE.inputs.widthFt, 'ft'),
      heightM: lengthToMeters(WORKED_EXAMPLE.inputs.heightFt, 'ft'),
      massKg: massToKg(WORKED_EXAMPLE.inputs.massLb, 'lb'),
      ratePerCwt: WORKED_EXAMPLE.inputs.ratePerCwt,
      currency: WORKED_EXAMPLE.inputs.currency,
    });
    assert.ok(Math.abs(r.lengthM - WORKED_EXAMPLE.outputs.lengthM) < 1e-6);
    assert.ok(Math.abs(r.widthM - WORKED_EXAMPLE.outputs.widthM) < 1e-6);
    assert.ok(Math.abs(r.heightM - WORKED_EXAMPLE.outputs.heightM) < 1e-6);
    assert.ok(Math.abs(r.massKg - WORKED_EXAMPLE.outputs.massKg) < 1e-6);
    assert.ok(Math.abs(r.volumeM3 - WORKED_EXAMPLE.outputs.volumeM3) < 1e-6);
    assert.ok(Math.abs(r.volumeFt3 - WORKED_EXAMPLE.outputs.volumeFt3) < 1e-6);
    assert.equal(r.weightLb, WORKED_EXAMPLE.outputs.weightLb);
    assert.ok(Math.abs(r.densityLbFt3 - WORKED_EXAMPLE.outputs.densityLbFt3) < 1e-6);
    assert.equal(r.freightClass, WORKED_EXAMPLE.outputs.freightClass);
    assert.equal(r.densityBandLabel, WORKED_EXAMPLE.outputs.densityBandLabel);
    assert.equal(r.totalFreightCost, WORKED_EXAMPLE.outputs.totalFreightCost);
    assert.equal(r.summaryText, WORKED_EXAMPLE.outputs.summaryText);
  });
});
