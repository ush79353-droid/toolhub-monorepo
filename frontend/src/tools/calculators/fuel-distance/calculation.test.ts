import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateFuelDistance,
  convertEfficiency,
  KM_PER_MILE,
  toKmPerLiter,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateFuelDistance } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('fuel-distance-calculator', () => {
  it('table fixtures', () => {
    const us = calculateFuelDistance({
      ...createEmptyInput(),
      efficiency: '25',
      efficiencyUnit: 'us-mpg',
      quantity: '10',
      quantityUnit: 'us-gal',
      distanceUnit: 'mi',
    });
    assert.ok(us);
    assert.ok(Math.abs(us!.displayDistance - 250) < 1e-6);

    const metric = calculateFuelDistance({
      ...createEmptyInput(),
      efficiency: '15',
      efficiencyUnit: 'km/L',
      quantity: '40',
      quantityUnit: 'L',
      distanceUnit: 'km',
    });
    assert.ok(metric);
    assert.equal(metric!.distanceKm, 600);

    const imp = calculateFuelDistance({
      ...createEmptyInput(),
      efficiency: '30',
      efficiencyUnit: 'imp-mpg',
      quantity: '5',
      quantityUnit: 'imp-gal',
      distanceUnit: 'mi',
    });
    assert.ok(imp);
    assert.ok(Math.abs(imp!.displayDistance - 150) < 1e-6);

    const four = calculateFuelDistance({
      ...createEmptyInput(),
      efficiency: '10',
      efficiencyUnit: 'km/L',
      quantity: '20',
      quantityUnit: 'L',
      distanceUnit: 'km',
    });
    assert.ok(four);
    assert.equal(four!.distanceKm, 200);
    assert.ok(Math.abs(four!.distanceMi - 200 / KM_PER_MILE) < 1e-9);
    assert.ok(Math.abs(four!.distanceMi - 124.274) < 0.01);
  });

  it('L/100 km efficiency', () => {
    // 10 L/100 km = 10 km/L; 20 L → 200 km
    const r = calculateFuelDistance({
      ...createEmptyInput(),
      efficiency: '10',
      efficiencyUnit: 'L/100km',
      quantity: '20',
      quantityUnit: 'L',
      distanceUnit: 'km',
    });
    assert.ok(r);
    assert.equal(r!.distanceKm, 200);
    assert.equal(toKmPerLiter(10, 'L/100km'), 10);
  });

  it('efficiency unit conversion preserves physical rate', () => {
    const kmL = toKmPerLiter(25, 'us-mpg');
    assert.ok(kmL != null);
    const back = convertEfficiency(kmL!, 'km/L', 'us-mpg');
    assert.ok(back != null);
    assert.ok(Math.abs(back! - 25) < 1e-6);
  });

  it('trip cost = liters × price/L', () => {
    const r = calculateFuelDistance({
      ...createEmptyInput(),
      fuelPrice: '2',
      fuelPriceUnit: 'per-L',
      tripOpen: true,
    });
    assert.ok(r);
    assert.equal(r!.liters, 40);
    assert.equal(r!.tripCost, 80);
  });

  it('validation rejects zero / empty', () => {
    const z = evaluateFuelDistance({
      ...createEmptyInput(),
      quantity: '0',
    });
    assert.ok(z.errors.quantity);
    assert.equal(z.result, null);

    const empty = evaluateFuelDistance({
      ...createEmptyInput(),
      efficiency: '',
    });
    assert.ok(empty.errors.efficiency);
  });

  it('default evaluate works', () => {
    const { result } = evaluateFuelDistance(createEmptyInput());
    assert.equal(result?.distanceKm, 600);
  });

  it('worked example matches engine', () => {
    const r = calculateFuelDistance({ ...WORKED_EXAMPLE.inputs });
    assert.ok(r);
    assert.ok(Math.abs(r!.liters - WORKED_EXAMPLE.outputs.liters) < 1e-6);
    assert.ok(
      Math.abs(r!.kmPerLiter - WORKED_EXAMPLE.outputs.kmPerLiter) < 1e-6,
    );
    assert.ok(
      Math.abs(r!.distanceKm - WORKED_EXAMPLE.outputs.distanceKm) < 1e-6,
    );
    assert.ok(
      Math.abs(r!.distanceMi - WORKED_EXAMPLE.outputs.distanceMi) < 1e-6,
    );
    assert.ok(
      Math.abs(r!.displayDistance - WORKED_EXAMPLE.outputs.displayDistance) <
        1e-6,
    );
  });
});
