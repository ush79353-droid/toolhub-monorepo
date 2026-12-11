import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateFullStacks,
  calculateRemainingItems,
  calculateTotalItems,
  calculateTotalSlots,
  generateItemsToStacksResult,
  generateStacksToItemsResult,
} from './calculation';
import { evaluateMinecraftStack } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('items to stacks', () => {
  const cases: Array<[number, number, number, number, number]> = [
    [64, 64, 1, 0, 1],
    [65, 64, 1, 1, 2],
    [128, 64, 2, 0, 2],
    [250, 64, 3, 58, 4],
    [1000, 64, 15, 40, 16],
    [100, 16, 6, 4, 7],
    [10, 1, 10, 0, 10],
    [0, 64, 0, 0, 0],
    [1, 64, 0, 1, 1],
    [63, 64, 0, 63, 1],
  ];

  for (const [n, s, full, rem, slots] of cases) {
    it(`${n} @ ${s} → ${full} full, ${rem} rem, ${slots} slots`, () => {
      assert.equal(calculateFullStacks(n, s), full);
      assert.equal(calculateRemainingItems(n, s), rem);
      assert.equal(calculateTotalSlots(n, s), slots);
      const r = generateItemsToStacksResult(n, s);
      assert.equal(r.fullStacks, full);
      assert.equal(r.remainingItems, rem);
      assert.equal(r.totalSlots, slots);
      assert.equal(r.totalCapacity, slots * s);
      assert.equal(r.unusedCapacity, slots * s - n);
    });
  }
});

describe('stacks to items', () => {
  it('10×64 + 20 = 660', () => {
    assert.equal(calculateTotalItems(10, 64, 20), 660);
    const r = generateStacksToItemsResult(10, 64, 20);
    assert.equal(r.totalItems, 660);
  });
});

describe('validation', () => {
  it('defaults 250 @ 64', () => {
    const { result, errors } = evaluateMinecraftStack(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.equal(result?.fullStacks, 3);
    assert.equal(result?.remainingItems, 58);
    assert.equal(result?.totalSlots, 4);
  });

  it('rejects partial ≥ stack size', () => {
    const input = createEmptyInput();
    input.mode = 'stacks-to-items';
    input.partialItems = '64';
    const { result, errors } = evaluateMinecraftStack(input);
    assert.equal(result, null);
    assert.ok(errors.partialItems);
  });

  it('rejects decimals', () => {
    const input = createEmptyInput();
    input.totalItems = '10.5';
    assert.ok(evaluateMinecraftStack(input).errors.totalItems);
  });
});

{
  const example = generateItemsToStacksResult(
    WORKED_EXAMPLE.inputs.totalItems,
    WORKED_EXAMPLE.inputs.stackSize
  );
  assert.equal(example.fullStacks, WORKED_EXAMPLE.outputs.fullStacks);
  assert.equal(example.remainingItems, WORKED_EXAMPLE.outputs.remainingItems);
  assert.equal(example.totalSlots, WORKED_EXAMPLE.outputs.totalSlots);
  assert.equal(example.totalCapacity, WORKED_EXAMPLE.outputs.totalCapacity);
  assert.equal(example.unusedCapacity, WORKED_EXAMPLE.outputs.unusedCapacity);
  assert.equal(example.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}
