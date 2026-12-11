import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateCfmFromRoomFt,
  calculateCfmFromRoomM,
  M3S_PER_CFM,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('CFM calculator', () => {
  it('Omni 20×15×8 ft @ 6 ACH → 240 CFM', () => {
    assert.equal(calculateCfmFromRoomFt(20, 15, 8, 6), 240);
  });

  it('SI room matches CFM conversion', () => {
    const lengthM = 20 * 0.3048;
    const widthM = 15 * 0.3048;
    const heightM = 8 * 0.3048;
    const r = calculateCfmFromRoomM(lengthM, widthM, heightM, 6);
    assert.ok(Math.abs(r.cfm - 240) < 0.05);
    assert.ok(Math.abs(r.airflowM3s - 240 * M3S_PER_CFM) < 1e-6);
  });

  it('worked example matches engine', () => {
    const cfm = calculateCfmFromRoomFt(
      WORKED_EXAMPLE.inputs.lengthFt,
      WORKED_EXAMPLE.inputs.widthFt,
      WORKED_EXAMPLE.inputs.heightFt,
      WORKED_EXAMPLE.inputs.ach,
    );
    assert.equal(cfm, WORKED_EXAMPLE.outputs.cfm);
  });
});
