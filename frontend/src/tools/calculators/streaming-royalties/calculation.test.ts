import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  averageSongMinutes,
  calculateEstimatedRoyaltiesUsd,
  calculateEstimatedStreams,
  calculateListeningMinutes,
  convertListeningTimeToHours,
  generateStreamingRoyaltiesResult,
} from './calculation';
import { AVERAGE_SONG_SECONDS, getStreamingServiceRate } from './platforms';
import { createEmptyInput } from './types';
import { evaluateStreamingRoyalties } from './validation';

describe('streaming-royalties-calculator', () => {
  it('converts days to hours and minutes', () => {
    assert.equal(convertListeningTimeToHours(2, 'hours'), 2);
    assert.equal(convertListeningTimeToHours(1, 'days'), 24);
    assert.equal(calculateListeningMinutes(2), 120);
  });

  it('estimates streams from 226.93 s average track', () => {
    assert.ok(
      Math.abs(averageSongMinutes() - AVERAGE_SONG_SECONDS / 60) < 1e-12
    );
    // 1 hour = 60 minutes → streams = 60 / (226.93/60)
    const streams = calculateEstimatedStreams(60);
    const expected = 60 / (AVERAGE_SONG_SECONDS / 60);
    assert.ok(Math.abs(streams - expected) < 1e-9);
  });

  it('uses platform-specific rates', () => {
    const spotify = getStreamingServiceRate('spotify');
    const apple = getStreamingServiceRate('apple-music');
    assert.ok(apple.usdPerStream > spotify.usdPerStream);

    const streams = 1000;
    assert.equal(
      calculateEstimatedRoyaltiesUsd(streams, spotify.usdPerStream),
      3.8
    );
  });

  it('10 hours Spotify monthly listening produces finite USD royalty', () => {
    const r = generateStreamingRoyaltiesResult({
      platform: 'spotify',
      listeningValue: 10,
      timeUnit: 'hours',
      currency: 'USD',
      rates: { USD: 1 },
    });
    assert.equal(r.listeningHours, 10);
    assert.ok(r.estimatedStreams > 0);
    assert.ok(r.royaltiesUsd > 0);
    assert.equal(r.currency, 'USD');
  });

  it('evaluate default; reject negative listening', () => {
    const ok = evaluateStreamingRoyalties(createEmptyInput(), { USD: 1 });
    assert.ok(ok.result);
    assert.equal(ok.result!.platform, 'spotify');

    const bad = evaluateStreamingRoyalties(
      { ...createEmptyInput(), listeningTime: '-1' },
      { USD: 1 }
    );
    assert.equal(bad.result, null);
  });
});
