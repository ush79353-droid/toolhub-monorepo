import assert from 'node:assert/strict';
import { calculateCoronavirusSwissCheese } from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

// Defaults → no reduction
{
  const r = calculateCoronavirusSwissCheese(createDefaultInput());
  assert.match(r.headline, /not reduced in any way/i);
  assert.equal(r.activeLayers.length, 0);
}

// Fully protected
{
  const r = calculateCoronavirusSwissCheese({
    meMask: 'yes',
    meHands: 'yes',
    meEyes: 'yes',
    otherMask: 'yes',
    otherHands: 'yes',
    distance: 'over6ft',
  });
  assert.equal(r.activeLayers.length, 6);
  assert.match(r.headline, /complementary layers/i);
  assert.doesNotMatch(r.headline, /\d+%/);
}

// Single layer toggles add that layer only
{
  for (const patch of [
    { meMask: 'yes' as const },
    { meHands: 'yes' as const },
    { meEyes: 'yes' as const },
    { otherMask: 'yes' as const },
    { otherHands: 'yes' as const },
    { distance: 'over6ft' as const },
  ]) {
    const r = calculateCoronavirusSwissCheese({
      ...createDefaultInput(),
      ...patch,
    });
    assert.equal(r.activeLayers.length, 1);
  }
}

{
  const r = calculateCoronavirusSwissCheese({ ...WORKED_EXAMPLE.inputs });
  assert.equal(r.activeLayers.length, WORKED_EXAMPLE.outputs.activeLayerCount);
  assert.equal(
    r.inactiveLayers.length,
    WORKED_EXAMPLE.outputs.inactiveLayerCount
  );
  assert.equal(r.headline, WORKED_EXAMPLE.outputs.headline);
}

console.log('coronavirus-swiss-cheese calculation.test.ts: ok');
