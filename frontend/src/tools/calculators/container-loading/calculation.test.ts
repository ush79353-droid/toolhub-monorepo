import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateBestArrangement,
  calculateContainerVolume,
  calculatePackageVolume,
  calculateTheoreticalVolumeCapacity,
  convertLengthToMeters,
  convertVolumeToCubicFeet,
  countPackagesInBox,
  generateContainerLoadingResult,
  getPackageOrientations,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('conversions', () => {
  it('length and volume units', () => {
    assert.equal(convertLengthToMeters(100, 'cm'), 1);
    assert.ok(Math.abs(convertVolumeToCubicFeet(1) - 35.3146667) < 1e-6);
  });
});

describe('volumes', () => {
  it('20ft approx volume', () => {
    const v = calculateContainerVolume(5.9, 2.35, 2.39);
    assert.ok(Math.abs(v - 5.9 * 2.35 * 2.39) < 1e-12);
  });

  it('package volume', () => {
    assert.ok(
      Math.abs(
        calculatePackageVolume(0.4, 0.3, 0.25) - 0.03
      ) < 1e-12
    );
  });
});

describe('orientations', () => {
  it('returns up to 6 unique orientations', () => {
    assert.equal(getPackageOrientations(1, 2, 3, false).length, 6);
    assert.equal(getPackageOrientations(1, 1, 1, false).length, 1);
    assert.equal(getPackageOrientations(1, 2, 3, true).length, 1);
  });

  it('picks denser orientation when helpful', () => {
    // Container 2×1×1, package 1×1×0.5 — locked vs rotated
    const locked = calculateBestArrangement(2, 1, 1, 1, 1, 0.5, {
      lockOrientation: true,
    });
    assert.equal(locked.total, 4); // 2×1×2
    const free = calculateBestArrangement(2, 1, 1, 1, 1, 0.5, {
      lockOrientation: false,
    });
    assert.ok(free.total >= locked.total);
  });

  it('floor grid count', () => {
    const r = countPackagesInBox(5.9, 2.35, 2.39, 0.4, 0.3, 0.25);
    assert.equal(r.alongL, Math.floor(5.9 / 0.4));
    assert.equal(r.alongW, Math.floor(2.35 / 0.3));
    assert.equal(r.alongH, Math.floor(2.39 / 0.25));
    assert.equal(r.total, r.alongL * r.alongW * r.alongH);
  });
});

describe('theoretical vs physical', () => {
  it('volume capacity is only an upper bound', () => {
    const cVol = 33.2;
    const pVol = 0.03;
    const theo = calculateTheoreticalVolumeCapacity(cVol, pVol)!;
    const phys = calculateBestArrangement(5.9, 2.35, 2.39, 0.4, 0.3, 0.25);
    assert.ok(theo >= phys.total);
  });
});

describe('5×5×5 inch packages in 20ft', () => {
  it('computes a finite physical count', () => {
    const side = convertLengthToMeters(5, 'in');
    const r = generateContainerLoadingResult({
      containerPreset: '20ft',
      containerLength: 5.9,
      containerWidth: 2.35,
      containerHeight: 2.39,
      containerLengthUnit: 'm',
      payloadKg: 21700,
      packages: [
        {
          id: '1',
          name: 'Cube',
          length: 5,
          width: 5,
          height: 5,
          lengthUnit: 'in',
          weight: 0.5,
          weightUnit: 'kg',
          quantity: 1_000_000,
          lockOrientation: false,
          stackable: true,
          maxStackLayers: null,
        },
      ],
    });
    assert.ok(r.totalLoaded > 0);
    assert.equal(r.totalLoaded, r.packages[0]!.arrangement!.total);
    assert.ok(Math.abs(r.packages[0]!.volumeM3 - side ** 3) < 1e-12);
    assert.equal(r.overPayload, false);
  });
});

