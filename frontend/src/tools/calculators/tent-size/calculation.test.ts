import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateBarArea,
  calculateBuffetArea,
  calculateContingencyArea,
  calculateDanceFloorAreaFromDancers,
  calculateGuestArea,
  calculateTentSize,
  calculateTotalTentArea,
  calculateWaiterStationArea,
  convertSquareFeetToMeters,
  convertSquareMetersToFeet,
  findRecommendedTentSize,
  round2,
} from './calculation';
import { createEmptyInput, EXAMPLE_PATCH } from './types';
import { evaluateTentSize } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('tent-size', () => {
  it('guest area by seating defaults', () => {
    assert.equal(calculateGuestArea(50, 8), 400);
    assert.equal(calculateGuestArea(50, 12), 600);
    assert.equal(calculateGuestArea(50, 7), 350);
    assert.equal(calculateGuestArea(50, 15), 750);
    assert.equal(calculateGuestArea(50, 20), 1000);
    assert.equal(calculateGuestArea(50, 10), 500);
    assert.throws(() => calculateGuestArea(-1, 12));
  });

  it('service areas', () => {
    assert.equal(calculateBarArea(1, 100), 100);
    assert.equal(calculateBuffetArea(1, 100), 100);
    assert.equal(calculateWaiterStationArea(1, 20), 20);
    assert.equal(calculateBarArea(0, 100), 0);
  });

  it('dance floor and contingency', () => {
    assert.equal(calculateDanceFloorAreaFromDancers(20, 4.5), 90);
    assert.equal(calculateContingencyArea(820, 0), 0);
    assert.equal(calculateContingencyArea(800, 10), 80);
    assert.throws(() => calculateContingencyArea(100, 101));
  });

  it('worked example totals and recommendation', () => {
    const totals = calculateTotalTentArea(600, 220, 0, 0);
    assert.equal(totals.subtotalSqFt, 820);
    assert.equal(totals.totalRequiredSqFt, 820);

    const rec = findRecommendedTentSize(820);
    assert.ok(rec.recommended);
    assert.equal(rec.recommended!.label, '30 × 30 ft');
    assert.equal(rec.recommended!.areaSqFt, 900);
    assert.equal(rec.recommended!.unusedSqFt, 80);
  });

  it('exact match and oversized custom', () => {
    const exact = findRecommendedTentSize(900);
    assert.equal(exact.recommended!.label, '30 × 30 ft');
    assert.equal(exact.recommended!.unusedSqFt, 0);

    const huge = findRecommendedTentSize(100000);
    assert.equal(huge.recommended, null);
    assert.ok(huge.customSuggestionLabel);
  });

  it('unit conversions', () => {
    assert.ok(Math.abs(convertSquareFeetToMeters(1) - 0.09290304) < 1e-12);
    assert.ok(Math.abs(convertSquareMetersToFeet(1) - 10.76391041671) < 1e-9);
    const roundTrip = convertSquareMetersToFeet(convertSquareFeetToMeters(820));
    assert.ok(Math.abs(roundTrip - 820) < 1e-9);
  });

  it('evaluate example 50 banquet + services', () => {
    const input = { ...createEmptyInput(), ...EXAMPLE_PATCH };
    const { errors, result } = evaluateTentSize(input);
    assert.deepEqual(errors, {});
    assert.ok(result);
    assert.equal(result.guestAreaSqFt, 600);
    assert.equal(result.serviceAreaSqFt, 220);
    assert.equal(result.totalRequiredSqFt, 820);
    assert.equal(result.recommended!.label, '30 × 30 ft');
    assert.equal(result.recommended!.unusedSqFt, 80);
    assert.equal(round2(result.totalRequiredSqM), round2(820 * 0.09290304));
  });

  it('engine custom seating and validation rejects', () => {
    const r = calculateTentSize({
      guests: 10,
      seating: 'custom',
      areaPerGuestSqFt: 11,
      bars: 0,
      areaPerBarSqFt: 100,
      buffets: 0,
      areaPerBuffetSqFt: 100,
      waiterStations: 0,
      areaPerWaiterSqFt: 20,
      danceFloorSqFt: 0,
      stageSqFt: 0,
      djBoothSqFt: 0,
      photoBoothSqFt: 0,
      entranceSqFt: 0,
      equipmentSqFt: 0,
      customAreaSqFt: 0,
      contingencyPercent: 0,
      displayUnit: 'sqft',
    });
    assert.equal(r.guestAreaSqFt, 110);

    const bad = evaluateTentSize({
      ...createEmptyInput(),
      guests: '-5',
    });
    assert.ok(bad.errors.guests);
    assert.equal(bad.result, null);

    const frac = evaluateTentSize({
      ...createEmptyInput(),
      guests: '10.5',
    });
    assert.ok(frac.errors.guests);
  });
});

{
  const example = calculateTentSize(WORKED_EXAMPLE.inputs);
  assert.equal(example.guestAreaSqFt, WORKED_EXAMPLE.outputs.guestAreaSqFt);
  assert.equal(example.serviceAreaSqFt, WORKED_EXAMPLE.outputs.serviceAreaSqFt);
  assert.equal(example.totalRequiredSqFt, WORKED_EXAMPLE.outputs.totalRequiredSqFt);
  assert.ok(
    Math.abs(example.totalRequiredSqM - WORKED_EXAMPLE.outputs.totalRequiredSqM) < 1e-6,
  );
  assert.ok(example.recommended);
  assert.equal(example.recommended.label, WORKED_EXAMPLE.outputs.recommendedLabel);
  assert.equal(example.recommended.areaSqFt, WORKED_EXAMPLE.outputs.recommendedAreaSqFt);
  assert.equal(example.recommended.unusedSqFt, WORKED_EXAMPLE.outputs.unusedSqFt);
}

console.log('tent-size calculation.test.ts: ok');
