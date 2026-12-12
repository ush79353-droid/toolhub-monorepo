/**
 * Independent mathematical fixtures for Shutter Speed Calculator.
 * Run: npx tsx src/tools/calculators/shutter-speed/calculation.test.ts
 */

import { shutterStops } from '@/tools/calculators/exposure/calculation';
import {
  apertureFromEv,
  buildShutterSpeedResult,
  ev100,
  isoFromEv,
  nearestStandardShutter,
  secondsToMs,
  shutterFromEv,
} from './calculation';
import {
  applyShutterSpeedEdit,
  evaluateShutterSpeed,
} from './validation';
import { createDefaultInput, LIGHTING_PRESETS } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(
  actual: number,
  expected: number,
  tol: number,
  label: string,
): void {
  assert(
    Number.isFinite(actual) && Math.abs(actual - expected) <= tol,
    `${label}: expected ~${expected}, got ${actual}`,
  );
}

// TEST 1 — basic exposure f/2.8 ISO 100 EV 10
{
  const t = shutterFromEv(2.8, 100, 10);
  approx(t, 0.00765625, 1e-8, 't EV10 ISO100');
}

// TEST 2 — ISO 400
{
  const t = shutterFromEv(2.8, 400, 10);
  approx(t, 0.0019140625, 1e-9, 't EV10 ISO400');
}

// TEST 3 — aperture from t
{
  const n = apertureFromEv(1 / 125, 100, 10);
  approx(n, 2.85, 0.02, 'aperture ~f/2.85');
}

// TEST 4 — ISO from t (ISO = N²×100/(t×2^EV) → 7.84×100/(1/125×1024) ≈ 95.7)
{
  const iso = isoFromEv(2.8, 1 / 125, 10);
  approx(iso, 95.703125, 0.01, 'ISO ~95.7');
}

// TEST 5 — EV from N,t
{
  const ev = ev100(4, 1 / 250);
  approx(ev, Math.log2(16 * 250), 1e-9, 'EV ~11.97');
  approx(ev, 11.97, 0.01, 'EV rounded');
}

// TEST 6 — shutter stops
{
  approx(shutterStops(1 / 250, 1 / 125), -1, 1e-9, '1/125→1/250 = −1 stop (less light)');
  approx(shutterStops(1 / 500, 1 / 125), -2, 1e-9, '1/125→1/500 = −2');
  approx(shutterStops(1 / 60, 1 / 125), Math.log2((1 / 60) / (1 / 125)), 1e-9, '1/125→1/60');
  // Documented: S_t = log₂(t₂/t₁); positive = more light (longer shutter)
  approx(shutterStops(1 / 60, 1 / 125), 1.059, 0.01, '~+1 stop more light');
}

// TEST 7 — unit conversion
{
  approx(secondsToMs(1), 1000, 1e-9, '1 s = 1000 ms');
  approx(secondsToMs(0.5), 500, 1e-9, '0.5 s');
  approx(secondsToMs(0.001), 1, 1e-9, '1 ms');
}

// TEST 8 — lighting presets map
{
  for (const p of LIGHTING_PRESETS) {
    if (p.id === 'custom') continue;
    assert(p.ev100 != null && Number.isFinite(p.ev100), `${p.id} EV`);
    const t = shutterFromEv(16, 100, p.ev100!);
    assert(t > 0 && Number.isFinite(t), `${p.id} shutter`);
  }
  assert(
    LIGHTING_PRESETS.find((p) => p.id === 'bright-sun')?.ev100 === 15,
    'Sunny 16 EV 15',
  );
}

// TEST 9 — custom EV via evaluate
{
  const input = applyShutterSpeedEdit(createDefaultInput(), {
    lighting: 'custom',
    customEv: '10',
    aperturePreset: '2.8',
    isoPreset: '100',
    mode: 'shutter',
  });
  const ev = evaluateShutterSpeed(input);
  assert(ev.result != null, 'custom EV evaluates');
  approx(ev.result!.shutterSeconds, 0.00765625, 1e-7, 'custom EV shutter');
}

