import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateCricketChirpThermometer } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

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

const worked = calculateCricketChirpThermometer({
  formula: WORKED_EXAMPLE.inputs.formula,
  chirps: WORKED_EXAMPLE.inputs.chirps,
  intervalSec: WORKED_EXAMPLE.inputs.intervalSec,
});
assert.equal(worked.chirpsPerMin, WORKED_EXAMPLE.outputs.chirpsPerMin);
assert.ok(Math.abs(worked.tempF - WORKED_EXAMPLE.outputs.tempF) < 1e-6);
assert.ok(Math.abs(worked.tempC - WORKED_EXAMPLE.outputs.tempC) < 1e-6);
assert.equal(worked.interpretation, WORKED_EXAMPLE.outputs.interpretation);

console.log('cricket-chirp-thermometer/calculation.test.ts: ok');
