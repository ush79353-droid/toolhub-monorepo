import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  barDurationSeconds,
  beatDurationMs,
  beatDurationSeconds,
  bpmFromBeatCount,
  bpmFromIntervalMs,
  calculateBpmResult,
  computeTapState,
  noteDurationSeconds,
  registerTap,
  resetTapState,
} from './calculation';
import { createEmptyInput, createEmptyTapState } from './types';
import { evaluateBpm } from './validation';

describe('BPM duration math', () => {
  it('TEST 1 — 120 BPM → 500 ms quarter (beat unit quarter)', () => {
    assert.equal(beatDurationMs(120), 500);
    assert.equal(noteDurationSeconds(120, 'quarter', 'quarter') * 1000, 500);
  });

  it('TEST 2 — 60 BPM → 1000 ms', () => {
    assert.equal(beatDurationMs(60), 1000);
    assert.equal(beatDurationSeconds(60), 1);
  });

  it('TEST 3 — 90 BPM ≈ 666.67 ms', () => {
    assert.ok(Math.abs(beatDurationMs(90) - 666.6666666667) < 1e-9);
  });

  it('TEST 4 — 140 BPM ≈ 428.57 ms', () => {
    assert.ok(Math.abs(beatDurationMs(140) - 428.5714285714) < 1e-9);
  });

  it('TEST 5 — 180 BPM ≈ 333.33 ms', () => {
    assert.ok(Math.abs(beatDurationMs(180) - 333.3333333333) < 1e-9);
  });

  it('TEST 6 — 30 beats in 15 s → 120 BPM', () => {
    assert.equal(bpmFromBeatCount(30, 15), 120);
  });

  it('TEST 7 — 4/4 @ 120 quarter → 2 s bar', () => {
    assert.equal(barDurationSeconds(120, '4/4', 'quarter'), 2);
  });

  it('TEST 8 — 3/4 @ 120 quarter → 1.5 s bar', () => {
    assert.equal(barDurationSeconds(120, '3/4', 'quarter'), 1.5);
  });

  it('TEST 9 — 6/8 @ 120 quarter → 1.5 s bar', () => {
    assert.equal(barDurationSeconds(120, '6/8', 'quarter'), 1.5);
  });

  it('TEST 10–15 — note grid at 120 quarter BPM', () => {
    assert.equal(noteDurationSeconds(120, 'whole', 'quarter'), 2);
    assert.equal(noteDurationSeconds(120, 'half', 'quarter'), 1);
    assert.equal(noteDurationSeconds(120, 'quarter', 'quarter'), 0.5);
    assert.equal(noteDurationSeconds(120, 'eighth', 'quarter'), 0.25);
    assert.equal(noteDurationSeconds(120, 'sixteenth', 'quarter'), 0.125);
    assert.equal(noteDurationSeconds(120, 'thirty-second', 'quarter'), 0.0625);
  });
});

describe('Beat unit consistency', () => {
  it('TEST 22 — eighth-note BPM scales bar and notes', () => {
    // 120 eighths/min → quarter lasts 1 s; 4/4 bar = 4 s
    assert.equal(noteDurationSeconds(120, 'quarter', 'eighth'), 1);
    assert.equal(barDurationSeconds(120, '4/4', 'eighth'), 4);
  });

  it('dotted-quarter BPM for 6/8 conducting pulse', () => {
    // 6/8 bar = two dotted quarters; at 60 dotted-quarter BPM → bar = 2 s
    assert.equal(barDurationSeconds(60, '6/8', 'dotted-quarter'), 2);
  });
});

