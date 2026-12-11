import assert from 'node:assert/strict';
import {
  applyTabChange,
  calculateGasMileage,
  convertDistance,
  convertFuelVolume,
  imperialMpgToL100,
  l100ToUsMpg,
  usMpgToImperialMpg,
  usMpgToL100,
} from './calculation';
import { evaluateGasMileage } from './validation';
import { createBlankInput, createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function nearly(a: number, b: number, eps = 1e-6) {
  assert.ok(Math.abs(a - b) <= eps, `${a} ≈ ${b}`);
}

// TEST 1 — Metric: 18900−18300=600 km, 50 L → 8.333… L/100km
{
  const r = calculateGasMileage({
    tab: 'metric',
    currentOdometer: 18900,
    previousOdometer: 18300,
    distanceUnit: 'km',
    fuelAdded: 50,
    fuelUnit: 'L',
    fuelPrice: 1,
  });
  nearly(r.distance, 600);
  nearly(r.litersPer100Km, (50 / 600) * 100);
  nearly(r.primaryValue, (50 / 600) * 100);
  nearly(r.fuelCost!, 50);
}

// TEST 2 — US: 12000−11700=300 mi, 10 US gal → 30 MPG
{
  const r = calculateGasMileage({
    tab: 'us',
    currentOdometer: 12000,
    previousOdometer: 11700,
    distanceUnit: 'mi',
    fuelAdded: 10,
    fuelUnit: 'us_gal',
  });
  nearly(r.distance, 300);
  nearly(r.usMpg, 30);
  nearly(r.primaryValue, 30);
}

// TEST 3 — Fuel cost already covered in metric example

// TEST 4 — Distance conversions
{
  nearly(convertDistance(1, 'mi', 'km'), 1.609344);
  nearly(convertDistance(1.609344, 'km', 'mi'), 1);
}

// TEST 5 — Fuel volume conversions
{
  nearly(convertFuelVolume(1, 'us_gal', 'L'), 3.785411784);
  nearly(convertFuelVolume(1, 'imp_gal', 'L'), 4.54609);
  nearly(convertFuelVolume(3.785411784, 'L', 'us_gal'), 1);
}

// TEST 6 — Fuel economy conversions
{
  nearly(usMpgToL100(30), 235.214583 / 30);
  nearly(l100ToUsMpg(235.214583 / 30), 30);
  nearly(usMpgToImperialMpg(30), 30 / 1.20095);
  nearly(imperialMpgToL100(30 / 1.20095), 282.480936 / (30 / 1.20095), 1e-4);
}

// TEST 7 — Unit equivalence across tabs
{
  const us = calculateGasMileage({
    tab: 'us',
    currentOdometer: 300,
    previousOdometer: 0,
    distanceUnit: 'mi',
    fuelAdded: 10,
    fuelUnit: 'us_gal',
  });
  const metric = calculateGasMileage({
    tab: 'metric',
    currentOdometer: convertDistance(300, 'mi', 'km'),
    previousOdometer: 0,
    distanceUnit: 'km',
    fuelAdded: convertFuelVolume(10, 'us_gal', 'L'),
    fuelUnit: 'L',
  });
  nearly(us.usMpg, metric.usMpg, 1e-4);
  nearly(us.litersPer100Km, metric.litersPer100Km, 1e-4);
}

// TEST 8 — Validation
{
  const blank = evaluateGasMileage(createBlankInput('us'));
  assert.equal(blank.result, null);

  const inverted = evaluateGasMileage({
    ...createDefaultInput(),
    currentOdometer: '100',
    previousOdometer: '200',
  });
  assert.equal(inverted.result, null);
  assert.match(inverted.errors.form ?? '', /greater than previous/i);

  const zeroFuel = evaluateGasMileage({
    ...createDefaultInput(),
    fuelAdded: '0',
  });
  assert.equal(zeroFuel.result, null);

  const ok = evaluateGasMileage(createDefaultInput());
  assert.ok(ok.result);
  nearly(ok.result!.usMpg, 30);
}

// TEST 9 — Tab switching preserves converted values
{
  const us = createDefaultInput();
  const metric = applyTabChange(us, 'metric');
  assert.equal(metric.tab, 'metric');
  assert.equal(metric.distanceUnit, 'km');
  assert.equal(metric.fuelUnit, 'L');
  nearly(Number(metric.currentOdometer), convertDistance(12000, 'mi', 'km'), 1e-3);
  nearly(Number(metric.fuelAdded), convertFuelVolume(10, 'us_gal', 'L'), 1e-3);
}

{
  const example = calculateGasMileage({
    tab: WORKED_EXAMPLE.inputs.tab,
    currentOdometer: WORKED_EXAMPLE.inputs.currentOdometer,
    previousOdometer: WORKED_EXAMPLE.inputs.previousOdometer,
    distanceUnit: WORKED_EXAMPLE.inputs.distanceUnit,
    fuelAdded: WORKED_EXAMPLE.inputs.fuelAdded,
    fuelUnit: WORKED_EXAMPLE.inputs.fuelUnit,
    fuelPrice: WORKED_EXAMPLE.inputs.fuelPrice,
  });
  assert.equal(example.distance, WORKED_EXAMPLE.outputs.distance);
  assert.ok(
    Math.abs(example.litersPer100Km - WORKED_EXAMPLE.outputs.litersPer100Km) <
      1e-6,
  );
  assert.ok(
    Math.abs(example.primaryValue - WORKED_EXAMPLE.outputs.primaryValue) < 1e-6,
  );
  assert.equal(example.primaryUnit, WORKED_EXAMPLE.outputs.primaryUnit);
  assert.equal(example.fuelCost, WORKED_EXAMPLE.outputs.fuelCost);
  assert.equal(example.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}

console.log('gas-mileage calculation.test.ts: ok');
