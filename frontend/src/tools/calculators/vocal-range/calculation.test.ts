/**
 * Independent fixtures for vocal-range engine.
 * Run: npx tsx src/tools/calculators/vocal-range/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  calculateVocalRange,
  formatInterval,
  matchVoiceTypes,
  midiFromNote,
  overlapSemitones,
  resolveVoiceTypes,
} from './calculation';
import { evaluateVocalRange, validateVocalRangeInput } from './validation';
import { DEFAULT_VOICE_TYPES } from './voice-types';
import { WORKED_EXAMPLE } from './worked-example';

function approx(a: number, b: number, eps = 1e-9) {
  assert.ok(Math.abs(a - b) <= eps, `expected ${b}, got ${a}`);
}

// TEST 1 — MIDI mapping
{
  assert.equal(midiFromNote('C', 4), 60);
  assert.equal(midiFromNote('C#', 4), 61);
  assert.equal(midiFromNote('D', 4), 62);
  assert.equal(midiFromNote('A', 4), 69);
  assert.equal(midiFromNote('C', 5), 72);
}

// TEST 2 — C3–C5 = 24
{
  const r = calculateVocalRange({
    lowNote: 'C',
    lowOctave: 3,
    highNote: 'C',
    highOctave: 5,
    adjustVoiceGroups: false,
    overrides: {},
  });
  assert.equal(r.semitones, 24);
}

// TEST 3 — one octave
{
  assert.equal(midiFromNote('C', 5) - midiFromNote('C', 4), 12);
}

// TEST 4 — C4–G4 = 7
{
  assert.equal(midiFromNote('G', 4) - midiFromNote('C', 4), 7);
}

// TEST 5 — enharmonics
{
  assert.equal(midiFromNote('C#', 4), midiFromNote('Db', 4));
  assert.equal(midiFromNote('D#', 4), midiFromNote('Eb', 4));
  assert.equal(midiFromNote('F#', 4), midiFromNote('Gb', 4));
}

// TEST 6 — reversed
{
  const bad = validateVocalRangeInput({
    lowNote: 'C',
    lowOctave: 5,
    highNote: 'C',
    highOctave: 3,
    adjustVoiceGroups: false,
    overrides: {},
  });
  assert.ok(bad.form);
  const ev = evaluateVocalRange({
    lowNote: 'C',
    lowOctave: 5,
    highNote: 'C',
    highOctave: 3,
    adjustVoiceGroups: false,
    overrides: {},
  });
  assert.equal(ev.result, null);
}

// TEST 7 — identical
{
  const r = calculateVocalRange({
    lowNote: 'A',
    lowOctave: 3,
    highNote: 'A',
    highOctave: 3,
    adjustVoiceGroups: false,
    overrides: {},
  });
  assert.equal(r.semitones, 0);
  assert.equal(formatInterval(0), 'unison (0 semitones)');
}

// TEST 8 — classification overlap
{
  const matches = matchVoiceTypes(48, 72, DEFAULT_VOICE_TYPES); // C3–C5
  assert.ok(matches[0]!.overlapSemitones > 0);
  assert.ok(matches.some((m) => m.id === 'tenor'));
  approx(overlapSemitones(40, 64, 45, 69), 19);
}

// TEST 9 — adjustable ranges do not change selected notes
{
  const base = calculateVocalRange({
    lowNote: 'C',
    lowOctave: 3,
    highNote: 'C',
    highOctave: 5,
    adjustVoiceGroups: false,
    overrides: {},
  });
  const adjusted = calculateVocalRange({
    lowNote: 'C',
    lowOctave: 3,
    highNote: 'C',
    highOctave: 5,
    adjustVoiceGroups: true,
    overrides: {
      tenor: { lowMidi: 50, highMidi: 70 },
    },
  });
  assert.equal(base.lowMidi, adjusted.lowMidi);
  assert.equal(base.highMidi, adjusted.highMidi);
  assert.equal(base.semitones, adjusted.semitones);
  const voices = resolveVoiceTypes(true, {
    tenor: { lowMidi: 50, highMidi: 70 },
  });
  assert.equal(voices.find((v) => v.id === 'tenor')!.lowMidi, 50);
}

// TEST 10 — evaluate default
{
  const ok = evaluateVocalRange({
    lowNote: 'C',
    lowOctave: 3,
    highNote: 'C',
    highOctave: 5,
    adjustVoiceGroups: false,
    overrides: {},
  });
  assert.ok(ok.result);
  assert.equal(ok.result!.rangeDisplay, 'C3 – C5');
}

// WORKED_EXAMPLE lock
{
  const r = calculateVocalRange(WORKED_EXAMPLE.inputs);
  assert.equal(r.lowMidi, WORKED_EXAMPLE.outputs.lowMidi);
  assert.equal(r.highMidi, WORKED_EXAMPLE.outputs.highMidi);
  assert.equal(r.semitones, WORKED_EXAMPLE.outputs.semitones);
  assert.equal(r.rangeDisplay, WORKED_EXAMPLE.outputs.rangeDisplay);
  assert.equal(r.intervalLabel, WORKED_EXAMPLE.outputs.intervalLabel);
  assert.ok(r.bestMatch);
  assert.equal(r.bestMatch!.name, WORKED_EXAMPLE.outputs.bestMatchName);
  assert.equal(r.bestMatch!.coverage, WORKED_EXAMPLE.outputs.bestMatchCoverage);
}

console.log('vocal-range calculation.test.ts: ok');
