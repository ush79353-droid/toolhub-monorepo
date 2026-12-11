import assert from 'node:assert/strict';
import {
  calculateMaskVsNoMask,
  cumulativeSecondary,
  effectiveR,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

assert.ok(Math.abs(cumulativeSecondary(2.5) - 20.01440644275711) < 1e-6);
assert.equal(Math.round(cumulativeSecondary(2.5)), 20);

assert.ok(Math.abs(effectiveR(2.5, 1, 0.8, true) - 0.1) < 1e-12);
assert.ok(Math.abs(effectiveR(2.5, 1, 0.8, false) - 0.5) < 1e-12);

{
  const r = calculateMaskVsNoMask({
    wearsMask: true,
    filtrationFraction: 0.8,
    r0: 2.5,
    adoptionFraction: 1,
  });
  assert.ok(Math.abs(r.re - 0.1) < 1e-12);
  assert.equal(Math.round(r.peopleProtected), 20);
  assert.equal(Math.round(r.livesSaved), 1);
}

{
  const zeroP = calculateMaskVsNoMask({
    wearsMask: true,
    filtrationFraction: 0.8,
    r0: 2.5,
    adoptionFraction: 0,
  });
  assert.ok(Math.abs(zeroP.re - 2.5) < 1e-12);
  assert.ok(
    zeroP.points.every((p) => Math.abs(p.withMask - p.withoutMask) < 1e-9),
  );
}

{
  const zeroE = calculateMaskVsNoMask({
    wearsMask: true,
    filtrationFraction: 0,
    r0: 2.5,
    adoptionFraction: 1,
  });
  assert.ok(
    zeroE.points.every((p) => Math.abs(p.withMask - p.withoutMask) < 1e-9),
  );
}

{
  const worked = calculateMaskVsNoMask({
    wearsMask: WORKED_EXAMPLE.inputs.wearsMask,
    filtrationFraction: WORKED_EXAMPLE.inputs.filtrationFraction,
    r0: WORKED_EXAMPLE.inputs.r0,
    adoptionFraction: WORKED_EXAMPLE.inputs.adoptionFraction,
  });
  assert.ok(Math.abs(worked.re - WORKED_EXAMPLE.outputs.re) < 1e-6);
  assert.ok(
    Math.abs(
      worked.peopleWithoutMask - WORKED_EXAMPLE.outputs.peopleWithoutMask,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(worked.peopleWithMask - WORKED_EXAMPLE.outputs.peopleWithMask) <
      1e-6,
  );
  assert.ok(
    Math.abs(
      worked.peopleProtected - WORKED_EXAMPLE.outputs.peopleProtected,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(worked.livesSaved - WORKED_EXAMPLE.outputs.livesSaved) < 1e-6,
  );
}

console.log('mask-vs-no-mask calculation.test.ts: ok');
