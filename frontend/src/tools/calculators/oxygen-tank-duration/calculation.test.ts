import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateOxygenDurationMinutes,
  formatOxygenDuration,
  generateOxygenTankResult,
} from './calculation';
import { getTankConfiguration, OXYGEN_TANKS } from './tanks';
import { createEmptyInput } from './types';
import { evaluateOxygenTank } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('oxygen-tank-duration', () => {
  it('E tank CF 0.28; 2000 psi @ 2 LPM → 280 min / 4h 40m', () => {
    const e = getTankConfiguration('E');
    assert.equal(e.capacityLiters, 680);
    assert.equal(e.conversionFactor, 0.28);
    const minutes = calculateOxygenDurationMinutes(2000, 0.28, 2);
    assert.equal(minutes, 280);
    assert.equal(formatOxygenDuration(280), '4 hours 40 minutes');
    const r = generateOxygenTankResult({
      tankCode: 'E',
      pressurePsi: 2000,
      flowLpm: 2,
    });
    assert.equal(r.remainingMinutes, 280);
    assert.equal(r.durationLabel, '4 hours 40 minutes');
  });

  it('duration formatting edges', () => {
    assert.equal(formatOxygenDuration(60), '1 hour');
    assert.equal(formatOxygenDuration(90), '1 hour 30 minutes');
    assert.equal(formatOxygenDuration(125), '2 hours 5 minutes');
    assert.equal(formatOxygenDuration(1), '1 minute');
    assert.equal(formatOxygenDuration(0), '0 minutes');
  });

  it('tank chart covers C–K including M60', () => {
    const codes = OXYGEN_TANKS.map((t) => t.tankCode);
    assert.deepEqual(codes, [
      'C',
      'D',
      'E',
      'F',
      'M',
      'M60',
      'H',
      'J',
      'K',
    ]);
    assert.equal(getTankConfiguration('C').conversionFactor, 0.085);
    assert.equal(getTankConfiguration('D').conversionFactor, 0.16);
    assert.equal(getTankConfiguration('F').conversionFactor, 0.68);
    assert.equal(getTankConfiguration('M').conversionFactor, 1.56);
    assert.equal(getTankConfiguration('M60').conversionFactor, 0.77);
    assert.equal(getTankConfiguration('H').conversionFactor, 3.14);
    assert.equal(getTankConfiguration('J').conversionFactor, 3.4);
    assert.equal(getTankConfiguration('K').conversionFactor, 3.55);
  });

  it('zero pressure → 0 minutes', () => {
    const r = generateOxygenTankResult({
      tankCode: 'E',
      pressurePsi: 0,
      flowLpm: 2,
    });
    assert.equal(r.remainingMinutes, 0);
    assert.equal(r.durationLabel, '0 minutes');
  });

  it('evaluate requires pressure and flow; default tank E', () => {
    const blank = evaluateOxygenTank(createEmptyInput());
    assert.equal(blank.result, null);
    assert.ok(blank.errors.pressurePsi);
    assert.ok(blank.errors.flowLpm);
    assert.equal(createEmptyInput().tankCode, 'E');

    const badFlow = evaluateOxygenTank({
      tankCode: 'E',
      pressurePsi: '2000',
      flowLpm: '0',
    });
    assert.equal(badFlow.result, null);
    assert.ok(badFlow.errors.flowLpm);

    const ok = evaluateOxygenTank({
      tankCode: 'D',
      pressurePsi: '1000',
      flowLpm: '5',
    });
    assert.ok(ok.result);
    assert.equal(ok.result!.remainingMinutes, (1000 * 0.16) / 5);
  });

  it('rejects negative pressure and missing tank', () => {
    const neg = evaluateOxygenTank({
      tankCode: 'E',
      pressurePsi: '-10',
      flowLpm: '2',
    });
    assert.equal(neg.result, null);
    assert.ok(neg.errors.pressurePsi);
  });
});

{
  const example = generateOxygenTankResult(WORKED_EXAMPLE.inputs);
  assert.equal(example.remainingMinutes, WORKED_EXAMPLE.outputs.remainingMinutes);
  assert.equal(
    example.remainingMinutesRounded,
    WORKED_EXAMPLE.outputs.remainingMinutesRounded,
  );
  assert.equal(example.durationLabel, WORKED_EXAMPLE.outputs.durationLabel);
  assert.equal(example.conversionFactor, WORKED_EXAMPLE.outputs.conversionFactor);
}
