import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateFuelConsumption,
  convertDistance,
  convertFuelVolume,
  fromLitersPer100Km,
  L100_FROM_IMP_MPG,
  L100_FROM_US_MPG,
  pricePerLiter,
  toLitersPer100Km,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateFuelConsumption } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('fuel-consumption-calculator', () => {
  it('1000 km · 75 L → 7.5 L/100 km and km/L / MPG', () => {
    const input = {
      ...createEmptyInput(),
      distance: '1000',
      fuelUsed: '75',
      lastEdited: 'distance' as const,
    };
    const r = calculateFuelConsumption(input);
    assert.ok(r);
    assert.ok(Math.abs(r!.litersPer100Km - 7.5) < 1e-9);
    assert.ok(Math.abs(r!.kmPerLiter - 1000 / 75) < 1e-9);
    assert.ok(Math.abs(r!.usMpg - L100_FROM_US_MPG / 7.5) < 1e-6);
    assert.ok(Math.abs(r!.impMpg - L100_FROM_IMP_MPG / 7.5) < 1e-6);
    assert.ok(Math.abs(r!.usMpg - 31.3619) < 0.01);
    assert.ok(Math.abs(r!.impMpg - 37.664) < 0.01);
  });

  it('distance and fuel unit conversions', () => {
    assert.ok(Math.abs(convertDistance(1, 'mi', 'km') - 1.609344) < 1e-9);
    assert.equal(convertDistance(1000, 'm', 'km'), 1);
    assert.ok(
      Math.abs(convertFuelVolume(1, 'us-gal', 'L') - 3.785411784) < 1e-9
    );
    assert.ok(
      Math.abs(convertFuelVolume(1, 'imp-gal', 'L') - 4.54609) < 1e-9
    );
  });

  it('economy ↔ consumption conversions', () => {
    assert.equal(toLitersPer100Km(10, 'km/L'), 10);
    assert.equal(fromLitersPer100Km(10, 'km/L'), 10);
    const us = toLitersPer100Km(30, 'us-mpg');
    assert.ok(us != null);
    assert.ok(Math.abs(us! - L100_FROM_US_MPG / 30) < 1e-9);
  });

  it('trip cost from price per liter', () => {
    const r = calculateFuelConsumption({
      ...createEmptyInput(),
      fuelPrice: '1.5',
      fuelPriceUnit: 'per-L',
      tripOpen: true,
      lastEdited: 'distance',
    });
    assert.ok(r);
    assert.ok(r!.tripFuelLiters != null);
    assert.equal(r!.tripFuelLiters, 75);
    assert.equal(r!.tripCost, 112.5);
  });

  it('price per US gallon normalizes to per liter', () => {
    const p = pricePerLiter(3.785411784, 'per-us-gal');
    assert.ok(p != null);
    assert.ok(Math.abs(p! - 1) < 1e-9);
  });

  it('evaluate syncs economy/consumption fields', () => {
    const { result, syncedInput } = evaluateFuelConsumption(
      createEmptyInput()
    );
    assert.ok(result);
    assert.ok(Number(syncedInput.fuelConsumption) > 0);
    assert.ok(Number(syncedInput.fuelEconomy) > 0);
  });

  it('rejects negative distance', () => {
    const { errors, result } = evaluateFuelConsumption({
      ...createEmptyInput(),
      distance: '-1',
    });
    assert.ok(errors.distance);
    assert.equal(result, null);
  });

  it('direct consumption input updates economy', () => {
    const r = calculateFuelConsumption({
      ...createEmptyInput(),
      distance: '',
      fuelUsed: '',
      fuelEconomy: '',
      fuelConsumption: '7.5',
      fuelConsumptionUnit: 'L/100km',
      lastEdited: 'fuelConsumption',
    });
    assert.ok(r);
    assert.equal(r!.litersPer100Km, 7.5);
    assert.ok(Math.abs(r!.kmPerLiter - 100 / 7.5) < 1e-9);
  });

  it('matches WORKED_EXAMPLE literals', () => {
    const r = calculateFuelConsumption(WORKED_EXAMPLE.inputs);
    assert.ok(r);
    assert.equal(r!.distanceKm, WORKED_EXAMPLE.outputs.distanceKm);
    assert.equal(r!.fuelLiters, WORKED_EXAMPLE.outputs.fuelLiters);
    assert.ok(
      Math.abs(r!.kmPerLiter - WORKED_EXAMPLE.outputs.kmPerLiter) < 1e-6,
    );
    assert.ok(
      Math.abs(r!.litersPer100Km - WORKED_EXAMPLE.outputs.litersPer100Km) < 1e-6,
    );
    assert.ok(Math.abs(r!.usMpg - WORKED_EXAMPLE.outputs.usMpg) < 1e-6);
    assert.ok(Math.abs(r!.impMpg - WORKED_EXAMPLE.outputs.impMpg) < 1e-6);
    assert.equal(r!.displayDistance, WORKED_EXAMPLE.outputs.displayDistance);
    assert.equal(r!.displayFuel, WORKED_EXAMPLE.outputs.displayFuel);
    assert.ok(
      Math.abs(r!.displayEconomy - WORKED_EXAMPLE.outputs.displayEconomy) < 1e-6,
    );
    assert.ok(
      Math.abs(
        r!.displayConsumption - WORKED_EXAMPLE.outputs.displayConsumption,
      ) < 1e-6,
    );
    assert.equal(r!.tripFuelLiters, WORKED_EXAMPLE.outputs.tripFuelLiters);
    assert.equal(r!.tripCost, WORKED_EXAMPLE.outputs.tripCost);
    assert.equal(r!.pricePerLiter, WORKED_EXAMPLE.outputs.pricePerLiter);
  });
});
