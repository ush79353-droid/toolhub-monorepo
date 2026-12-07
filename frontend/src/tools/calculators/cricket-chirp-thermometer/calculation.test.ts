import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateCricketChirpThermometer } from './calculation';

describe('cricket-chirp-thermometer', () => {
  it('Omni example: 120 chirps/min basic → 70 °F', () => {
    const r = calculateCricketChirpThermometer({
      formula: 'basic',
      chirps: 120,
      intervalSec: '60',
    });
    assert.ok(Math.abs(r.tempF - 70) < 1e-6);
    assert.ok(Math.abs(r.tempC - ((70 - 32) * 5) / 9) < 1e-3);
  });

  it('15-sec count scales to per-minute', () => {
    const r = calculateCricketChirpThermometer({
      formula: 'field',
      chirps: 30,
      intervalSec: '15',
    });
    assert.equal(r.chirpsPerMin, 120);
    assert.ok(Math.abs(r.tempF - 70) < 1e-6);
  });

  it('rejects fractional chirps', () => {
    assert.throws(() =>
      calculateCricketChirpThermometer({
        formula: 'snowy_tree',
        chirps: 12.5,
        intervalSec: '15',
      }),
    );
  });
});
