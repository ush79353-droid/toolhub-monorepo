import assert from 'node:assert/strict';
import {
  calculateLdl,
  CHOL_MG_PER_MMOL,
  TRIG_MG_PER_MMOL,
  friedewaldLdlMgDl,
  martinHopkinsLdlMgDl,
  martinHopkinsNovelFactor,
  FRIEDEWALD_MAX_TG_MGDL,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

// Omni reference example (Friedewald): TC 230, HDL 47, TG 133 → LDL 156.4 mg/dL
const omni = calculateLdl({
  totalCholesterol: 230,
  hdl: 47,
  triglycerides: 133,
  unit: 'mg/dL',
});
assert.ok(omni);
assert.equal(omni.method, 'friedewald');
assert.equal(omni.formattedLdl, '156.4');

assert.equal(friedewaldLdlMgDl(230, 47, 133), 156.4);

// Martin/Hopkins cross-check (Merck / galaxy tools): TC 200, HDL 50, TG 150 → ~124 mg/dL
const mh = martinHopkinsLdlMgDl(200, 50, 150);
assert.ok(mh);
assert.equal(martinHopkinsNovelFactor(150, 150), 5.7);
assert.ok(Math.abs(mh.ldl - 124) < 0.6);

// mmol/L Friedewald path matches mg/dL internal path (NCBI factors)
const mmol = calculateLdl({
  totalCholesterol: 230 / CHOL_MG_PER_MMOL,
  hdl: 47 / CHOL_MG_PER_MMOL,
  triglycerides: 133 / TRIG_MG_PER_MMOL,
  unit: 'mmol/L',
});
assert.ok(mmol);
assert.ok(Math.abs(mmol.ldlMgDl - 156.4) < 0.15);

// TG above Friedewald limit switches to Martin/Hopkins
const highTg = calculateLdl({
  totalCholesterol: 250,
  hdl: 40,
  triglycerides: FRIEDEWALD_MAX_TG_MGDL + 10,
  unit: 'mg/dL',
});
assert.ok(highTg);
assert.equal(highTg.method, 'martin-hopkins');
assert.ok(highTg.novelFactor !== null);

// Invalid: HDL >= TC
assert.equal(
  calculateLdl({
    totalCholesterol: 100,
    hdl: 120,
    triglycerides: 100,
    unit: 'mg/dL',
  }),
  null,
);

// Non-negative guard
assert.equal(
  calculateLdl({
    totalCholesterol: -1,
    hdl: 50,
    triglycerides: 100,
    unit: 'mg/dL',
  }),
  null,
);

{
  const example = calculateLdl(WORKED_EXAMPLE.inputs);
  assert.ok(example);
  assert.ok(Math.abs(example.ldlMgDl - WORKED_EXAMPLE.outputs.ldlMgDl) < 1e-6);
  assert.equal(example.formattedLdl, WORKED_EXAMPLE.outputs.formattedLdl);
  assert.equal(example.unit, WORKED_EXAMPLE.outputs.unit);
  assert.equal(example.method, WORKED_EXAMPLE.outputs.method);
  assert.equal(example.novelFactor, WORKED_EXAMPLE.outputs.novelFactor);
}

console.log('ldl calculation tests ok');
