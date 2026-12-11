import assert from 'node:assert/strict';
import {
  beatsPerMeasure,
  calculateMusicDuration,
  formatDurationParts,
  quarterEquivalentsPerMeasure,
  totalDurationSeconds,
} from './calculation';
import { evaluateMusicDuration } from './validation';
import { createEmptyInput, type MusicDurationInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function base(partial: Partial<MusicDurationInput> = {}): MusicDurationInput {
  return { ...createEmptyInput(), ...partial };
}

// TEST 1 — 4/4, 120 BPM, 100 measures
{
  const r = calculateMusicDuration({
    bpm: 120,
    measures: 100,
    numerator: 4,
    denominator: 4,
    timeSignatureLabel: '4/4',
    beatUnit: 'quarter',
  });
  assert.equal(r.beatsPerMeasure, 4);
  assert.equal(r.totalSeconds, 200);
  assert.equal(r.parts.phrase, '3 minutes 20 seconds');
  assert.equal(r.parts.minutes, 3);
  assert.equal(r.parts.seconds, 20);
}

// TEST 2 — 3/4, 90 BPM, 60 measures
{
  const r = calculateMusicDuration({
    bpm: 90,
    measures: 60,
    numerator: 3,
    denominator: 4,
    timeSignatureLabel: '3/4',
    beatUnit: 'quarter',
  });
  assert.equal(r.beatsPerMeasure, 3);
  assert.equal(r.totalSeconds, 120);
  assert.equal(r.parts.phrase, '2 minutes');
}

// TEST 3 — 2/4, 60 BPM, 30 measures
{
  const r = calculateMusicDuration({
    bpm: 60,
    measures: 30,
    numerator: 2,
    denominator: 4,
    timeSignatureLabel: '2/4',
    beatUnit: 'quarter',
  });
  assert.equal(r.beatsPerMeasure, 2);
  assert.equal(r.totalSeconds, 60);
  assert.equal(r.parts.phrase, '1 minute');
}

// TEST 4 — 6/8 dotted-quarter BPM
{
  const r = calculateMusicDuration({
    bpm: 120,
    measures: 40,
    numerator: 6,
    denominator: 8,
    timeSignatureLabel: '6/8',
    beatUnit: 'dotted-quarter',
  });
  assert.equal(r.beatsPerMeasure, 2);
  assert.equal(r.totalSeconds, 40);
  assert.equal(r.parts.phrase, '40 seconds');
}

// TEST 5 & 6 — one measure 4/4
{
  assert.equal(
    totalDurationSeconds(1, 60, 4, 4, 'quarter'),
    4,
  );
  assert.equal(
    totalDurationSeconds(1, 120, 4, 4, 'quarter'),
    2,
  );
}

// TEST 7 — tempo beat unit conversions (one 4/4 bar at 60 BPM in that unit)
{
  assert.equal(beatsPerMeasure(4, 4, 'whole'), 1);
  assert.equal(beatsPerMeasure(4, 4, 'half'), 2);
  assert.equal(beatsPerMeasure(4, 4, 'quarter'), 4);
  assert.equal(beatsPerMeasure(4, 4, 'eighth'), 8);
  assert.equal(beatsPerMeasure(4, 4, 'sixteenth'), 16);
  assert.equal(beatsPerMeasure(4, 4, 'dotted-quarter'), 4 / 1.5);
  assert.equal(beatsPerMeasure(4, 4, 'dotted-eighth'), 4 / 0.75);
  // 60 BPM whole-note: one whole per minute → bar of 1 whole = 1 s? 
  // beatsPerMeasure whole = 1, beat = 1s → measure = 1s
  assert.equal(totalDurationSeconds(1, 60, 4, 4, 'whole'), 1);
  assert.equal(totalDurationSeconds(1, 60, 4, 4, 'half'), 2);
  assert.equal(totalDurationSeconds(1, 60, 4, 4, 'eighth'), 8);
}

// TEST 8 — formatting
{
  assert.equal(formatDurationParts(30).phrase, '30 seconds');
  assert.equal(formatDurationParts(60).phrase, '1 minute');
  assert.equal(formatDurationParts(90).phrase, '1 minute 30 seconds');
  assert.equal(formatDurationParts(200).phrase, '3 minutes 20 seconds');
  assert.equal(formatDurationParts(3600).phrase, '1 hour');
  const frac = formatDurationParts(0.5);
  assert.equal(frac.milliseconds, 500);
  assert.ok(frac.clock.includes('500'));
}

// TEST 9 — validation
{
  assert.equal(
    evaluateMusicDuration(base({ bpm: '0' })).result,
    null,
  );
  assert.ok(evaluateMusicDuration(base({ bpm: '0' })).errors.bpm);
  assert.ok(evaluateMusicDuration(base({ bpm: '-10' })).errors.bpm);
  assert.ok(
    evaluateMusicDuration(
      base({
        timeSignature: 'custom',
        customNumerator: '0',
        customDenominator: '4',
      }),
    ).errors.customNumerator,
  );
  assert.ok(evaluateMusicDuration(base({ measures: '-1' })).errors.measures);
  const zeroBars = evaluateMusicDuration(base({ measures: '0', bpm: '120' }));
  assert.ok(zeroBars.result);
  assert.equal(zeroBars.result!.totalSeconds, 0);
}

// Q helpers
{
  assert.equal(quarterEquivalentsPerMeasure(4, 4), 4);
  assert.equal(quarterEquivalentsPerMeasure(6, 8), 3);
  assert.equal(quarterEquivalentsPerMeasure(3, 4), 3);
}

// Live evaluate defaults
{
  const ev = evaluateMusicDuration(createEmptyInput());
  assert.ok(ev.result);
  assert.equal(ev.result!.totalSeconds, 200);
}

{
  const r = calculateMusicDuration({
    bpm: WORKED_EXAMPLE.inputs.bpm,
    measures: WORKED_EXAMPLE.inputs.measures,
    numerator: WORKED_EXAMPLE.inputs.numerator,
    denominator: WORKED_EXAMPLE.inputs.denominator,
    timeSignatureLabel: WORKED_EXAMPLE.inputs.timeSignatureLabel,
    beatUnit: WORKED_EXAMPLE.inputs.beatUnit,
  });
  assert.equal(r.beatsPerMeasure, WORKED_EXAMPLE.outputs.beatsPerMeasure);
  assert.equal(r.totalSeconds, WORKED_EXAMPLE.outputs.totalSeconds);
  assert.equal(r.parts.phrase, WORKED_EXAMPLE.outputs.phrase);
  assert.equal(r.parts.minutes, WORKED_EXAMPLE.outputs.minutes);
  assert.equal(r.parts.seconds, WORKED_EXAMPLE.outputs.seconds);
}

console.log('music-duration calculation.test.ts: ok');
