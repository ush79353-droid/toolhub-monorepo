import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateWindTurbine } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateWindTurbine', () => {
  it('HAWT defaults yield ~25.817% real efficiency', () => {
    const r = calculateWindTurbine({
      turbineType: 'hawt',
      bladeLengthM: 3.5,
      vawtDiameterM: 1,
      vawtHeightM: 1.5,
      windSpeedMs: 10,
      turbineEfficiencyPct: 30,
      wakeLossesPct: 5,
      mechanicalLossesPct: 0.2,
      electricalTurbineLossesPct: 1.5,
      electricalTransmissionLossesPct: 5,
      timeOutOfOrderPct: 3,
      tipSpeedRatio: 6,
      pricePerKwhPkr: 20,
      airDensity: 1.225,
    });
    assert.ok(Math.abs(r.sweepAreaM2 - 3.5 ** 2 * Math.PI) < 0.01);
    assert.ok(Math.abs(r.realEfficiencyPct - 25.817) < 0.02);
    const kinetic =
      (0.5 * 1.225 * 10 ** 3 * (3.5 ** 2 * Math.PI)) / 1000;
    assert.ok(Math.abs(r.availableWindPowerKw - kinetic) < 0.01);
    assert.ok(r.revenuePkrPerHour != null && r.revenuePkrPerHour > 0);
  });

  it('WORKED_EXAMPLE matches engine', () => {
    const worked = calculateWindTurbine({ ...WORKED_EXAMPLE.inputs });
    assert.ok(Math.abs(worked.sweepAreaM2 - WORKED_EXAMPLE.outputs.sweepAreaM2) < 1e-6);
    assert.ok(
      Math.abs(worked.availableWindPowerKw - WORKED_EXAMPLE.outputs.availableWindPowerKw) < 1e-6,
    );
    assert.ok(
      Math.abs(worked.powerBeforeLossesKw - WORKED_EXAMPLE.outputs.powerBeforeLossesKw) < 1e-6,
    );
    assert.ok(
      Math.abs(worked.realEfficiencyPct - WORKED_EXAMPLE.outputs.realEfficiencyPct) < 1e-6,
    );
    assert.ok(
      Math.abs(worked.powerWithLossesKw - WORKED_EXAMPLE.outputs.powerWithLossesKw) < 1e-6,
    );
    assert.ok(Math.abs(worked.rpm - WORKED_EXAMPLE.outputs.rpm) < 1e-6);
    assert.ok(Math.abs(worked.torqueNm - WORKED_EXAMPLE.outputs.torqueNm) < 1e-6);
    assert.ok(
      Math.abs((worked.revenuePkrPerHour ?? 0) - WORKED_EXAMPLE.outputs.revenuePkrPerHour) < 1e-6,
    );
  });
});
