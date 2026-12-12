import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculatePlaybackSpeed,
  durationAtSpeedMinutes,
  durationToSeconds,
  formatDuration,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluatePlaybackSpeed } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('playback-speed-calculator', () => {
  it('60 min @ 1× → 60 min, no save', () => {
    const r = calculatePlaybackSpeed({
      hours: 1,
      minutes: 0,
      seconds: 0,
      playbackSpeed: 1,
    });
    assert.equal(r.newSeconds, 3600);
    assert.equal(r.deltaSeconds, 0);
    assert.equal(r.deltaKind, 'none');
    assert.equal(r.formattedNew, '1 hour');
  });

  it('60 min @ 1.25× → 48 min, save 12', () => {
    const r = calculatePlaybackSpeed({
      hours: 1,
      minutes: 0,
      seconds: 0,
      playbackSpeed: 1.25,
    });
    assert.equal(r.newSeconds, 2880);
    assert.equal(r.deltaSeconds, 720);
    assert.equal(r.formattedNew, '48 minutes');
    assert.equal(r.formattedDelta, '12 minutes');
  });

  it('60 min @ 1.5× → 40 min, save 20', () => {
    const r = calculatePlaybackSpeed({
      hours: 0,
      minutes: 60,
      seconds: 0,
      playbackSpeed: 1.5,
    });
    assert.equal(r.newSeconds, 2400);
    assert.equal(r.deltaSeconds, 1200);
  });

  it('60 min @ 1.75× → 34 min 17 sec, save 25 min 43 sec', () => {
    const r = calculatePlaybackSpeed({
      hours: 1,
      minutes: 0,
      seconds: 0,
      playbackSpeed: 1.75,
    });
    assert.equal(r.newSeconds, 2057);
    assert.equal(r.deltaSeconds, 1543);
    assert.equal(r.formattedNew, '34 minutes, 17 seconds');
    assert.equal(r.formattedDelta, '25 minutes, 43 seconds');
  });

  it('60 min @ 2× → 30 min', () => {
    const r = calculatePlaybackSpeed({
      hours: 1,
      minutes: 0,
      seconds: 0,
      playbackSpeed: 2,
    });
    assert.equal(r.newSeconds, 1800);
    assert.equal(r.deltaSeconds, 1800);
  });

  it('120 min @ 1.5× → 80 min; @ 2× → 60 min', () => {
    const a = calculatePlaybackSpeed({
      hours: 2,
      minutes: 0,
      seconds: 0,
      playbackSpeed: 1.5,
    });
    assert.equal(a.newSeconds, 4800);
    assert.equal(a.deltaSeconds, 2400);
    const b = calculatePlaybackSpeed({
      hours: 2,
      minutes: 0,
      seconds: 0,
      playbackSpeed: 2,
    });
    assert.equal(b.newSeconds, 3600);
  });

  it('60 min @ 0.5× → additional 60 min', () => {
    const r = calculatePlaybackSpeed({
      hours: 1,
      minutes: 0,
      seconds: 0,
      playbackSpeed: 0.5,
    });
    assert.equal(r.newSeconds, 7200);
    assert.equal(r.deltaKind, 'extra');
    assert.equal(r.deltaLabel, 'Additional time');
    assert.equal(r.formattedDelta, '1 hour');
  });

  it('FAQ: 59 min @ 1.5× → 39 min 20 sec', () => {
    const r = calculatePlaybackSpeed({
      hours: 0,
      minutes: 59,
      seconds: 0,
      playbackSpeed: 1.5,
    });
    assert.equal(r.newSeconds, 2360);
    assert.equal(r.formattedNew, '39 minutes, 20 seconds');
  });

  it('FAQ: 40 min @ 1.5× → 26 min 40 sec', () => {
    const r = calculatePlaybackSpeed({
      hours: 0,
      minutes: 40,
      seconds: 0,
      playbackSpeed: 1.5,
    });
    assert.equal(r.newSeconds, 1600);
    assert.equal(r.formattedNew, '26 minutes, 40 seconds');
  });

  it('durationToSeconds and formatDuration', () => {
    assert.equal(durationToSeconds(1, 30, 0), 5400);
    assert.equal(formatDuration(3665), '1 hour, 1 minute, 5 seconds');
    assert.equal(formatDuration(45), '45 seconds');
  });

  it('comparison helper 30 min @ 1.25× = 24 minutes', () => {
    assert.equal(durationAtSpeedMinutes(30, 1.25), '24 minutes');
  });

  it('evaluate accepts HMS and rejects bad speed / minutes', () => {
    const ok = evaluatePlaybackSpeed({
      ...createEmptyInput(),
      hours: '1',
      minutes: '30',
      seconds: '0',
      playbackSpeed: '1.5',
    });
    assert.equal(Object.keys(ok.errors).length, 0);
    assert.ok(ok.result);
    assert.equal(ok.result!.newSeconds, 3600);

    assert.ok(
      evaluatePlaybackSpeed({
        ...createEmptyInput(),
        minutes: '10',
        playbackSpeed: '0',
      }).errors.playbackSpeed
    );
    assert.ok(
      evaluatePlaybackSpeed({
        ...createEmptyInput(),
        minutes: '70',
        playbackSpeed: '1',
      }).errors.minutes
    );
    assert.ok(evaluatePlaybackSpeed(createEmptyInput()).errors.duration);
  });
});

{
  const example = calculatePlaybackSpeed({ ...WORKED_EXAMPLE.inputs });
  assert.equal(example.newSeconds, WORKED_EXAMPLE.outputs.newSeconds);
  assert.equal(example.deltaSeconds, WORKED_EXAMPLE.outputs.deltaSeconds);
  assert.equal(example.formattedNew, WORKED_EXAMPLE.outputs.formattedNew);
  assert.equal(example.formattedDelta, WORKED_EXAMPLE.outputs.formattedDelta);
  assert.equal(example.deltaKind, WORKED_EXAMPLE.outputs.deltaKind);
}

