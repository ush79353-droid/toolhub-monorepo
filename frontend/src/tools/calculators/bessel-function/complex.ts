/** Minimal complex arithmetic for Bessel evaluation. */

export interface C {
  re: number;
  im: number;
}

export const C0: C = { re: 0, im: 0 };
export const C1: C = { re: 1, im: 0 };

export function c(re: number, im = 0): C {
  return { re, im };
}

export function cAdd(a: C, b: C): C {
  return { re: a.re + b.re, im: a.im + b.im };
}

export function cSub(a: C, b: C): C {
  return { re: a.re - b.re, im: a.im - b.im };
}

export function cMul(a: C, b: C): C {
  return {
    re: a.re * b.re - a.im * b.im,
    im: a.re * b.im + a.im * b.re,
  };
}

export function cScale(a: C, s: number): C {
  return { re: a.re * s, im: a.im * s };
}

export function cDiv(a: C, b: C): C | null {
  const d = b.re * b.re + b.im * b.im;
  if (!(d > 0) || !Number.isFinite(d)) return null;
  return {
    re: (a.re * b.re + a.im * b.im) / d,
    im: (a.im * b.re - a.re * b.im) / d,
  };
}

export function cAbs(a: C): number {
  return Math.hypot(a.re, a.im);
}

export function cPowReal(base: C, exp: number): C | null {
  const r = cAbs(base);
  if (r === 0) {
    if (exp > 0) return C0;
    if (exp === 0) return C1;
    return null;
  }
  const theta = Math.atan2(base.im, base.re);
  const mag = r ** exp;
  if (!Number.isFinite(mag)) return null;
  return { re: mag * Math.cos(exp * theta), im: mag * Math.sin(exp * theta) };
}

export function cIsFinite(a: C): boolean {
  return Number.isFinite(a.re) && Number.isFinite(a.im);
}

export function cNearZero(a: C, eps = 1e-15): boolean {
  return cAbs(a) < eps;
}