// TEST 10 — dynamic modes
{
  const def = evaluateShutterSpeed(createDefaultInput());
  assert(def.result != null, 'default');
  // bright sun EV15, f/4, ISO100 → t = 16*100/(100*32768)=16/32768=1/2048
  approx(def.result!.shutterSeconds, 16 / 32768, 1e-9, 'default sunny f/4');

  const apMode = applyShutterSpeedEdit(createDefaultInput(), {
    mode: 'aperture',
    lighting: 'custom',
    customEv: '10',
    isoPreset: '100',
    shutterSeconds: '1/125',
  });
  const evAp = evaluateShutterSpeed(apMode);
  assert(evAp.result != null, 'aperture mode');
  approx(evAp.result!.aperture, 2.85, 0.05, 'solve aperture');

  const isoMode = applyShutterSpeedEdit(createDefaultInput(), {
    mode: 'iso',
    lighting: 'custom',
    customEv: '10',
    aperturePreset: '2.8',
    shutterSeconds: '1/125',
  });
  const evIso = evaluateShutterSpeed(isoMode);
  assert(evIso.result != null, 'iso mode');
  approx(evIso.result!.iso, 95.7, 0.5, 'solve ISO');

  const near = nearestStandardShutter(1 / 2048);
  assert(near.label.includes('2000') || near.label.includes('4000'), near.label);
}

// TEST 11 — validation
{
  const z = evaluateShutterSpeed(
    applyShutterSpeedEdit(createDefaultInput(), {
      aperturePreset: 'custom',
      customAperture: '0',
    }),
  );
  assert(z.result == null, 'zero aperture rejected');

  const negIso = evaluateShutterSpeed(
    applyShutterSpeedEdit(createDefaultInput(), {
      isoPreset: 'custom',
      customIso: '-100',
    }),
  );
  assert(negIso.result == null, 'negative ISO rejected');

  const badT = evaluateShutterSpeed(
    applyShutterSpeedEdit(createDefaultInput(), {
      mode: 'aperture',
      shutterSeconds: '0',
    }),
  );
  assert(badT.result == null, 'zero shutter rejected');
}

{
  const shutterSeconds = shutterFromEv(
    WORKED_EXAMPLE.inputs.aperture,
    WORKED_EXAMPLE.inputs.iso,
    WORKED_EXAMPLE.inputs.sceneEv100 - WORKED_EXAMPLE.inputs.compensationEv,
  );
  const example = buildShutterSpeedResult({
    ...WORKED_EXAMPLE.inputs,
    shutterSeconds,
  });
  assert(
    Math.abs(example.shutterSeconds - WORKED_EXAMPLE.outputs.shutterSeconds) <
      1e-6,
    'worked shutterSeconds',
  );
  assert(
    Math.abs(example.shutterMs - WORKED_EXAMPLE.outputs.shutterMs) < 1e-6,
    'worked shutterMs',
  );
  assert(
    example.shutterLabel === WORKED_EXAMPLE.outputs.shutterLabel,
    'worked shutterLabel',
  );
  assert(
    Math.abs(
      example.nearestStandardSeconds -
        WORKED_EXAMPLE.outputs.nearestStandardSeconds,
    ) < 1e-6,
    'worked nearestStandardSeconds',
  );
  assert(
    example.nearestStandardLabel ===
      WORKED_EXAMPLE.outputs.nearestStandardLabel,
    'worked nearestStandardLabel',
  );
  assert(
    Math.abs(example.effectiveEv100 - WORKED_EXAMPLE.outputs.effectiveEv100) <
      1e-6,
    'worked effectiveEv100',
  );
  assert(
    Math.abs(example.cameraEv100 - WORKED_EXAMPLE.outputs.cameraEv100) < 1e-6,
    'worked cameraEv100',
  );
}

console.log('shutter-speed calculation.test.ts: all fixtures passed');