describe('payload warning', () => {
  it('flags over payload', () => {
    const r = generateContainerLoadingResult({
      containerPreset: '20ft',
      containerLength: 5.9,
      containerWidth: 2.35,
      containerHeight: 2.39,
      containerLengthUnit: 'm',
      payloadKg: 100,
      packages: [
        {
          id: '1',
          name: 'Heavy',
          length: 1,
          width: 1,
          height: 1,
          lengthUnit: 'm',
          weight: 80,
          weightUnit: 'kg',
          quantity: 10,
          lockOrientation: false,
          stackable: true,
          maxStackLayers: null,
        },
      ],
    });
    // Only 2 fit by volume dims in 5.9×2.35×2.39 for 1m cubes? alongL=5, W=2, H=2 = 20
    // weight 80*loaded — if loaded >= 2, over 100
    assert.ok(r.totalLoaded >= 1);
    if (r.totalCargoWeightKg > 100) {
      assert.equal(r.overPayload, true);
    }
  });
});

{
  const r = generateContainerLoadingResult({
    ...WORKED_EXAMPLE.inputs,
    packages: WORKED_EXAMPLE.inputs.packages.map((pkg) => ({ ...pkg })),
  });
  assert.equal(r.containerLabel, WORKED_EXAMPLE.outputs.containerLabel);
  assert.ok(
    Math.abs(r.containerLengthM - WORKED_EXAMPLE.outputs.containerLengthM) <
      1e-6,
  );
  assert.ok(
    Math.abs(r.containerWidthM - WORKED_EXAMPLE.outputs.containerWidthM) <
      1e-6,
  );
  assert.ok(
    Math.abs(r.containerHeightM - WORKED_EXAMPLE.outputs.containerHeightM) <
      1e-6,
  );
  assert.ok(
    Math.abs(r.containerVolumeM3 - WORKED_EXAMPLE.outputs.containerVolumeM3) <
      1e-6,
  );
  assert.ok(
    Math.abs(r.containerVolumeFt3 - WORKED_EXAMPLE.outputs.containerVolumeFt3) <
      1e-6,
  );
  assert.equal(r.payloadLimitKg, WORKED_EXAMPLE.outputs.payloadLimitKg);
  assert.equal(r.totalLoaded, WORKED_EXAMPLE.outputs.totalLoaded);
  assert.equal(r.totalRequested, WORKED_EXAMPLE.outputs.totalRequested);
  assert.equal(r.totalUnloaded, WORKED_EXAMPLE.outputs.totalUnloaded);
  assert.ok(
    Math.abs(r.usedVolumeM3 - WORKED_EXAMPLE.outputs.usedVolumeM3) < 1e-6,
  );
  assert.ok(
    Math.abs(r.remainingVolumeM3 - WORKED_EXAMPLE.outputs.remainingVolumeM3) <
      1e-6,
  );
  assert.ok(
    Math.abs(r.utilizationPct - WORKED_EXAMPLE.outputs.utilizationPct) < 1e-6,
  );
  assert.equal(
    r.theoreticalVolumeCap,
    WORKED_EXAMPLE.outputs.theoreticalVolumeCap,
  );
  assert.equal(r.totalCargoWeightKg, WORKED_EXAMPLE.outputs.totalCargoWeightKg);
  assert.equal(r.remainingPayloadKg, WORKED_EXAMPLE.outputs.remainingPayloadKg);
  assert.equal(r.overPayload, WORKED_EXAMPLE.outputs.overPayload);
  assert.equal(r.packages[0]!.loaded, WORKED_EXAMPLE.outputs.packageLoaded);
  assert.equal(
    r.packages[0]!.arrangement!.alongL,
    WORKED_EXAMPLE.outputs.arrangementAlongL,
  );
  assert.equal(
    r.packages[0]!.arrangement!.alongW,
    WORKED_EXAMPLE.outputs.arrangementAlongW,
  );
  assert.equal(
    r.packages[0]!.arrangement!.alongH,
    WORKED_EXAMPLE.outputs.arrangementAlongH,
  );
  assert.equal(
    r.packages[0]!.arrangement!.total,
    WORKED_EXAMPLE.outputs.arrangementTotal,
  );
  assert.equal(r.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}
