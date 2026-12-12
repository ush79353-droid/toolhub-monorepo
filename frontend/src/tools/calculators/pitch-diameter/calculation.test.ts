import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  basicPitchDiameterMm,
  calculatePitchDiameter,
  externalFundamentalDeviationMm,
  internalFundamentalDeviationMm,
  pitchDiameterToleranceMm,
  PITCH_DIAMETER_FACTOR,
} from './calculation';
import { validatePitchDiameterInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('pitch-diameter', () => {
  it('uses d2 = d - 3*sqrt(3)*P/8', () => {
    assert.ok(Math.abs(PITCH_DIAMETER_FACTOR - 0.649519052838329) < 1e-12);
    // M8 × 1.25 → Omni basic d2 ≈ 7.188 mm
    const d2 = basicPitchDiameterMm(8, 1.25);
    assert.ok(Math.abs(d2 - 7.188101183952089) < 1e-12);
  });

  it('applies external 6g limits for M10×1.5', () => {
    // Independent: es_g = -(15+11*1.5)/1000 = -0.0315
    assert.equal(externalFundamentalDeviationMm('g', 1.5), -0.0315);
    // Td2_6 = 90 * 1.5^0.4 * 10^0.1 / 1000
    const td = pitchDiameterToleranceMm('6', 1.5, 10);
    const expectedTd =
      (90 * Math.pow(1.5, 0.4) * Math.pow(10, 0.1)) / 1000;
    assert.ok(Math.abs(td - expectedTd) < 1e-12);

    const basic = 10 - PITCH_DIAMETER_FACTOR * 1.5;
    const result = calculatePitchDiameter({
      mode: 'external',
      pitchMm: 1.5,
      majorDiameterMm: 10,
      externalGrade: '6',
      externalPosition: 'g',
      internalGrade: '6',
      internalPosition: 'H',
    });
    assert.ok(result.external);
    assert.equal(result.internal, null);
    assert.ok(
      Math.abs(result.basicPitchDiameterMm - Math.round(basic * 1e6) / 1e6) <
        1e-9,
    );
    const max = basic - 0.0315;
    const min = max - expectedTd;
    assert.ok(Math.abs(result.external!.maxMm - Math.round(max * 1e6) / 1e6) < 1e-9);
    assert.ok(Math.abs(result.external!.minMm - Math.round(min * 1e6) / 1e6) < 1e-9);
  });

  it('applies internal 6H / 6G deviations separately from external', () => {
    assert.equal(internalFundamentalDeviationMm('H', 1.25), 0);
    assert.equal(internalFundamentalDeviationMm('G', 1.25), (15 + 11 * 1.25) / 1000);

    const h = calculatePitchDiameter({
      mode: 'internal',
      pitchMm: 1.25,
      majorDiameterMm: 8,
      externalGrade: '6',
      externalPosition: 'g',
      internalGrade: '6',
      internalPosition: 'H',
    });
    assert.ok(h.internal);
    assert.equal(h.external, null);
    const basic = basicPitchDiameterMm(8, 1.25);
    const td = pitchDiameterToleranceMm('6', 1.25, 8);
    assert.ok(
      Math.abs(h.internal!.minMm - Math.round(basic * 1e6) / 1e6) < 1e-9,
    );
    assert.ok(
      Math.abs(
        h.internal!.maxMm - Math.round((basic + td) * 1e6) / 1e6,
      ) < 1e-9,
    );

    const g = calculatePitchDiameter({
      mode: 'both',
      pitchMm: 1.25,
      majorDiameterMm: 8,
      externalGrade: '6',
      externalPosition: 'h',
      internalGrade: '6',
      internalPosition: 'G',
    });
    assert.ok(g.external && g.internal);
    assert.equal(g.external.deviationMm, 0);
    assert.ok(g.internal.deviationMm > 0);
  });

  it('rejects blank major diameter and pitch >= diameter', () => {
    const blank = validatePitchDiameterInput(createDefaultInput());
    assert.equal(blank.isValid, false);
    assert.equal(blank.result, null);

    const bad = validatePitchDiameterInput({
      ...createDefaultInput(),
      majorDiameterMm: '1',
      pitchMm: '1.5',
    });
    assert.equal(bad.isValid, false);
    assert.ok(bad.errors.majorDiameterMm);
  });

  it('rejects zero and negative inputs', () => {
    assert.throws(() =>
      calculatePitchDiameter({
        mode: 'external',
        pitchMm: 0,
        majorDiameterMm: 10,
        externalGrade: '6',
        externalPosition: 'g',
        internalGrade: '6',
        internalPosition: 'H',
      }),
    );
  });
});

{
  const example = calculatePitchDiameter(WORKED_EXAMPLE.inputs);
  assert.ok(
    Math.abs(
      example.basicPitchDiameterMm - WORKED_EXAMPLE.outputs.basicPitchDiameterMm,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(example.threadHeightMm - WORKED_EXAMPLE.outputs.threadHeightMm) <
      1e-6,
  );
  assert.ok(
    Math.abs(
      example.basicMinorDiameterMm - WORKED_EXAMPLE.outputs.basicMinorDiameterMm,
    ) < 1e-6,
  );
  assert.ok(example.external);
  assert.ok(
    Math.abs(example.external!.maxMm - WORKED_EXAMPLE.outputs.externalMaxMm) <
      1e-6,
  );
  assert.ok(
    Math.abs(example.external!.minMm - WORKED_EXAMPLE.outputs.externalMinMm) <
      1e-6,
  );
  assert.ok(
    Math.abs(
      example.external!.deviationMm - WORKED_EXAMPLE.outputs.externalDeviationMm,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(
      example.external!.toleranceMm - WORKED_EXAMPLE.outputs.externalToleranceMm,
    ) < 1e-6,
  );
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('pitch-diameter/calculation.test.ts: ok');
