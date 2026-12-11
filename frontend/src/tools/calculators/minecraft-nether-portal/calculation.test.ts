import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  convertHorizontalDistance,
  convertNetherToOverworld,
  convertOverworldToNether,
  generateCoordinateResult,
} from './calculation';
import { evaluateNetherPortal } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('coordinate conversion', () => {
  it('OW 800,70,-400 → Nether 100,70,-50', () => {
    assert.deepEqual(convertOverworldToNether(800, 70, -400), {
      x: 100,
      y: 70,
      z: -50,
    });
  });

  it('OW -800,64,1200 → Nether -100,64,150', () => {
    assert.deepEqual(convertOverworldToNether(-800, 64, 1200), {
      x: -100,
      y: 64,
      z: 150,
    });
  });

  it('Nether 100,70,-50 → OW 800,70,-400', () => {
    assert.deepEqual(convertNetherToOverworld(100, 70, -50), {
      x: 800,
      y: 70,
      z: -400,
    });
  });

  it('Nether -100,64,150 → OW -800,64,1200', () => {
    assert.deepEqual(convertNetherToOverworld(-100, 64, 150), {
      x: -800,
      y: 64,
      z: 1200,
    });
  });

  it('zeros stay zero', () => {
    assert.deepEqual(convertOverworldToNether(0, 64, 0), { x: 0, y: 64, z: 0 });
  });

  it('floor toward −∞ for fractional OW→Nether', () => {
    // −7 / 8 = −0.875 → floor −1
    assert.deepEqual(convertOverworldToNether(-7, 64, 7), {
      x: -1,
      y: 64,
      z: 0,
    });
  });

  it('Y is not scaled', () => {
    const n = convertOverworldToNether(80, 120, 80);
    assert.equal(n.y, 120);
    assert.equal(convertNetherToOverworld(10, 120, 10).y, 120);
  });
});

describe('blocks mode', () => {
  it('1000 OW → 125 Nether', () => {
    const r = convertHorizontalDistance(1000, 'overworld-to-nether');
    assert.equal(r.dest, 125);
  });

  it('125 Nether → 1000 OW', () => {
    const r = convertHorizontalDistance(125, 'nether-to-overworld');
    assert.equal(r.dest, 1000);
  });
});

describe('validation', () => {
  it('defaults evaluate 800→100', () => {
    const { result, errors } = evaluateNetherPortal(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.equal(result?.destination?.x, 100);
    assert.equal(result?.destination?.z, -50);
    assert.equal(result?.destination?.y, 70);
  });

  it('rejects empty X', () => {
    const input = createEmptyInput();
    input.x = '';
    assert.ok(evaluateNetherPortal(input).errors.x);
  });
});

{
  const example = generateCoordinateResult(
    WORKED_EXAMPLE.inputs.x,
    WORKED_EXAMPLE.inputs.y,
    WORKED_EXAMPLE.inputs.z,
    WORKED_EXAMPLE.inputs.direction
  );
  assert.equal(example.destination!.x, WORKED_EXAMPLE.outputs.destinationX);
  assert.equal(example.destination!.y, WORKED_EXAMPLE.outputs.destinationY);
  assert.equal(example.destination!.z, WORKED_EXAMPLE.outputs.destinationZ);
  assert.equal(example.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}
