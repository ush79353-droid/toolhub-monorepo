import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  CHILD_BASELINE_CORE_C,
  RISE_DARK_CLOSED_CLEAR_F,
  calculateHotCar,
  cabinRiseCelsius,
  cloudPercentForPreset,
  dayOfYear,
  fahrenheitRiseToCelsius,
  publishedRiseF,
  solarRadiationFactor,
  weatherAttenuationFactor,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('Hot car calculator', () => {
  it('Null/McLaren 60-min dark closed rise is 43 °F above ambient', () => {
    assert.equal(publishedRiseF(60, 'dark', 'closed'), 43);
    assert.ok(
      Math.abs(fahrenheitRiseToCelsius(43) - cabinRiseCelsius(60, 'dark', 'closed', 1)) <
        1e-9,
    );
  });

  it('10- and 30-minute anchors match published averages', () => {
    assert.equal(publishedRiseF(10, 'dark', 'closed'), 19);
    assert.equal(publishedRiseF(30, 'dark', 'closed'), 33);
    const ten = RISE_DARK_CLOSED_CLEAR_F.find((p) => p.minutes === 10);
    assert.equal(ten?.riseF, 19);
  });

  it('light closed rise is lower than dark at 60 min (Null Table 3)', () => {
    assert.equal(publishedRiseF(60, 'light', 'closed'), 34);
    assert.ok(
      publishedRiseF(60, 'light', 'closed') <
        publishedRiseF(60, 'dark', 'closed'),
    );
  });

  it('partly open dark rise uses Null cracked averages', () => {
    assert.equal(publishedRiseF(60, 'dark', 'partly-open'), 37);
    assert.ok(
      publishedRiseF(60, 'dark', 'partly-open') <
        publishedRiseF(60, 'dark', 'closed'),
    );
  });

  it('cloud cover attenuates rise linearly', () => {
    const full = cabinRiseCelsius(30, 'dark', 'closed', 1);
    const few = cabinRiseCelsius(
      30,
      'dark',
      'closed',
      weatherAttenuationFactor({
        method: 'cloud-cover',
        cloudCoverPercent: 20,
        latitudeDeg: 33.95,
        month: 7,
        day: 15,
      }),
    );
    assert.ok(Math.abs(few - full * 0.8) < 1e-9);
    assert.equal(cloudPercentForPreset('few', 0), 20);
  });

  it('solar factor is 1 at summer solstice reference for Athens lat', () => {
    const factor = solarRadiationFactor(33.95, 7, 15);
    assert.ok(factor > 0.95 && factor <= 1);
    assert.equal(dayOfYear(7, 15), 196);
  });

  it('calculateHotCar returns rising cabin and child temps', () => {
    const r30 = calculateHotCar({
      ambientTempC: 25,
      carColor: 'dark',
      windowState: 'closed',
      method: 'cloud-cover',
      cloudCoverPercent: 0,
      latitudeDeg: 33.95,
      month: 7,
      day: 15,
      elapsedMinutes: 30,
    });
    const r60 = calculateHotCar({
      ambientTempC: 25,
      carColor: 'dark',
      windowState: 'closed',
      method: 'cloud-cover',
      cloudCoverPercent: 0,
      latitudeDeg: 33.95,
      month: 7,
      day: 15,
      elapsedMinutes: 60,
    });
    assert.ok(r30 && r60);
    assert.ok(r60!.cabinTempC > r30!.cabinTempC);
    assert.ok(r60!.childCoreTempC > r30!.childCoreTempC);
    assert.ok(r30!.childCoreTempC > CHILD_BASELINE_CORE_C);
    assert.ok(r30!.timeSeries.length >= 2);
  });

  it('warns outside validated ambient range', () => {
    const cold = calculateHotCar({
      ambientTempC: 10,
      carColor: 'light',
      windowState: 'closed',
      method: 'cloud-cover',
      cloudCoverPercent: 20,
      latitudeDeg: 40,
      month: 6,
      day: 1,
      elapsedMinutes: 10,
    });
    assert.ok(cold?.outsideRangeWarning);
  });
});

const example = calculateHotCar({ ...WORKED_EXAMPLE.inputs })!;
assert.ok(example);
assert.ok(Math.abs(example.ambientTempC - WORKED_EXAMPLE.outputs.ambientTempC) < 1e-6);
assert.ok(Math.abs(example.cabinTempC - WORKED_EXAMPLE.outputs.cabinTempC) < 1e-6);
assert.ok(Math.abs(example.childCoreTempC - WORKED_EXAMPLE.outputs.childCoreTempC) < 1e-6);
assert.equal(example.elapsedMinutes, WORKED_EXAMPLE.outputs.elapsedMinutes);
assert.ok(Math.abs(example.cabinRiseC - WORKED_EXAMPLE.outputs.cabinRiseC) < 1e-6);
assert.ok(Math.abs(example.childRiseC - WORKED_EXAMPLE.outputs.childRiseC) < 1e-6);
assert.equal(example.formattedCabinTemp, WORKED_EXAMPLE.outputs.formattedCabinTemp);
assert.equal(example.formattedChildTemp, WORKED_EXAMPLE.outputs.formattedChildTemp);
assert.equal(example.formattedAmbientTemp, WORKED_EXAMPLE.outputs.formattedAmbientTemp);
assert.ok(Math.abs(example.cabinTempF - WORKED_EXAMPLE.outputs.cabinTempF) < 1e-6);
assert.ok(Math.abs(example.childCoreTempF - WORKED_EXAMPLE.outputs.childCoreTempF) < 1e-6);
assert.equal(example.riskLabel, WORKED_EXAMPLE.outputs.riskLabel);
assert.equal(example.childRiskLabel, WORKED_EXAMPLE.outputs.childRiskLabel);
assert.equal(example.accessibleChartSummary, WORKED_EXAMPLE.outputs.accessibleChartSummary);
assert.equal(example.outsideRangeWarning, WORKED_EXAMPLE.outputs.outsideRangeWarning);
