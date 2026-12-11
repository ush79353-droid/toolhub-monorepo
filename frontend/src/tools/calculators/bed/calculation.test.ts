import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateBed,
  computeBed,
  computeEqd2,
  fromGy,
  toGy,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('BED / EQD2', () => {
  it('short schedule: 60 Gy / 2 Gy, α/β=10 → BED 72, EQD2 60', () => {
    assert.equal(computeBed(60, 2, 10, 'short', null), 72);
    assert.equal(computeEqd2(60, 2, 10), 60);
    const result = calculateBed({
      duration: 'short',
      alphaBeta: 10,
      dosePerFraction: 2,
      dosePerFractionUnit: 'Gy',
      totalDose: 60,
      totalDoseUnit: 'Gy',
      doseRateFactor: null,
      resultUnit: 'Gy',
    });
    assert.ok(result);
    assert.equal(result!.bedGy, 72);
    assert.equal(result!.eqd2Gy, 60);
  });

  it('late tissue α/β=3: 50 Gy / 2 Gy → BED 250/3, EQD2 50', () => {
    assert.equal(computeBed(50, 2, 3, 'short', null), 50 * (1 + 2 / 3));
    assert.equal(computeEqd2(50, 2, 3), 50);
  });

  it('long fraction with g=0.5 reduces BED vs short', () => {
    const short = computeBed(60, 2, 10, 'short', null);
    const long = computeBed(60, 2, 10, 'long', 0.5);
    assert.equal(short, 72);
    assert.equal(long, 66);
  });

  it('cGy inputs convert to Gy before LQ math', () => {
    assert.equal(toGy(200, 'cGy'), 2);
    assert.equal(fromGy(72, 'cGy'), 7200);
    const result = calculateBed({
      duration: 'short',
      alphaBeta: 10,
      dosePerFraction: 200,
      dosePerFractionUnit: 'cGy',
      totalDose: 6000,
      totalDoseUnit: 'cGy',
      doseRateFactor: null,
      resultUnit: 'cGy',
    });
    assert.ok(result);
    assert.equal(result!.bedGy, 72);
    assert.equal(result!.bedDisplay, 7200);
  });

  it('rejects non-positive α/β or doses', () => {
    assert.equal(
      calculateBed({
        duration: 'short',
        alphaBeta: 0,
        dosePerFraction: 2,
        dosePerFractionUnit: 'Gy',
        totalDose: 60,
        totalDoseUnit: 'Gy',
        doseRateFactor: null,
        resultUnit: 'Gy',
      }),
      null,
    );
  });

  it('long mode requires valid g in (0, 1]', () => {
    assert.equal(
      calculateBed({
        duration: 'long',
        alphaBeta: 10,
        dosePerFraction: 2,
        dosePerFractionUnit: 'Gy',
        totalDose: 60,
        totalDoseUnit: 'Gy',
        doseRateFactor: null,
        resultUnit: 'Gy',
      }),
      null,
    );
    assert.equal(
      calculateBed({
        duration: 'long',
        alphaBeta: 10,
        dosePerFraction: 2,
        dosePerFractionUnit: 'Gy',
        totalDose: 60,
        totalDoseUnit: 'Gy',
        doseRateFactor: 1.2,
        resultUnit: 'Gy',
      }),
      null,
    );
  });

  it('worked example locks', () => {
    const result = calculateBed({ ...WORKED_EXAMPLE.inputs });
    assert.ok(result);
    assert.equal(result.bedGy, WORKED_EXAMPLE.outputs.bedGy);
    assert.equal(result.eqd2Gy, WORKED_EXAMPLE.outputs.eqd2Gy);
    assert.equal(result.formattedBed, WORKED_EXAMPLE.outputs.formattedBed);
    assert.equal(result.formattedEqd2, WORKED_EXAMPLE.outputs.formattedEqd2);
  });
});
