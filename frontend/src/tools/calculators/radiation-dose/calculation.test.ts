import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  US_AVERAGE_MREM,
  calculateRadiationDose,
  mremToMsv,
} from './calculation';
import { createDefaultInput } from './types';
import { validateRadiationDoseInput } from './validation';

describe('Radiation dose annual sum', () => {
  it('default natural baseline → 287 mrem/year', () => {
    const r = calculateRadiationDose(createDefaultInput());
    assert.ok(r);
    assert.equal(r!.totalMrem, 287);
    assert.equal(r!.vsUsAverage, 'lower');
    assert.equal(r!.usAverageMrem, US_AVERAGE_MREM);
    assert.equal(mremToMsv(287), 2.87);
  });

  it('one abdomen CT adds 1000 mrem', () => {
    const r = calculateRadiationDose({
      ...createDefaultInput(),
      ctAbdomenCount: '1',
    });
    assert.ok(r);
    assert.equal(r!.totalMrem, 1287);
    assert.equal(r!.categories.medical, 1000);
  });

  it('20 cigarettes/day → +280 mrem everyday', () => {
    const r = calculateRadiationDose({
      ...createDefaultInput(),
      cigarettesPerDay: '20',
    });
    assert.ok(r);
    assert.equal(r!.categories.everyday, 280);
    assert.equal(r!.totalMrem, 567);
  });

  it('1000 miles flight → +1 mrem travel', () => {
    const r = calculateRadiationDose({
      ...createDefaultInput(),
      travelDistance: '1000',
      travelUnit: 'mi',
    });
    assert.ok(r);
    assert.equal(r!.categories.travel, 1);
  });
});

describe('Radiation dose validation', () => {
  it('defaults validate', () => {
    const v = validateRadiationDoseInput(createDefaultInput());
    assert.ok(v.result);
    assert.equal(v.result!.formattedTotalMrem, '287');
  });

  it('rejects negative cosmic', () => {
    const v = validateRadiationDoseInput({
      ...createDefaultInput(),
      cosmicMrem: '-1',
    });
    assert.equal(v.result, null);
    assert.ok(v.errors.cosmicMrem);
  });
});