describe('Tap tempo', () => {
  it('TEST 16 — 500 ms intervals → 120 BPM', () => {
    // Exact 500 ms spacing from t=0
    let state = createEmptyTapState();
    for (let i = 0; i < 5; i++) {
      state = registerTap(state, i * 500);
    }
    assert.ok(state.bpm != null);
    assert.ok(Math.abs(state.bpm! - 120) < 1e-9);
    assert.equal(state.averageIntervalMs, 500);
  });

  it('TEST 17 — reset clears tap history', () => {
    let state = registerTap(createEmptyTapState(), 0);
    state = registerTap(state, 500);
    state = resetTapState();
    assert.equal(state.tapCount, 0);
    assert.equal(state.bpm, null);
  });

  it('ignores intervals shorter than min threshold', () => {
    const state = computeTapState([0, 50, 500]);
    // 50 ms ignored; only 500 ms interval between 0 and 500 if 50 kept in list...
    // timestamps [0,50,500]: intervals 50 (drop) and 450 (keep)
    assert.equal(state.lastIntervalMs, 450);
  });

  it('bpmFromIntervalMs(500) === 120', () => {
    assert.equal(bpmFromIntervalMs(500), 120);
  });
});

describe('evaluateBpm', () => {
  it('TEST 18 — decimal BPM works', () => {
    const { result, errors } = evaluateBpm({
      ...createEmptyInput(),
      bpm: '128.5',
    });
    assert.deepEqual(errors, {});
    assert.ok(result);
    assert.equal(result!.bpm, 128.5);
    assert.ok(Math.abs(result!.beatDurationMs - 60_000 / 128.5) < 1e-9);
  });

  it('TEST 19 — invalid BPM rejected', () => {
    const zero = evaluateBpm({ ...createEmptyInput(), bpm: '0' });
    assert.ok(zero.errors.bpm);
    assert.equal(zero.result, null);
    const neg = evaluateBpm({ ...createEmptyInput(), bpm: '-12' });
    assert.ok(neg.errors.bpm);
  });

  it('TEST 20 — time signature updates bar duration', () => {
    const a = calculateBpmResult({
      bpm: 120,
      timeSignature: '4/4',
      beatUnit: 'quarter',
    });
    const b = calculateBpmResult({
      bpm: 120,
      timeSignature: '3/4',
      beatUnit: 'quarter',
    });
    assert.equal(a.barDurationSeconds, 2);
    assert.equal(b.barDurationSeconds, 1.5);
  });

  it('TEST 21 — BPM change updates note durations', () => {
    const a = calculateBpmResult({
      bpm: 60,
      timeSignature: '4/4',
      beatUnit: 'quarter',
    });
    const b = calculateBpmResult({
      bpm: 120,
      timeSignature: '4/4',
      beatUnit: 'quarter',
    });
    const qA = a.notes.find((n) => n.id === 'quarter')!;
    const qB = b.notes.find((n) => n.id === 'quarter')!;
    assert.equal(qA.milliseconds, 1000);
    assert.equal(qB.milliseconds, 500);
  });

  it('default 120 evaluates cleanly', () => {
    const { result, errors } = evaluateBpm(createEmptyInput());
    assert.deepEqual(errors, {});
    assert.ok(result);
    assert.equal(result!.barDurationMs, 2000);
  });
});

import { WORKED_EXAMPLE } from './worked-example';

// WORKED_EXAMPLE lock
{
  const r = calculateBpmResult({ ...WORKED_EXAMPLE.inputs });
  assert.equal(r.bpm, WORKED_EXAMPLE.outputs.bpm);
  assert.ok(Math.abs(r.beatDurationSeconds - WORKED_EXAMPLE.outputs.beatDurationSeconds) < 1e-6);
  assert.equal(r.beatDurationMs, WORKED_EXAMPLE.outputs.beatDurationMs);
  assert.equal(r.barDurationSeconds, WORKED_EXAMPLE.outputs.barDurationSeconds);
  assert.equal(r.barDurationMs, WORKED_EXAMPLE.outputs.barDurationMs);
  assert.equal(r.tempoLabel, WORKED_EXAMPLE.outputs.tempoLabel);
  const quarter = r.notes.find((n) => n.id === 'quarter');
  assert.ok(quarter);
  assert.equal(quarter.milliseconds, WORKED_EXAMPLE.outputs.quarterNoteMs);
}
