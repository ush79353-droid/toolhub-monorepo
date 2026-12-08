import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateWastewater } from './calculation';
import { createDefaultInput } from './types';

describe('calculateWastewater', () => {
  it('F/M BOD: 0.2 g/L effluent × 1000 m³/d, F/M 0.4, V=500 → MLVSS 1 g/L', () => {
    const r = calculateWastewater({
      ...createDefaultInput(),
      mode: 'fm',
      demand: 'bod',
      untreatedBodGL: '0.3',
      treatedBodGL: '0.1',
      effluentFlowM3d: '1000',
      volumeKnown: 'yes',
      volumeM3: '500',
      fmBod: '0.4',
    });
    assert.equal(r.primaryEffluentBodGL, 0.2);
    assert.equal(r.bodLoadKgD, 200);
    assert.equal(r.mlvssBodKg, 500);
    assert.equal(r.mlvssBodGL, 1);
  });

  it('HRT = volume / flow', () => {
    const r = calculateWastewater({
      ...createDefaultInput(),
      mode: 'hrt',
      volumeKnown: 'yes',
      volumeM3: '1200',
      flowThroughM3d: '400',
    });
    assert.equal(r.hrtDays, 3);
  });

  it('SVI = settled / MLSS', () => {
    const r = calculateWastewater({
      ...createDefaultInput(),
      mode: 'svi',
      mlssGL: '2',
      settledSolidsMlL: '200',
    });
    assert.equal(r.svi, 100);
  });
});
