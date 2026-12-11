import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateDelayReverb,
  noteDurationMs,
  pulseBeatMs,
  quarterNoteMs,
  resolveTimedMs,
} from './calculation';
import { createEmptyInput, type DelayReverbInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function near(actual: number, expected: number, eps = 0.02) {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `expected ${expected}, got ${actual}`
  );
}

function run(
  partial: Partial<DelayReverbInput> = {},
  parsed?: { bpm: number; preDelayManualMs: number; decayManualMs: number }
) {
  const input = { ...createEmptyInput(), ...partial };
  const bpm = parsed?.bpm ?? Number(input.bpm);
  return calculateDelayReverb(input, {
    bpm,
    preDelayManualMs: parsed?.preDelayManualMs ?? 0,
    decayManualMs: parsed?.decayManualMs ?? 0,
  });
}

describe('Delay and Reverb timing engine', () => {
  it('120 BPM quarter / half / whole / eighth / sixteenth', () => {
    near(noteDurationMs(120, 'quarter'), 500);
    near(noteDurationMs(120, 'half'), 1000);
    near(noteDurationMs(120, 'whole'), 2000);
    near(noteDurationMs(120, 'eighth'), 250);
    near(noteDurationMs(120, 'sixteenth'), 125);
  });

  it('100 / 60 / 90 BPM quarters and subdivisions', () => {
    near(noteDurationMs(100, 'quarter'), 600);
    near(noteDurationMs(100, 'eighth'), 300);
    near(noteDurationMs(60, 'quarter'), 1000);
    near(noteDurationMs(90, 'quarter'), 666.6667, 0.01);
  });

  it('dotted and triplet multipliers at 120 BPM', () => {
    near(noteDurationMs(120, 'dotted-quarter'), 750);
    near(noteDurationMs(120, 'quarter-triplet'), 333.3333, 0.01);
    near(noteDurationMs(120, 'eighth-triplet'), 166.6667, 0.01);
  });

  it('compound meters use dotted-quarter pulse', () => {
    near(pulseBeatMs(120, '4/4'), 500);
    near(pulseBeatMs(120, '6/8'), 750);
    near(pulseBeatMs(120, '9/8'), 750);
    near(pulseBeatMs(120, '12/8'), 750);
    near(pulseBeatMs(120, '3/8'), 250);
  });

  it('default Hall preset: sixteenth pre-delay + whole decay', () => {
    const r = run();
    near(r.noteDurationMs, 500);
    near(r.preDelayMs, 125);
    near(r.decayMs, 2000);
    near(r.totalMs, 2125);
  });

  it('manual pre-delay and decay ignore note sync', () => {
    const r = run(
      {
        preDelayMode: 'manual',
        decayMode: 'manual',
        preset: 'custom',
      },
      { bpm: 120, preDelayManualMs: 40, decayManualMs: 1500 }
    );
    near(r.preDelayMs, 40);
    near(r.decayMs, 1500);
    near(r.totalMs, 1540);
  });

  it('cathedral applies decay scale of 2 on whole note', () => {
    const r = run({
      preset: 'cathedral',
      preDelayMode: 'note',
      preDelayNote: 'eighth',
      decayMode: 'note',
      decayNote: 'whole',
    });
    near(r.preDelayMs, 250);
    near(r.decayMs, 4000);
    near(r.decayScale, 2);
  });

  it('resolveTimedMs switches modes', () => {
    near(resolveTimedMs(120, 'note', 'eighth', 999), 250);
    near(resolveTimedMs(120, 'manual', 'eighth', 80), 80);
  });

  it('quarterNoteMs matches 60000/BPM', () => {
    near(quarterNoteMs(120), 500);
    near(quarterNoteMs(128.5), 60000 / 128.5, 0.001);
  });

  it('worked example matches engine', () => {
    const { parsed, ...input } = WORKED_EXAMPLE.inputs;
    const result = calculateDelayReverb(input, parsed);
    assert.equal(result.bpm, WORKED_EXAMPLE.outputs.bpm);
    assert.ok(Math.abs(result.noteDurationMs - WORKED_EXAMPLE.outputs.noteDurationMs) < 1e-6);
    assert.equal(result.noteDurationLabel, WORKED_EXAMPLE.outputs.noteDurationLabel);
    assert.ok(Math.abs(result.preDelayMs - WORKED_EXAMPLE.outputs.preDelayMs) < 1e-6);
    assert.equal(result.preDelayLabel, WORKED_EXAMPLE.outputs.preDelayLabel);
    assert.ok(Math.abs(result.decayMs - WORKED_EXAMPLE.outputs.decayMs) < 1e-6);
    assert.equal(result.decayLabel, WORKED_EXAMPLE.outputs.decayLabel);
    assert.ok(Math.abs(result.totalMs - WORKED_EXAMPLE.outputs.totalMs) < 1e-6);
    assert.equal(result.totalLabel, WORKED_EXAMPLE.outputs.totalLabel);
    assert.equal(result.presetLabel, WORKED_EXAMPLE.outputs.presetLabel);
  });
});
