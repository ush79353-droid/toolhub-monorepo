import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateLogWeight, huberVolumeM3 } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('log-weight', () => {
  it('Huber cylinder: ds=dl=0.3 m, L=3 m', () => {
    const v = huberVolumeM3(3, 0.3, 0.3, null);
    assert.equal(Math.round(v * 1e6) / 1e6, 0.212058);
  });

  it('Alder red 736.8 kg/m³ → ~156.24 kg per piece', () => {
    const r = calculateLogWeight({
      densityKgM3: 736.8,
      shape: 'log',
      diameterSmallCm: 30,
      diameterLargeCm: 30,
      diameterMidCm: null,
      lengthM: 3,
      boardThicknessCm: null,
      boardWidthCm: null,
      quantityMode: 'count',
      quantity: 1,
      stackWidthM: null,
      stackHeightM: null,
    });
    assert.equal(Math.round(r.weightPerPieceKg * 100) / 100, 156.24);
    assert.equal(r.totalWeightKg, r.weightPerPieceKg);
  });

  it('board volume and stack count', () => {
    const r = calculateLogWeight({
      densityKgM3: 736.8,
      shape: 'board',
      diameterSmallCm: null,
      diameterLargeCm: null,
      diameterMidCm: null,
      lengthM: 2,
      boardThicknessCm: 5,
      boardWidthCm: 20,
      quantityMode: 'stack',
      quantity: null,
      stackWidthM: 1,
      stackHeightM: 0.5,
    });
    assert.equal(r.volumePerPieceM3, 0.02);
    assert.equal(r.pieceCount, 50);
    assert.equal(r.totalVolumeM3, 1);
  });
});

{
  const r = calculateLogWeight({ ...WORKED_EXAMPLE.inputs });
  assert.ok(Math.abs(r.densityKgM3 - WORKED_EXAMPLE.outputs.densityKgM3) < 1e-6);
  assert.ok(
    Math.abs(r.volumePerPieceM3 - WORKED_EXAMPLE.outputs.volumePerPieceM3) < 1e-6,
  );
  assert.ok(
    Math.abs(r.weightPerPieceKg - WORKED_EXAMPLE.outputs.weightPerPieceKg) < 1e-6,
  );
  assert.equal(r.pieceCount, WORKED_EXAMPLE.outputs.pieceCount);
  assert.ok(
    Math.abs(r.totalVolumeM3 - WORKED_EXAMPLE.outputs.totalVolumeM3) < 1e-6,
  );
  assert.ok(
    Math.abs(r.totalWeightKg - WORKED_EXAMPLE.outputs.totalWeightKg) < 1e-6,
  );
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('log-weight/calculation.test.ts: ok');
