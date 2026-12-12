import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateCollageGrid,
  calculatePictureFrame,
  convertMeasurement,
  convertToInches,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluatePictureFrame } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('picture-frame', () => {
  it('8×10 in with 2 in mat and 0.75 moulding', () => {
    // opening = 8×10, mat outer = 12×14, frame open = 12×14, outer = 13.5×15.5
    const r = calculatePictureFrame({
      frameType: 'picture',
      unit: 'in',
      contentWidth: 8,
      contentHeight: 10,
      contentDepth: 0,
      matLeft: 2,
      matRight: 2,
      matTop: 2,
      matBottom: 2,
      moulding: 0.75,
      pictureClearance: 0,
      matClearance: 0,
      frameClearance: 0,
      collageWidth: null,
      collageHeight: null,
      collageCount: null,
    });
    assert.equal(r.openingWidth, 8);
    assert.equal(r.openingHeight, 10);
    assert.equal(r.matOuterWidth, 12);
    assert.equal(r.matOuterHeight, 14);
    assert.equal(r.outerWidth, 13.5);
    assert.equal(r.outerHeight, 15.5);
    assert.equal(r.perimeter, 2 * (13.5 + 15.5));
    assert.equal(r.pictureArea, 80);
  });

  it('unequal mats', () => {
    const r = calculatePictureFrame({
      frameType: 'picture',
      unit: 'in',
      contentWidth: 10,
      contentHeight: 8,
      contentDepth: 0,
      matLeft: 1,
      matRight: 3,
      matTop: 2,
      matBottom: 4,
      moulding: 1,
      pictureClearance: 0,
      matClearance: 0,
      frameClearance: 0,
      collageWidth: null,
      collageHeight: null,
      collageCount: null,
    });
    assert.equal(r.matOuterWidth, 14);
    assert.equal(r.matOuterHeight, 14);
    assert.equal(r.outerWidth, 16);
    assert.equal(r.outerHeight, 16);
  });

  it('picture clearance enlarges opening once', () => {
    const r = calculatePictureFrame({
      frameType: 'picture',
      unit: 'in',
      contentWidth: 8,
      contentHeight: 10,
      contentDepth: 0,
      matLeft: 0,
      matRight: 0,
      matTop: 0,
      matBottom: 0,
      moulding: 0,
      pictureClearance: 0.125,
      matClearance: 0,
      frameClearance: 0,
      collageWidth: null,
      collageHeight: null,
      collageCount: null,
    });
    assert.equal(r.openingWidth, 8.25);
    assert.equal(r.outerWidth, 8.25);
  });

  it('collage 2×2 grid', () => {
    const g = calculateCollageGrid({
      columns: 2,
      rows: 2,
      picWidth: 4,
      picHeight: 6,
      hSpacing: 0.5,
      vSpacing: 0.5,
    });
    assert.equal(g.width, 8.5);
    assert.equal(g.height, 12.5);
    assert.equal(g.count, 4);
  });

  it('collage through evaluate', () => {
    const input = createEmptyInput();
    input.frameType = 'collage';
    input.collageColumns = '2';
    input.collageRows = '2';
    input.collagePicWidth = '4';
    input.collagePicHeight = '6';
    input.horizontalSpacing = '0.5';
    input.verticalSpacing = '0.5';
    input.matMargin = '1';
    input.mouldingWidth = '0.5';
    const { result, errors } = evaluatePictureFrame(input);
    assert.deepEqual(errors, {});
    assert.ok(result);
    assert.equal(result!.collageWidth, 8.5);
    assert.equal(result!.collageHeight, 12.5);
    // mat +2 → 10.5 × 14.5; moulding +1 → 11.5 × 15.5
    assert.equal(result!.matOuterWidth, 10.5);
    assert.equal(result!.outerWidth, 11.5);
    assert.equal(result!.outerHeight, 15.5);
  });

  it('rejects zero columns', () => {
    const input = createEmptyInput();
    input.frameType = 'collage';
    input.collageColumns = '0';
    const { result, errors } = evaluatePictureFrame(input);
    assert.equal(result, null);
    assert.ok(errors.collageColumns);
  });

  it('unit conversion mm→in', () => {
    assert.ok(Math.abs(convertToInches(25.4, 'mm') - 1) < 1e-12);
    assert.ok(Math.abs(convertMeasurement(1, 'ft', 'in') - 12) < 1e-12);
    assert.ok(Math.abs(convertMeasurement(2.54, 'cm', 'in') - 1) < 1e-12);
  });

  it('rejects negative picture width', () => {
    const input = createEmptyInput();
    input.pictureWidth = '-1';
    const { result, errors } = evaluatePictureFrame(input);
    assert.equal(result, null);
    assert.ok(errors.pictureWidth);
  });

  it('default empty input evaluates', () => {
    const { result, errors } = evaluatePictureFrame(createEmptyInput());
    assert.deepEqual(errors, {});
    assert.ok(result);
    assert.equal(result!.outerWidth, 13.5);
  });
});

{
  const example = calculatePictureFrame(WORKED_EXAMPLE.inputs);
  assert.equal(example.openingWidth, WORKED_EXAMPLE.outputs.openingWidth);
  assert.equal(example.openingHeight, WORKED_EXAMPLE.outputs.openingHeight);
  assert.equal(example.matOuterWidth, WORKED_EXAMPLE.outputs.matOuterWidth);
  assert.equal(example.matOuterHeight, WORKED_EXAMPLE.outputs.matOuterHeight);
  assert.equal(example.outerWidth, WORKED_EXAMPLE.outputs.outerWidth);
  assert.equal(example.outerHeight, WORKED_EXAMPLE.outputs.outerHeight);
  assert.equal(example.perimeter, WORKED_EXAMPLE.outputs.perimeter);
  assert.equal(example.pictureArea, WORKED_EXAMPLE.outputs.pictureArea);
}
