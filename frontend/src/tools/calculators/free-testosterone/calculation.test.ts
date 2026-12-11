import assert from 'node:assert/strict';
import {
  albuminToMolPerL,
  calculateFreeTestosterone,
  NGDL_TO_NMOL_L,
  solveFreeTestosteroneMolPerL,
  testosteroneToMolPerL,
} from './calculation';
import { createDefaultInput } from './types';
import { validateFreeTestosteroneInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.ok(Math.abs(NGDL_TO_NMOL_L - 0.03467) < 1e-4);

const albMol = albuminToMolPerL(4.3, 'g/dL');
assert.ok(Math.abs(albMol - 4.3 * 10 / 69000) < 1e-12);

// Unit equivalence: 400 ng/dL ↔ nmol/L
const ttMolNg = testosteroneToMolPerL(400, 'ng/dL');
const ttMolNmol = testosteroneToMolPerL(400 * NGDL_TO_NMOL_L, 'nmol/L');
assert.ok(Math.abs(ttMolNg - ttMolNmol) < 1e-18);

const fixture = calculateFreeTestosterone({
  albumin: 4.3,
  albuminUnit: 'g/dL',
  totalTestosterone: 400,
  testosteroneUnit: 'ng/dL',
  shbg: 40,
  shbgUnit: 'nmol/L',
});
assert.ok(fixture);
assert.ok(fixture.freeNgDl > 5 && fixture.freeNgDl < 10);
assert.ok(fixture.bioavailableNgDl > fixture.freeNgDl);
assert.ok(fixture.freePercent > 0 && fixture.freePercent < 5);
assert.ok(fixture.bioavailablePercent > fixture.freePercent);

const F = solveFreeTestosteroneMolPerL(
  testosteroneToMolPerL(400, 'ng/dL'),
  40e-9,
  albMol,
);
assert.ok(F !== null && F! > 0);

const blank = validateFreeTestosteroneInput({
  ...createDefaultInput(),
  albumin: '',
});
assert.equal(blank.isValid, false);

const ok = validateFreeTestosteroneInput({
  ...createDefaultInput(),
  totalTestosterone: '400',
  shbg: '40',
});
assert.equal(ok.isValid, true);
assert.ok(ok.result);

const zeroTt = validateFreeTestosteroneInput({
  ...createDefaultInput(),
  totalTestosterone: '0',
  shbg: '40',
});
assert.equal(zeroTt.isValid, false);

{
  const example = calculateFreeTestosterone({
    albumin: WORKED_EXAMPLE.inputs.albumin,
    albuminUnit: WORKED_EXAMPLE.inputs.albuminUnit,
    totalTestosterone: WORKED_EXAMPLE.inputs.totalTestosterone,
    testosteroneUnit: WORKED_EXAMPLE.inputs.testosteroneUnit,
    shbg: WORKED_EXAMPLE.inputs.shbg,
    shbgUnit: WORKED_EXAMPLE.inputs.shbgUnit,
  });
  assert.ok(example);
  assert.ok(
    Math.abs(example!.freeNgDl - WORKED_EXAMPLE.outputs.freeNgDl) < 1e-6,
  );
  assert.ok(
    Math.abs(example!.freePercent - WORKED_EXAMPLE.outputs.freePercent) < 1e-6,
  );
  assert.ok(
    Math.abs(
      example!.bioavailableNgDl - WORKED_EXAMPLE.outputs.bioavailableNgDl,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(
      example!.bioavailablePercent -
        WORKED_EXAMPLE.outputs.bioavailablePercent,
    ) < 1e-6,
  );
  assert.equal(example!.formattedFree, WORKED_EXAMPLE.outputs.formattedFree);
  assert.equal(
    example!.formattedBioavailable,
    WORKED_EXAMPLE.outputs.formattedBioavailable,
  );
  assert.equal(
    example!.formattedFreePercent,
    WORKED_EXAMPLE.outputs.formattedFreePercent,
  );
  assert.equal(
    example!.formattedBioavailablePercent,
    WORKED_EXAMPLE.outputs.formattedBioavailablePercent,
  );
}

console.log('free-testosterone calculation.test.ts: ok');
