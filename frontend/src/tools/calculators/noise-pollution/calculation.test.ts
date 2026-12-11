import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  allowableExposureHours,
  calculateNoisePollution,
  formatDuration,
  splitDuration,
} from './calculation';
import { validateNoisePollutionInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('NIOSH noise exposure duration', () => {
  it('85 dBA → 8 hours', () => {
    assert.equal(allowableExposureHours(85), 8);
    const result = calculateNoisePollution({ levelDba: '85' });
    assert.ok(result);
    assert.equal(result!.hoursPart, 8);
    assert.equal(result!.minutesPart, 0);
    assert.equal(result!.secondsPart, 0);
  });

  it('88 dBA → 4 hours', () => {
    assert.equal(allowableExposureHours(88), 4);
  });

  it('91 dBA → 2 hours', () => {
    assert.equal(allowableExposureHours(91), 2);
    const result = calculateNoisePollution({ levelDba: '91' });
    assert.ok(result);
    assert.equal(result!.formattedDuration, '2 hours');
  });

  it('94 dBA → 1 hour', () => {
    assert.equal(allowableExposureHours(94), 1);
  });

  it('95 dBA → ≈0.7937 h (not the screenshot 2 h)', () => {
    const hours = allowableExposureHours(95);
    assert.ok(Math.abs(hours - 8 * 2 ** (-10 / 3)) < 1e-12);
    assert.ok(hours < 0.8 && hours > 0.79);
  });

  it('formats mixed h/m/s without false sub-second claims', () => {
    const split = splitDuration(1.5);
    assert.equal(split.hoursPart, 1);
    assert.equal(split.minutesPart, 30);
    assert.equal(split.secondsPart, 0);
    assert.equal(formatDuration(0, 0, 45), '45 seconds');
  });
});

describe('noise validation', () => {
  it('empty → no result', () => {
    const v = validateNoisePollutionInput(createDefaultInput());
    assert.equal(v.result, null);
    assert.equal(v.errors.levelDba, undefined);
  });

  it('out of range → error', () => {
    const v = validateNoisePollutionInput({ levelDba: '200' });
    assert.equal(v.result, null);
    assert.ok(v.errors.levelDba);
  });

  it('valid → result', () => {
    const v = validateNoisePollutionInput({ levelDba: '85' });
    assert.ok(v.result);
    assert.equal(v.isValid, true);
  });
});

{
  const worked = calculateNoisePollution({
    levelDba: WORKED_EXAMPLE.inputs.levelDba,
  });
  assert.ok(worked);
  assert.equal(worked.levelDba, WORKED_EXAMPLE.outputs.levelDba);
  assert.equal(worked.hours, WORKED_EXAMPLE.outputs.hours);
  assert.equal(worked.hoursPart, WORKED_EXAMPLE.outputs.hoursPart);
  assert.equal(worked.minutesPart, WORKED_EXAMPLE.outputs.minutesPart);
  assert.equal(worked.secondsPart, WORKED_EXAMPLE.outputs.secondsPart);
  assert.equal(worked.formattedDuration, WORKED_EXAMPLE.outputs.formattedDuration);
}
