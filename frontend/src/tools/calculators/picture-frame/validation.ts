import {
  calculateCollageGrid,
  calculatePictureFrame,
  parseLength,
  parsePositiveInt,
} from './calculation';
import type {
  PictureFrameFieldErrors,
  PictureFrameInput,
  PictureFrameResult,
} from './types';

function requireNonNeg(
  raw: string,
  field: string,
  errors: PictureFrameFieldErrors,
  opts?: { allowEmptyAs?: number }
): number | null {
  const t = raw.trim();
  if (!t) {
    if (opts && 'allowEmptyAs' in opts) return opts.allowEmptyAs!;
    errors[field] = 'Enter a number.';
    return null;
  }
  const n = parseLength(raw);
  if (n == null) {
    errors[field] = 'Enter a valid number.';
    return null;
  }
  if (n < 0) {
    errors[field] = 'Cannot be negative.';
    return null;
  }
  return n;
}

export function evaluatePictureFrame(
  input: PictureFrameInput
): { errors: PictureFrameFieldErrors; result: PictureFrameResult | null } {
  const errors: PictureFrameFieldErrors = {};

  let contentW = 0;
  let contentH = 0;
  let contentD = 0;
  let collageWidth: number | null = null;
  let collageHeight: number | null = null;
  let collageCount: number | null = null;

  if (input.frameType === 'collage') {
    const cols = parsePositiveInt(input.collageColumns);
    const rows = parsePositiveInt(input.collageRows);
    if (cols == null) errors.collageColumns = 'Enter an integer ≥ 1.';
    if (rows == null) errors.collageRows = 'Enter an integer ≥ 1.';

    const picW = requireNonNeg(input.collagePicWidth, 'collagePicWidth', errors);
    const picH = requireNonNeg(input.collagePicHeight, 'collagePicHeight', errors);
    const hSp = requireNonNeg(input.horizontalSpacing, 'horizontalSpacing', errors, {
      allowEmptyAs: 0,
    });
    const vSp = requireNonNeg(input.verticalSpacing, 'verticalSpacing', errors, {
      allowEmptyAs: 0,
    });
    contentD =
      requireNonNeg(input.pictureDepth, 'pictureDepth', errors, {
        allowEmptyAs: 0,
      }) ?? 0;

    if (picW != null && picW <= 0) {
      errors.collagePicWidth = 'Must be greater than zero.';
    }
    if (picH != null && picH <= 0) {
      errors.collagePicHeight = 'Must be greater than zero.';
    }

    if (
      cols == null ||
      rows == null ||
      picW == null ||
      picH == null ||
      hSp == null ||
      vSp == null ||
      errors.collagePicWidth ||
      errors.collagePicHeight
    ) {
      return { errors, result: null };
    }

    const grid = calculateCollageGrid({
      columns: cols,
      rows,
      picWidth: picW,
      picHeight: picH,
      hSpacing: hSp,
      vSpacing: vSp,
    });
    contentW = grid.width;
    contentH = grid.height;
    collageWidth = grid.width;
    collageHeight = grid.height;
    collageCount = grid.count;
  } else {
    const w = requireNonNeg(input.pictureWidth, 'pictureWidth', errors);
    const h = requireNonNeg(input.pictureHeight, 'pictureHeight', errors);
    contentD =
      requireNonNeg(input.pictureDepth, 'pictureDepth', errors, {
        allowEmptyAs: 0,
      }) ?? 0;
    if (w == null || h == null) return { errors, result: null };
    if (w <= 0) errors.pictureWidth = 'Must be greater than zero.';
    if (h <= 0) errors.pictureHeight = 'Must be greater than zero.';
    if (errors.pictureWidth || errors.pictureHeight) {
      return { errors, result: null };
    }
    contentW = w;
    contentH = h;
  }

  let matL: number;
  let matR: number;
  let matT: number;
  let matB: number;

  if (input.unequalMargins) {
    matL =
      requireNonNeg(input.matLeft, 'matLeft', errors, { allowEmptyAs: 0 }) ?? 0;
    matR =
      requireNonNeg(input.matRight, 'matRight', errors, { allowEmptyAs: 0 }) ??
      0;
    matT =
      requireNonNeg(input.matTop, 'matTop', errors, { allowEmptyAs: 0 }) ?? 0;
    matB =
      requireNonNeg(input.matBottom, 'matBottom', errors, { allowEmptyAs: 0 }) ??
      0;
    if (errors.matLeft || errors.matRight || errors.matTop || errors.matBottom) {
      return { errors, result: null };
    }
  } else {
    const m = requireNonNeg(input.matMargin, 'matMargin', errors, {
      allowEmptyAs: 0,
    });
    if (m == null) return { errors, result: null };
    matL = matR = matT = matB = m;
  }

  const moulding = requireNonNeg(input.mouldingWidth, 'mouldingWidth', errors, {
    allowEmptyAs: 0,
  });
  const pictureClearance = requireNonNeg(
    input.pictureClearance,
    'pictureClearance',
    errors,
    { allowEmptyAs: 0 }
  );
  const matClearance = requireNonNeg(input.matClearance, 'matClearance', errors, {
    allowEmptyAs: 0,
  });
  const frameClearance = requireNonNeg(
    input.frameClearance,
    'frameClearance',
    errors,
    { allowEmptyAs: 0 }
  );

  if (
    moulding == null ||
    pictureClearance == null ||
    matClearance == null ||
    frameClearance == null
  ) {
    return { errors, result: null };
  }

  const result = calculatePictureFrame({
    frameType: input.frameType,
    unit: input.unit,
    contentWidth: contentW,
    contentHeight: contentH,
    contentDepth: contentD,
    matLeft: matL,
    matRight: matR,
    matTop: matT,
    matBottom: matB,
    moulding,
    pictureClearance,
    matClearance,
    frameClearance,
    collageWidth,
    collageHeight,
    collageCount,
  });

  return { errors, result };
}
