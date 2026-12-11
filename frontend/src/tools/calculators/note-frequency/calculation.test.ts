/**
 * Independent fixtures for note-frequency engine.
 * Run: npx tsx src/tools/calculators/note-frequency/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildFrequencyChart,
  calculateNoteFrequency,
  frequencyHz,
  formatFixed,
  metersToWavelengthUnit,
  midiFromNote,
  roundDisplay,
  wavelengthMeters,
} from './calculation';
import { A4_HZ, SPEED_OF_SOUND_M_S } from './types';
import { evaluateNoteFrequency, validateNoteFrequencyInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number, expected: number, eps = 1e-9) {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `expected ${expected}, got ${actual}`,
  );
}

// TEST 1 — A4
{
  assert.equal(midiFromNote('A', 4), 69);
  approx(frequencyHz('A', 4), A4_HZ);
  const r = calculateNoteFrequency({
    note: 'A',
    octave: 4,
    precision: 2,
    wavelengthUnit: 'm',
  });
  assert.equal(r.frequencyLabel, '440.00 Hz');
}

// TEST 2 — C4 ≈ 261.63
{
  approx(frequencyHz('C', 4), 261.6255653005986, 1e-6);
  assert.equal(formatFixed(frequencyHz('C', 4), 2), '261.63');
}

// TEST 3 — C5 ≈ 523.25
{
  approx(frequencyHz('C', 5), 523.2511306011972, 1e-6);
  assert.equal(formatFixed(frequencyHz('C', 5), 2), '523.25');
}

// TEST 4 — A3
{
  approx(frequencyHz('A', 3), 220);
}

// TEST 5 — A5
{
  approx(frequencyHz('A', 5), 880);
}

// TEST 6 — octave doubles / halves
{
  approx(frequencyHz('G', 5) / frequencyHz('G', 4), 2);
  approx(frequencyHz('G', 3) / frequencyHz('G', 4), 0.5);
}

// TEST 7 — semitone ratio 2^(1/12)
{
  const ratio = frequencyHz('A#', 4) / frequencyHz('A', 4);
  approx(ratio, 2 ** (1 / 12), 1e-12);
}

// TEST 8 — enharmonics
{
  for (const [a, b] of [
    ['C#', 'Db'],
    ['D#', 'Eb'],
    ['F#', 'Gb'],
    ['G#', 'Ab'],
    ['A#', 'Bb'],
  ] as const) {
    approx(frequencyHz(a, 4), frequencyHz(b, 4));
  }
}

// TEST 9 — wavelength A4
{
  const wl = wavelengthMeters(440);
  approx(wl, SPEED_OF_SOUND_M_S / 440, 1e-12);
  assert.equal(formatFixed(wl, 2), '0.78');
}

// TEST 10 — unit conversion
{
  const m = wavelengthMeters(440);
  approx(metersToWavelengthUnit(m, 'cm'), m * 100);
  approx(metersToWavelengthUnit(m, 'mm'), m * 1000);
  approx(metersToWavelengthUnit(m, 'ft'), m * 3.28084);
  approx(metersToWavelengthUnit(m, 'in'), m * 39.3701);
}

// TEST 11 — precision 0–6 (display only)
{
  const hz = frequencyHz('C', 4);
  assert.equal(formatFixed(hz, 0), '262');
  assert.equal(formatFixed(hz, 1), '261.6');
  assert.equal(formatFixed(hz, 2), '261.63');
  assert.equal(formatFixed(hz, 3), '261.626');
  assert.equal(roundDisplay(hz, 6), Number(hz.toFixed(6)));
}

// TEST 12 — chart matches engine
{
  const chart = buildFrequencyChart(2);
  assert.equal(chart.length, 12);
  const aRow = chart.find((r) => r.noteId === 'A');
  assert.ok(aRow);
  assert.equal(aRow!.cells[4].label, '440.00');
  assert.equal(aRow!.cells[4].frequencyHz, frequencyHz('A', 4));
  const cRow = chart.find((r) => r.noteId === 'C');
  assert.equal(cRow!.cells[4].label, formatFixed(frequencyHz('C', 4), 2));
}

// TEST 13 — invalid inputs
{
  const bad = validateNoteFrequencyInput({
    note: 'H' as never,
    octave: 9 as never,
    precision: 8 as never,
    wavelengthUnit: 'yd' as never,
  });
  assert.ok(bad.note);
  assert.ok(bad.octave);
  assert.ok(bad.precision);
  assert.ok(bad.wavelengthUnit);

  const evalBad = evaluateNoteFrequency({
    note: 'H' as never,
    octave: 4,
    precision: 2,
    wavelengthUnit: 'm',
  });
  assert.equal(evalBad.result, null);
}

// TEST 14 — dynamic defaults evaluate
{
  const ok = evaluateNoteFrequency({
    note: 'A',
    octave: 4,
    precision: 2,
    wavelengthUnit: 'm',
  });
  assert.ok(ok.result);
  assert.equal(ok.result!.frequencyLabel, '440.00 Hz');
  assert.equal(ok.result!.wavelengthLabel, '0.78 m');
}

{
  const example = calculateNoteFrequency(WORKED_EXAMPLE.inputs);
  assert.equal(example.frequencyHz, WORKED_EXAMPLE.outputs.frequencyHz);
  assert.equal(example.frequencyLabel, WORKED_EXAMPLE.outputs.frequencyLabel);
  assert.ok(
    Math.abs(example.wavelengthM - WORKED_EXAMPLE.outputs.wavelengthM) < 1e-6,
  );
  assert.equal(example.wavelengthLabel, WORKED_EXAMPLE.outputs.wavelengthLabel);
  assert.equal(example.midi, WORKED_EXAMPLE.outputs.midi);
  assert.equal(example.scientificName, WORKED_EXAMPLE.outputs.scientificName);
}

console.log('note-frequency calculation.test.ts: ok');
