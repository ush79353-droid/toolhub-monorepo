import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateAudiobookSpeed,
  calculateListeningTime,
  calculateTimeSaved,
  calculateTimeSavedPercentage,
  formatDuration,
  requiredPlaybackSpeed,
  validateAudiobookInput,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateAudiobookSpeed } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('audiobook-speed-calculator', () => {
  it('10h at 1× / 1.25× / 1.5× / 1.75× / 2×', () => {
    assert.equal(calculateListeningTime(10, 1), 10);
    assert.equal(calculateListeningTime(10, 1.25), 8);
    assert.ok(Math.abs(calculateListeningTime(10, 1.5) - 20 / 3) < 1e-12);
    assert.ok(Math.abs(calculateListeningTime(10, 1.75) - 10 / 1.75) < 1e-12);
    assert.equal(calculateListeningTime(10, 2), 5);
  });

  it('fixture A: 10h @ 1.5×', () => {
    const r = calculateAudiobookSpeed({
      audiobookLength: 10,
      playbackSpeed: 1.5,
    });
    assert.equal(r.formattedListeningDuration, '6 hours 40 minutes');
    assert.equal(r.formattedTimeSaved, '3 hours 20 minutes');
    assert.ok(Math.abs(r.timeSavedPercentage - 100 / 3) < 1e-9);
    assert.equal(r.formattedPercentage, '33.33%');
  });

  it('fixture B: 10h @ 2×', () => {
    const r = calculateAudiobookSpeed({
      audiobookLength: 10,
      playbackSpeed: 2,
    });
    assert.equal(r.formattedListeningDuration, '5 hours');
    assert.equal(r.formattedTimeSaved, '5 hours');
    assert.equal(r.timeSavedPercentage, 50);
  });

  it('fixture C: 12h @ 1.5×', () => {
    const r = calculateAudiobookSpeed({
      audiobookLength: 12,
      playbackSpeed: 1.5,
    });
    assert.equal(r.listeningDurationHours, 8);
    assert.equal(r.timeSavedHours, 4);
  });

  it('8h @ 2×, 5h @ 1.25×, 1h @ 2×, 0.5h @ 1.5×', () => {
    assert.equal(calculateListeningTime(8, 2), 4);
    assert.equal(calculateListeningTime(5, 1.25), 4);
    assert.equal(calculateListeningTime(1, 2), 0.5);
    assert.ok(Math.abs(calculateListeningTime(0.5, 1.5) - 1 / 3) < 1e-12);
  });

  it('formatDuration edges', () => {
    assert.equal(formatDuration(1.5), '1 hour 30 minutes');
    assert.equal(formatDuration(2.25), '2 hours 15 minutes');
    assert.equal(formatDuration(0.5), '30 minutes');
    assert.equal(formatDuration(0.25), '15 minutes');
    assert.equal(formatDuration(0), '0 minutes');
  });

  it('speeds below 1× → extra time', () => {
    const r = calculateAudiobookSpeed({
      audiobookLength: 10,
      playbackSpeed: 0.5,
    });
    assert.equal(r.listeningDurationHours, 20);
    assert.equal(r.timeSavedHours, -10);
    assert.equal(r.isExtraTime, true);
    assert.ok(r.timeSavedPercentage < 0);
  });

  it('percentage and required speed', () => {
    assert.ok(Math.abs(calculateTimeSavedPercentage(1.25) - 20) < 1e-9);
    assert.ok(Math.abs(calculateTimeSavedPercentage(1.5) - 100 / 3) < 1e-9);
    assert.equal(calculateTimeSavedPercentage(2), 50);
    assert.equal(requiredPlaybackSpeed(10, 5), 2);
    assert.equal(calculateTimeSaved(10, 2), 5);
  });

  it('validate and evaluate', () => {
    assert.equal(
      validateAudiobookInput({ audiobookLength: 10, playbackSpeed: 1.5 }),
      true
    );
    assert.equal(
      validateAudiobookInput({ audiobookLength: 0, playbackSpeed: 1 }),
      false
    );

    const ok = evaluateAudiobookSpeed(createEmptyInput());
    assert.equal(ok.result?.formattedListeningDuration, '6 hours 40 minutes');

    const empty = evaluateAudiobookSpeed({
      audiobookLength: '',
      playbackSpeed: '1',
    });
    assert.ok(empty.errors.audiobookLength);
    assert.equal(empty.result, null);

    const zeroSpeed = evaluateAudiobookSpeed({
      audiobookLength: '10',
      playbackSpeed: '0',
    });
    assert.ok(zeroSpeed.errors.playbackSpeed);
  });
});

{
  const example = calculateAudiobookSpeed(WORKED_EXAMPLE.inputs);
  assert.equal(
    example.originalDurationHours,
    WORKED_EXAMPLE.outputs.originalDurationHours,
  );
  assert.ok(
    Math.abs(
      example.listeningDurationHours - WORKED_EXAMPLE.outputs.listeningDurationHours,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(example.timeSavedHours - WORKED_EXAMPLE.outputs.timeSavedHours) < 1e-6,
  );
  assert.ok(
    Math.abs(
      example.timeSavedPercentage - WORKED_EXAMPLE.outputs.timeSavedPercentage,
    ) < 1e-6,
  );
  assert.equal(
    example.formattedOriginalDuration,
    WORKED_EXAMPLE.outputs.formattedOriginalDuration,
  );
  assert.equal(
    example.formattedListeningDuration,
    WORKED_EXAMPLE.outputs.formattedListeningDuration,
  );
  assert.equal(
    example.formattedTimeSaved,
    WORKED_EXAMPLE.outputs.formattedTimeSaved,
  );
  assert.equal(
    example.formattedPercentage,
    WORKED_EXAMPLE.outputs.formattedPercentage,
  );
  assert.equal(example.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
  assert.equal(example.isExtraTime, WORKED_EXAMPLE.outputs.isExtraTime);
}
