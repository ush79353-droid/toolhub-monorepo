/**
 * Wainscoting layout (Omni construction reference).
 * Shadow box (end margins = s): L = n·w + (n+1)·s
 * Recessed with end margins e: L = n·w + (n+1)·s + 2·e
 * Vertical: H = c + t + h + br + b
 */

export type WainscotingType = 'shadow-box' | 'recessed';

export interface WainscotingResult {
  wallLengthM: number;
  panels: number;
  spacingCm: number;
  panelWidthCm: number;
  endMarginCm: number;
  chairRailHeightCm: number;
  capDepthCm: number;
  topMarginCm: number;
  bottomMarginCm: number;
  baseboardCm: number;
  panelHeightCm: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export const SOURCE_NOTE =
  'Shadow box: L=n·w+(n+1)·s. Recessed: +2·end margins. Vertical H=c+t+h+br+b.';

export const DISCLAIMER =
  'Educational layout worksheet. Dry-fit before cutting finished mouldings.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateWainscoting(input: {
  type: WainscotingType;
  wallLengthM: number | null;
  panels: number | null;
  spacingCm: number | null;
  panelWidthCm: number | null;
  endMarginCm: number;
  chairRailHeightCm: number | null;
  capDepthCm: number | null;
  topMarginCm: number | null;
  bottomMarginCm: number | null;
  baseboardCm: number | null;
  panelHeightCm: number | null;
}): WainscotingResult {
  let Lcm = input.wallLengthM === null ? null : input.wallLengthM * 100;
  const n = input.panels;
  let s = input.spacingCm;
  let w = input.panelWidthCm;
  const e = input.endMarginCm;

  if (n !== null && n >= 1 && Number.isInteger(n)) {
    if (Lcm !== null && s !== null && w === null && s >= 0 && Lcm > 0) {
      w =
        input.type === 'shadow-box'
          ? (Lcm - (n + 1) * s) / n
          : (Lcm - (n + 1) * s - 2 * e) / n;
    } else if (
      Lcm !== null &&
      w !== null &&
      s === null &&
      w > 0 &&
      Lcm > 0
    ) {
      s =
        input.type === 'shadow-box'
          ? (Lcm - n * w) / (n + 1)
          : (Lcm - n * w - 2 * e) / (n + 1);
    } else if (
      s !== null &&
      w !== null &&
      Lcm === null &&
      s >= 0 &&
      w > 0
    ) {
      Lcm =
        input.type === 'shadow-box'
          ? n * w + (n + 1) * s
          : n * w + (n + 1) * s + 2 * e;
    }
  }

  let H = input.chairRailHeightCm;
  let c = input.capDepthCm;
  let t = input.topMarginCm;
  let br = input.bottomMarginCm;
  let b = input.baseboardCm;
  let h = input.panelHeightCm;

  const parts: Record<'c' | 't' | 'h' | 'br' | 'b', number | null> = {
    c,
    t,
    h,
    br,
    b,
  };
  const partKeys = Object.keys(parts) as (keyof typeof parts)[];
  const missingParts = partKeys.filter((k) => parts[k] === null);

  if (H !== null && missingParts.length === 1) {
    const sumOthers = partKeys
      .filter((k) => k !== missingParts[0])
      .reduce((acc, k) => acc + (parts[k] as number), 0);
    parts[missingParts[0]] = H - sumOthers;
    c = parts.c;
    t = parts.t;
    h = parts.h;
    br = parts.br;
    b = parts.b;
  } else if (
    H === null &&
    c !== null &&
    t !== null &&
    h !== null &&
    br !== null &&
    b !== null
  ) {
    H = c + t + h + br + b;
  }

  if (
    Lcm === null ||
    n === null ||
    s === null ||
    w === null ||
    H === null ||
    c === null ||
    t === null ||
    br === null ||
    b === null ||
    h === null
  ) {
    throw new Error(
      'Enter enough horizontal (L,n,s,w) and vertical (H,c,t,h,br,b) values to solve the layout.',
    );
  }
  if (
    !(n >= 1) ||
    !Number.isInteger(n) ||
    !(w > 0) ||
    !(s >= 0) ||
    !(H > 0) ||
    !(h > 0)
  ) {
    throw new Error('Invalid panel count or dimensions.');
  }

  return {
    wallLengthM: round(Lcm / 100, 6),
    panels: n,
    spacingCm: round(s, 4),
    panelWidthCm: round(w, 4),
    endMarginCm: round(input.type === 'shadow-box' ? s : e, 4),
    chairRailHeightCm: round(H, 4),
    capDepthCm: round(c, 4),
    topMarginCm: round(t, 4),
    bottomMarginCm: round(br, 4),
    baseboardCm: round(b, 4),
    panelHeightCm: round(h, 4),
    interpretation: `${n} panels @ ${round(w, 2)} cm with ${round(s, 2)} cm spacing on ${round(Lcm / 100, 3)} m; panel height ${round(h, 2)} cm.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
