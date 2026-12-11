import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  angleRowMin,
  calculateJunctionBox,
  straightPullMin,
} from './calculation';
import { createDefaultInput, type JunctionBoxInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('Junction box NEC 314.28', () => {
  it('straight 2½ in → 20 in', () => {
    assert.equal(straightPullMin(2.5), 20);
  });

  it('Omni angle example → 28 × 16 in', () => {
    assert.equal(angleRowMin([4, 1.5, 1.5, 1]), 28);
    assert.equal(angleRowMin([2, 2, 2]), 16);

    const base = createDefaultInput();
    const result = calculateJunctionBox({
      ...base,
      straightHorizontal: '2.5',
      left: {
        enabled: true,
        rowCount: 1,
        rows: [
          {
            largest: '4',
            additional: ['1.5', '1.5', '1', '', ''],
          },
          base.left.rows[1]!,
          base.left.rows[2]!,
        ],
      },
      bottom: {
        enabled: true,
        rowCount: 1,
        rows: [
          {
            largest: '2',
            additional: ['2', '2', '', '', ''],
          },
          base.bottom.rows[1]!,
          base.bottom.rows[2]!,
        ],
      },
    });
    assert.equal(result.minLengthIn, 28);
    assert.equal(result.minHeightIn, 16);
  });

  it('worked example locked outputs', () => {
    const input = JSON.parse(
      JSON.stringify(WORKED_EXAMPLE.inputs),
    ) as JunctionBoxInput;
    const example = calculateJunctionBox(input);
    assert.equal(example.minLengthIn, WORKED_EXAMPLE.outputs.minLengthIn);
    assert.equal(example.minHeightIn, WORKED_EXAMPLE.outputs.minHeightIn);
    assert.ok(
      Math.abs(example.minLengthMm - WORKED_EXAMPLE.outputs.minLengthMm) < 1e-6,
    );
    assert.ok(
      Math.abs(example.minHeightMm - WORKED_EXAMPLE.outputs.minHeightMm) < 1e-6,
    );
    assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
