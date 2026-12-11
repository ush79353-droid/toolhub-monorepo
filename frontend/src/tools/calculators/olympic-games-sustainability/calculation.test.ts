import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateOlympicGamesSustainability,
  roundScore,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateOlympicGamesSustainability', () => {
  it('empty selection → null', () => {
    assert.equal(
      calculateOlympicGamesSustainability({ gamesId: '' }),
      null,
    );
  });

  it('Barcelona 1992 matches Omni dimension scores and published total', () => {
    const r = calculateOlympicGamesSustainability({
      gamesId: 'barcelona-1992',
    });
    assert.ok(r);
    assert.equal(r.ecologicalScore, 73.33);
    assert.equal(r.socialScore, 60);
    assert.equal(r.economicalScore, 33.33);
    assert.equal(r.totalScore, 55.56);
    // Independent check: mean of Omni dimensions ≈ published total
    const mean = (73.33 + 60 + 33.33) / 3;
    assert.ok(Math.abs(mean - r.totalScore) < 0.02);
  });

  it('Salt Lake City 2002 is top rank yellow zone', () => {
    const r = calculateOlympicGamesSustainability({
      gamesId: 'salt-lake-city-2002',
    });
    assert.ok(r);
    assert.equal(r.rank, 1);
    assert.equal(r.zone, 'yellow');
    assert.equal(r.totalScore, 71.11);
    assert.equal(r.totalScore, roundScore((60 + 73.33 + 80) / 3));
  });

  it('Sochi 2014 is least sustainable red zone', () => {
    const r = calculateOlympicGamesSustainability({ gamesId: 'sochi-2014' });
    assert.ok(r);
    assert.equal(r.rank, 18);
    assert.equal(r.zone, 'red');
    assert.equal(r.totalScore, 24.44);
  });

  it('Paris 2024 matches Omni FAQ score 40', () => {
    const r = calculateOlympicGamesSustainability({ gamesId: 'paris-2024' });
    assert.ok(r);
    assert.equal(r.totalScore, 40);
    assert.equal(r.season, 'summer');
  });

  it('WORKED_EXAMPLE matches engine', () => {
    const r = calculateOlympicGamesSustainability({
      gamesId: WORKED_EXAMPLE.inputs.gamesId,
    });
    assert.ok(r);
    assert.equal(r.gamesName, WORKED_EXAMPLE.outputs.gamesName);
    assert.equal(r.season, WORKED_EXAMPLE.outputs.season);
    assert.ok(
      Math.abs(r.ecologicalScore - WORKED_EXAMPLE.outputs.ecologicalScore) <
        1e-6,
    );
    assert.ok(
      Math.abs(r.socialScore - WORKED_EXAMPLE.outputs.socialScore) < 1e-6,
    );
    assert.ok(
      Math.abs(r.economicalScore - WORKED_EXAMPLE.outputs.economicalScore) <
        1e-6,
    );
    assert.ok(
      Math.abs(r.totalScore - WORKED_EXAMPLE.outputs.totalScore) < 1e-6,
    );
    assert.equal(r.rank, WORKED_EXAMPLE.outputs.rank);
    assert.equal(r.zone, WORKED_EXAMPLE.outputs.zone);
  });
});
