import assert from 'node:assert/strict';
import {
  areaToSqFt,
  calculateAcBtu,
  calculateGeneralBtu,
  convertAcAreaUnit,
  convertGeneralTempUnit,
  lengthToFeet,
  lengthToMeters,
  roundToNearestBtu,
  tempDiffToCelsius,
  wattsToBtuPerHour,
  WATTS_TO_BTU_PER_HOUR,
} from './calculation';
import { createDefaultAcInput, createDefaultGeneralInput } from './types';
import { evaluateAcBtu, evaluateGeneralBtu } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// Defaults AC: 18 m², 3 m, 2 people, all average factors
{
  const areaSqFt = areaToSqFt(18, 'sqm');
  const ceilingFt = lengthToFeet(3, 'm');
  const base = areaSqFt * 20;
  const adjusted = base * (ceilingFt / 8);
  const expectedRaw = adjusted; // factors 1, occupancy 0
  const r = calculateAcBtu({
    size: 18,
    sizeUnit: 'sqm',
    ceilingHeight: 3,
    ceilingUnit: 'm',
    people: 2,
    roomType: 'bedroom',
    insulation: 'average',
    sunExposure: 'average',
    climate: 'moderate',
  });
  assert.equal(r.rawBtu, Math.round(expectedRaw));
  assert.equal(r.estimatedBtuPerHour, roundToNearestBtu(expectedRaw));
  assert.equal(r.occupancyBtu, 0);
}

// Occupancy + kitchen + hot climate
{
  const r = calculateAcBtu({
    size: 200,
    sizeUnit: 'sqft',
    ceilingHeight: 8,
    ceilingUnit: 'ft',
    people: 4,
    roomType: 'kitchen',
    insulation: 'poor',
    sunExposure: 'high',
    climate: 'very-hot',
  });
  // base 4000, height 1, occ 1200, factors 1.15*1.1*1.2*1.2
  const adjusted = 4000;
  const factors = 1.15 * 1.1 * 1.2 * 1.2;
  const raw = adjusted * factors + 1200;
  assert.equal(r.rawBtu, Math.round(raw));
  assert.equal(r.estimatedBtuPerHour, roundToNearestBtu(raw));
  assert.equal(r.occupancyBtu, 1200);
}

// Unit conversion preserves area
{
  const input = { ...createDefaultAcInput(), size: '18', sizeUnit: 'sqm' as const };
  const converted = convertAcAreaUnit(input, 'sqft');
  assert.equal(converted.sizeUnit, 'sqft');
  const back = convertAcAreaUnit(converted, 'sqm');
  assert.ok(Math.abs(Number(back.size) - 18) < 0.01);
}

// General defaults: 5×5×3 m, normal, 25°C
{
  const volume = 5 * 5 * 3;
  const watts = volume * 25 * 1.2;
  const rawBtu = watts * WATTS_TO_BTU_PER_HOUR;
  const r = calculateGeneralBtu({
    width: 5,
    length: 5,
    ceilingHeight: 3,
    lengthUnit: 'm',
    insulation: 'normal',
    tempDiff: 25,
    tempUnit: 'c',
  });
  assert.equal(r.volumeM3, 75);
  assert.equal(r.watts, Math.round(watts * 10) / 10);
  assert.equal(r.rawBtuPerHour, Math.round(rawBtu));
  assert.equal(r.estimatedBtuPerHour, roundToNearestBtu(rawBtu));
}

// Fahrenheit ΔT conversion
{
  const r = calculateGeneralBtu({
    width: 10,
    length: 10,
    ceilingHeight: 8,
    lengthUnit: 'ft',
    insulation: 'good',
    tempDiff: 18,
    tempUnit: 'f',
  });
  const w = lengthToMeters(10, 'ft');
  const l = lengthToMeters(10, 'ft');
  const h = lengthToMeters(8, 'ft');
  const vol = w * l * h;
  const dTc = tempDiffToCelsius(18, 'f');
  const watts = vol * dTc * 0.9;
  assert.ok(Math.abs(r.tempDiffC - dTc) < 0.001);
  assert.ok(Math.abs(r.watts - Math.round(watts * 10) / 10) < 0.05);
}

{
  const input = {
    ...createDefaultGeneralInput(),
    tempDiff: '25',
    tempUnit: 'c' as const,
  };
  const f = convertGeneralTempUnit(input, 'f');
  assert.equal(f.tempUnit, 'f');
  assert.ok(Math.abs(Number(f.tempDiff) - 45) < 0.01);
}

assert.equal(wattsToBtuPerHour(1000), 1000 * WATTS_TO_BTU_PER_HOUR);
assert.equal(roundToNearestBtu(4767), 5000);
assert.equal(roundToNearestBtu(5200), 5000);
assert.equal(roundToNearestBtu(5500), 5500);

// Validation
{
  const bad = evaluateAcBtu({
    ...createDefaultAcInput(),
    size: '0',
  });
  assert.ok(bad.errors.acSize);
  assert.equal(bad.result, null);

  const people0 = evaluateAcBtu({
    ...createDefaultAcInput(),
    people: '0',
  });
  assert.ok(people0.errors.acPeople);

  const neg = evaluateGeneralBtu({
    ...createDefaultGeneralInput(),
    tempDiff: '-5',
  });
  assert.ok(neg.errors.genTempDiff);

  const ok = evaluateAcBtu(createDefaultAcInput());
  assert.ok(ok.result);
  assert.equal(ok.incomplete, false);
}

{
  const worked = calculateAcBtu(WORKED_EXAMPLE.inputs);
  assert.ok(
    Math.abs(worked.areaSqFt - WORKED_EXAMPLE.outputs.areaSqFt) < 1e-6,
  );
  assert.ok(
    Math.abs(worked.ceilingFt - WORKED_EXAMPLE.outputs.ceilingFt) < 1e-6,
  );
  assert.equal(worked.people, WORKED_EXAMPLE.outputs.people);
  assert.equal(worked.roomType, WORKED_EXAMPLE.outputs.roomType);
  assert.equal(worked.insulation, WORKED_EXAMPLE.outputs.insulation);
  assert.equal(worked.sunExposure, WORKED_EXAMPLE.outputs.sunExposure);
  assert.equal(worked.climate, WORKED_EXAMPLE.outputs.climate);
  assert.equal(worked.baseBtu, WORKED_EXAMPLE.outputs.baseBtu);
  assert.ok(
    Math.abs(worked.heightFactor - WORKED_EXAMPLE.outputs.heightFactor) < 1e-6,
  );
  assert.equal(worked.adjustedBaseBtu, WORKED_EXAMPLE.outputs.adjustedBaseBtu);
  assert.equal(worked.occupancyBtu, WORKED_EXAMPLE.outputs.occupancyBtu);
  assert.equal(worked.insulationFactor, WORKED_EXAMPLE.outputs.insulationFactor);
  assert.equal(worked.sunFactor, WORKED_EXAMPLE.outputs.sunFactor);
  assert.equal(worked.climateFactor, WORKED_EXAMPLE.outputs.climateFactor);
  assert.equal(worked.roomTypeFactor, WORKED_EXAMPLE.outputs.roomTypeFactor);
  assert.equal(worked.rawBtu, WORKED_EXAMPLE.outputs.rawBtu);
  assert.equal(
    worked.estimatedBtuPerHour,
    WORKED_EXAMPLE.outputs.estimatedBtuPerHour,
  );
  assert.equal(worked.summaryText, WORKED_EXAMPLE.outputs.summaryText);
  assert.equal(worked.explanation, WORKED_EXAMPLE.outputs.explanation);
}

console.log('btu calculation.test.ts: ok');
