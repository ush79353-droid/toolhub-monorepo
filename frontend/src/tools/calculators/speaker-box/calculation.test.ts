/**
 * Independent fixtures for speaker-box engine.
 * Run: npx tsx src/tools/calculators/speaker-box/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  CM3_PER_IN3,
  MM_PER_IN,
  calculateSpeakerBox,
  externalFromInternal,
  grossVolumeMm3,
  internalFromExternal,
  lengthToMm,
  mm3ToVolume,
  panelCutsMm,
  volumeToMm3,
} from './calculation';
import { evaluateSpeakerBox, validateSpeakerBoxInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number, expected: number, eps = 1e-9) {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `expected ${expected}, got ${actual}`,
  );
}

// TEST 1 — internal dimensions
{
  const i = internalFromExternal(300, 400, 350, 18);
  assert.equal(i.h, 264);
  assert.equal(i.w, 364);
  assert.equal(i.d, 314);
}

// TEST 2 — internal volume (correct product; brief 30,168,576 was a typo)
{
  const V = grossVolumeMm3(264, 364, 314);
  assert.equal(V, 30_174_144);
  approx(mm3ToVolume(V, 'L'), 30.174144, 1e-9);
}

// TEST 3 — external from internal
{
  const e = externalFromInternal(264, 364, 314, 18);
  assert.deepEqual(e, { h: 300, w: 400, d: 350 });
}

// TEST 4 — unit conversion
{
  approx(lengthToMm(10, 'cm'), 100);
  approx(lengthToMm(12, 'in'), 12 * MM_PER_IN);
  approx(volumeToMm3(1, 'L'), 1_000_000);
  approx(volumeToMm3(1000, 'cm3'), 1_000_000);
  approx(CM3_PER_IN3, 16.387064);
}

// TEST 5 — panel assemblies differ but cavity identical
{
  const sides = panelCutsMm('sides-outer', 300, 400, 350, 18, 'mm');
  const fr = panelCutsMm('front-rear-outer', 300, 400, 350, 18, 'mm');
  const tb = panelCutsMm('top-bottom-outer', 300, 400, 350, 18, 'mm');
  assert.equal(sides.find((p) => p.role === 'sides')!.dimB, 350);
  assert.equal(fr.find((p) => p.role === 'front-rear')!.dimB, 400);
  assert.equal(tb.find((p) => p.role === 'top-bottom')!.dimA, 400);
  assert.equal(sides.find((p) => p.role === 'front-rear')!.dimB, 364);
  assert.equal(fr.find((p) => p.role === 'sides')!.dimB, 314);
}

// TEST 6 — displacement net volume
{
  const r = calculateSpeakerBox({
    assembly: 'sides-outer',
    dimensionMode: 'external',
    height: '300',
    width: '400',
    depth: '350',
    thickness: '18',
    lengthUnit: 'mm',
    volumeUnit: 'L',
    ported: 'yes',
    hasDriver: 'yes',
    driverDisplacement: '1',
    portDisplacement: '0.5',
    bracingDisplacement: '0.25',
    displacementUnit: 'L',
  });
  approx(r.grossVolumeMm3, 30_174_144);
  approx(r.netVolumeMm3, 30_174_144 - 1_750_000);
}

// TEST 7 — invalid inputs
{
  const bad = validateSpeakerBoxInput({
    assembly: 'sides-outer',
    dimensionMode: 'external',
    height: '0',
    width: '-1',
    depth: '100',
    thickness: '18',
    lengthUnit: 'mm',
    volumeUnit: 'L',
    ported: 'no',
    hasDriver: 'no',
    driverDisplacement: '',
    portDisplacement: '',
    bracingDisplacement: '',
    displacementUnit: 'L',
  });
  assert.ok(bad.height);
  assert.ok(bad.width);

  const thick = validateSpeakerBoxInput({
    assembly: 'sides-outer',
    dimensionMode: 'external',
    height: '100',
    width: '100',
    depth: '100',
    thickness: '60',
    lengthUnit: 'mm',
    volumeUnit: 'L',
    ported: 'no',
    hasDriver: 'no',
    driverDisplacement: '',
    portDisplacement: '',
    bracingDisplacement: '',
    displacementUnit: 'L',
  });
  assert.ok(thick.thickness);

  const neg = evaluateSpeakerBox({
    assembly: 'sides-outer',
    dimensionMode: 'external',
    height: '100',
    width: '100',
    depth: '100',
    thickness: '60',
    lengthUnit: 'mm',
    volumeUnit: 'L',
    ported: 'no',
    hasDriver: 'no',
    driverDisplacement: '',
    portDisplacement: '',
    bracingDisplacement: '',
    displacementUnit: 'L',
  });
  assert.equal(neg.result, null);
}

// TEST 8 — evaluate default fixture
{
  const ok = evaluateSpeakerBox({
    assembly: 'sides-outer',
    dimensionMode: 'external',
    height: '300',
    width: '400',
    depth: '350',
    thickness: '18',
    lengthUnit: 'mm',
    volumeUnit: 'L',
    ported: 'no',
    hasDriver: 'no',
    driverDisplacement: '',
    portDisplacement: '',
    bracingDisplacement: '',
    displacementUnit: 'L',
  });
  assert.ok(ok.result);
  assert.equal(ok.result!.internalMm.h, 264);
  assert.equal(ok.result!.panels.length, 3);
}

{
  const r = calculateSpeakerBox({ ...WORKED_EXAMPLE.inputs });
  assert.equal(r.internalMm.h, WORKED_EXAMPLE.outputs.internalMm.h);
  assert.equal(r.internalMm.w, WORKED_EXAMPLE.outputs.internalMm.w);
  assert.equal(r.internalMm.d, WORKED_EXAMPLE.outputs.internalMm.d);
  assert.equal(r.grossVolumeMm3, WORKED_EXAMPLE.outputs.grossVolumeMm3);
  assert.equal(r.grossVolumeLabel, WORKED_EXAMPLE.outputs.grossVolumeLabel);
  assert.equal(r.driverMm3, WORKED_EXAMPLE.outputs.driverMm3);
  assert.equal(r.portMm3, WORKED_EXAMPLE.outputs.portMm3);
  assert.equal(r.bracingMm3, WORKED_EXAMPLE.outputs.bracingMm3);
  assert.equal(r.netVolumeMm3, WORKED_EXAMPLE.outputs.netVolumeMm3);
  assert.equal(r.netVolumeLabel, WORKED_EXAMPLE.outputs.netVolumeLabel);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('speaker-box calculation.test.ts: ok');
