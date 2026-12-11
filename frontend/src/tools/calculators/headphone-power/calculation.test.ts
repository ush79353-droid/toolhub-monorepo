import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  applyHeadroomMw,
  buildHeadphonePowerResult,
  calculateAvailablePowerMw,
  calculateDampingFactor,
  calculateRequiredBundle,
  convertSensitivityMwToV,
  convertSensitivityVToMw,
  powerMwFromCurrentAmps,
  powerMwFromVoltageRms,
  requiredPowerMwFromSensitivityMw,
  requiredVoltageFromSensitivityV,
  voltageRmsFromPowerMw,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateHeadphonePower } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('headphone-power', () => {
  it('required power from dB SPL / 1 mW', () => {
    // L = S → 1 mW
    assert.ok(Math.abs(requiredPowerMwFromSensitivityMw(100, 100) - 1) < 1e-12);
    // +10 dB → 10× power
    assert.ok(Math.abs(requiredPowerMwFromSensitivityMw(110, 100) - 10) < 1e-10);
  });

  it('required voltage from dB SPL / 1 V then power', () => {
    const V = requiredVoltageFromSensitivityV(100, 100);
    assert.ok(Math.abs(V - 1) < 1e-12);
    const Pmw = powerMwFromVoltageRms(V, 32);
    assert.ok(Math.abs(Pmw - 1000 / 32) < 1e-9);
  });

  it('voltage and current from power', () => {
    const V = voltageRmsFromPowerMw(1, 32); // 1 mW into 32 Ω
    assert.ok(Math.abs(V - Math.sqrt(0.001 * 32)) < 1e-12);
    const Pback = powerMwFromVoltageRms(V, 32);
    assert.ok(Math.abs(Pback - 1) < 1e-10);
  });

  it('power from current', () => {
    const I = 0.01; // 10 mA
    const Pmw = powerMwFromCurrentAmps(I, 32);
    assert.ok(Math.abs(Pmw - 1000 * I * I * 32) < 1e-9);
  });

  it('sensitivity conversion round-trip', () => {
    const R = 32;
    const Smw = 100;
    const Sv = convertSensitivityMwToV(Smw, R);
    const back = convertSensitivityVToMw(Sv, R);
    assert.ok(Math.abs(back - Smw) < 1e-10);
  });

  it('bundle mw path matches voltage path after conversion', () => {
    const R = 250;
    const Smw = 96;
    const L = 110;
    const a = calculateRequiredBundle(R, 'db-spl-mw', Smw, L);
    const Sv = convertSensitivityMwToV(Smw, R);
    const b = calculateRequiredBundle(R, 'db-spl-v', Sv, L);
    assert.ok(Math.abs(a.requiredPowerMw - b.requiredPowerMw) / a.requiredPowerMw < 1e-9);
    assert.ok(Math.abs(a.requiredVoltageRms - b.requiredVoltageRms) < 1e-9);
  });

  it('headroom approximately doubles power at 3 dB', () => {
    // 10^(3/10) ≈ 1.99526, not exactly 2
    assert.ok(Math.abs(applyHeadroomMw(2, 3) - 2 * 10 ** 0.3) < 1e-12);
  });

  it('available power uses limiting path', () => {
    const lim = calculateAvailablePowerMw(
      { availablePowerMw: 100, voltageRms: 1, currentAmps: 0.1 },
      32
    );
    // stated 100 mW; from 1 V → 1000/32 ≈ 31.25 mW; from 0.1 A → 320 mW → limit ≈ 31.25
    assert.ok(lim.availablePowerMw != null);
    assert.ok(Math.abs(lim.availablePowerMw! - 1000 / 32) < 1e-6);
  });

  it('damping factor', () => {
    assert.equal(calculateDampingFactor(32, 2), 16);
    assert.equal(calculateDampingFactor(32, 0), Infinity);
  });

  it('evaluation defaults and blank validation', () => {
    const ok = evaluateHeadphonePower(createEmptyInput());
    assert.ok(ok.result);
    assert.ok(ok.result!.requiredPowerMw > 0);

    const blank = evaluateHeadphonePower(createBlankInput());
    assert.equal(blank.result, null);
    assert.ok(blank.errors.impedance);
  });

  it('rejects negative impedance', () => {
    const input = createEmptyInput();
    input.impedance = '-5';
    const ev = evaluateHeadphonePower(input);
    assert.equal(ev.result, null);
    assert.ok(ev.errors.impedance);
  });
});

{
  const example = buildHeadphonePowerResult(WORKED_EXAMPLE.inputs);
  assert.equal(
    example.equivalentSensitivityMw,
    WORKED_EXAMPLE.outputs.equivalentSensitivityMw,
  );
  assert.ok(
    Math.abs(
      example.equivalentSensitivityV - WORKED_EXAMPLE.outputs.equivalentSensitivityV,
    ) < 1e-6,
  );
  assert.equal(example.requiredPowerMw, WORKED_EXAMPLE.outputs.requiredPowerMw);
  assert.ok(
    Math.abs(example.requiredPowerW - WORKED_EXAMPLE.outputs.requiredPowerW) < 1e-6,
  );
  assert.ok(
    Math.abs(
      example.requiredPowerWithHeadroomMw -
        WORKED_EXAMPLE.outputs.requiredPowerWithHeadroomMw,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(
      example.requiredVoltageRms - WORKED_EXAMPLE.outputs.requiredVoltageRms,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(example.requiredCurrentMa - WORKED_EXAMPLE.outputs.requiredCurrentMa) <
      1e-6,
  );
  assert.equal(example.statusLabel, WORKED_EXAMPLE.outputs.statusLabel);
}
