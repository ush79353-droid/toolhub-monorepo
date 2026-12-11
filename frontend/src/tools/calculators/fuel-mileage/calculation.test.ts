import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateFuelMileage,
  convertMileage,
  fromKmPerLiter,
  KM_PER_MILE,
  LITERS_PER_IMP_GAL,
  LITERS_PER_US_GAL,
  toKmPerLiter,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateFuelMileage } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('fuel-mileage-calculator', () => {
  it('example 1 — metric 500 km / 25 L = 20 km/L', () => {
    const r = calculateFuelMileage({
      ...createEmptyInput(),
      distance: '500',
      distanceUnit: 'km',
      fuelUsed: '25',
      fuelUsedUnit: 'L',
      mileageUnit: 'km/L',
    });
    assert.ok(r);
    assert.equal(r!.kmPerLiter, 20);
    assert.equal(r!.displayMileage, 20);
  });

  it('example 2 — 300 mi / 10 US gal = 30 US mpg', () => {
    const r = calculateFuelMileage({
      ...createEmptyInput(),
      distance: '300',
      distanceUnit: 'mi',
      fuelUsed: '10',
      fuelUsedUnit: 'us-gal',
      mileageUnit: 'us-mpg',
    });
    assert.ok(r);
    assert.ok(Math.abs(r!.displayMileage - 30) < 1e-6);
  });

  it('example 3 — 300 mi / 10 Imp gal = 30 Imp mpg', () => {
    const r = calculateFuelMileage({
      ...createEmptyInput(),
      distance: '300',
      distanceUnit: 'mi',
      fuelUsed: '10',
      fuelUsedUnit: 'imp-gal',
      mileageUnit: 'imp-mpg',
    });
    assert.ok(r);
    assert.ok(Math.abs(r!.displayMileage - 30) < 1e-6);
  });

  it('example 4 — 600 km / 40 L → ~6.6667 L/100 km', () => {
    const r = calculateFuelMileage({
      ...createEmptyInput(),
      distance: '600',
      distanceUnit: 'km',
      fuelUsed: '40',
      fuelUsedUnit: 'L',
      mileageUnit: 'L/100km',
    });
    assert.ok(r);
    assert.equal(r!.kmPerLiter, 15);
    assert.ok(Math.abs(r!.displayMileage - 100 / 15) < 1e-9);
    assert.ok(Math.abs(r!.litersPer100Km - 6.6666666667) < 1e-6);
  });

  it('example 5 — 100 km / 10 L → 10 km/L ≈ 23.52 US mpg', () => {
    const r = calculateFuelMileage({
      ...createEmptyInput(),
      distance: '100',
      distanceUnit: 'km',
      fuelUsed: '10',
      fuelUsedUnit: 'L',
      mileageUnit: 'us-mpg',
    });
    assert.ok(r);
    assert.equal(r!.kmPerLiter, 10);
    const usMpg = fromKmPerLiter(10, 'us-mpg');
    assert.ok(usMpg != null);
    assert.ok(Math.abs(usMpg! - 23.5214583) < 1e-5);
    assert.ok(Math.abs(r!.displayMileage - usMpg!) < 1e-9);
  });

  it('mi/L conversion', () => {
    const r = calculateFuelMileage({
      ...createEmptyInput(),
      mileageUnit: 'mi/L',
    });
    assert.ok(r);
    // 500 km / 25 L = 20 km/L → mi/L = 20 / KM_PER_MILE
    assert.ok(Math.abs(r!.displayMileage - 20 / KM_PER_MILE) < 1e-9);
  });

  it('US vs Imperial gallons are distinct', () => {
    const us = calculateFuelMileage({
      ...createEmptyInput(),
      distance: '100',
      distanceUnit: 'km',
      fuelUsed: '1',
      fuelUsedUnit: 'us-gal',
      mileageUnit: 'km/L',
    });
    const imp = calculateFuelMileage({
      ...createEmptyInput(),
      distance: '100',
      distanceUnit: 'km',
      fuelUsed: '1',
      fuelUsedUnit: 'imp-gal',
      mileageUnit: 'km/L',
    });
    assert.ok(us && imp);
    assert.ok(Math.abs(us!.liters - LITERS_PER_US_GAL) < 1e-12);
    assert.ok(Math.abs(imp!.liters - LITERS_PER_IMP_GAL) < 1e-12);
    assert.ok(us!.kmPerLiter !== imp!.kmPerLiter);
  });

  it('mileage unit conversion preserves physical rate', () => {
    const kmL = toKmPerLiter(25, 'us-mpg');
    assert.ok(kmL != null);
    const back = convertMileage(kmL!, 'km/L', 'us-mpg');
    assert.ok(back != null);
    assert.ok(Math.abs(back! - 25) < 1e-6);
  });

  it('trip cost = liters × price/L', () => {
    const r = calculateFuelMileage({
      ...createEmptyInput(),
      fuelPrice: '2',
      fuelPriceUnit: 'per-L',
      accordionOpen: true,
    });
    assert.ok(r);
    assert.equal(r!.liters, 25);
    assert.equal(r!.tripCost, 50);
  });

  it('consumption L/100 km matches inverse', () => {
    const r = calculateFuelMileage({
      ...createEmptyInput(),
      consumptionUnit: 'L/100km',
    });
    assert.ok(r);
    assert.ok(Math.abs(r!.displayConsumption - 5) < 1e-9); // 25/500*100
  });

  it('validation rejects zero / empty / negative', () => {
    const z = evaluateFuelMileage({
      ...createEmptyInput(),
      fuelUsed: '0',
    });
    assert.ok(z.errors.fuelUsed);
    assert.equal(z.result, null);

    const empty = evaluateFuelMileage({
      ...createEmptyInput(),
      distance: '',
    });
    assert.ok(empty.errors.distance);

    const neg = evaluateFuelMileage({
      ...createEmptyInput(),
      distance: '-10',
    });
    assert.ok(neg.errors.distance);
  });

  it('default evaluate works', () => {
    const { result } = evaluateFuelMileage(createEmptyInput());
    assert.equal(result?.kmPerLiter, 20);
  });

  it('worked example matches engine', () => {
    const r = calculateFuelMileage({ ...WORKED_EXAMPLE.inputs });
    assert.ok(r);
    assert.equal(r!.distanceKm, WORKED_EXAMPLE.outputs.distanceKm);
    assert.ok(
      Math.abs(r!.distanceMi - WORKED_EXAMPLE.outputs.distanceMi) < 1e-6,
    );
    assert.equal(r!.liters, WORKED_EXAMPLE.outputs.liters);
    assert.equal(r!.kmPerLiter, WORKED_EXAMPLE.outputs.kmPerLiter);
    assert.equal(r!.displayMileage, WORKED_EXAMPLE.outputs.displayMileage);
    assert.equal(r!.litersPer100Km, WORKED_EXAMPLE.outputs.litersPer100Km);
    assert.equal(
      r!.displayConsumption,
      WORKED_EXAMPLE.outputs.displayConsumption,
    );
  });
});
