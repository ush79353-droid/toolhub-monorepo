import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateWallpaper } from './calculation';

describe('wallpaper', () => {
  it('matches Omni FAQ: 28 m² / 6×1.5 m → 4 rolls', () => {
    const r = calculateWallpaper({
      projectType: 'custom-area',
      lengthM: null,
      widthM: null,
      heightM: 2.5,
      roomSurfaceAreaM2: 28,
      doorCount: 0,
      doorHeightCm: 200,
      doorWidthCm: 90,
      doorsAreaOverrideM2: 0,
      windowCount: 0,
      windowHeightCm: 120,
      windowWidthCm: 90,
      windowsAreaOverrideM2: 0,
      rollLengthM: 6,
      rollWidthM: 1.5,
      patternRepeatM: 0.01,
      costPerRoll: 1200,
    });
    // h'=ceil(2.5/0.01)*0.01=2.5; adj=28; 28/9=3.111… → 4
    assert.equal(r.rolls, 4);
    assert.equal(r.adjustedRoomAreaM2, 28);
    assert.equal(r.totalCost, 4800);
  });

  it('applies pattern repeat waste on rectangular room', () => {
    const r = calculateWallpaper({
      projectType: 'rectangular',
      lengthM: 5,
      widthM: 4,
      heightM: 2.5,
      roomSurfaceAreaM2: null,
      doorCount: 1,
      doorHeightCm: 200,
      doorWidthCm: 90,
      doorsAreaOverrideM2: null,
      windowCount: 1,
      windowHeightCm: 120,
      windowWidthCm: 90,
      windowsAreaOverrideM2: null,
      rollLengthM: 10,
      rollWidthM: 0.53,
      patternRepeatM: 0.64,
      costPerRoll: null,
    });
    // gross 45; openings 1.8+1.08=2.88; net 42.12
    // h'=ceil(2.5/0.64)*0.64=2.56; adj=42.12*(2.56/2.5)=43.13088
    // rolls=ceil(43.13088/5.3)=9
    assert.equal(r.grossAreaM2, 45);
    assert.equal(r.netAreaM2, 42.12);
    assert.equal(r.adjustedHeightM, 2.56);
    assert.equal(r.rolls, 9);
  });
});
