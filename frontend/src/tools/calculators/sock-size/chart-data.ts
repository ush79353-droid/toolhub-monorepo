/**
 * Omega sock size charts (v1) — common US retail sock ranges mapped to
 * approximate shoe-size and foot-length windows.
 *
 * Important: sock size labels (e.g. 9–11) are NOT the same as shoe size 9–11.
 * Brands, stretch, and styles (athletic, dress, compression) vary widely.
 */

import type { SockRangeEntry } from './types';

export const CHART_SOURCE =
  'Omega sock chart v1 (2026-11): common US retail sock ranges vs approximate US/UK/EU shoe and foot-length windows. Brands vary — always check the pack chart.';

export const CHART_VERSION = 'omega-sock-v1-2026-11';

/** Adult women — US women's shoe windows. */
export const WOMEN_SOCK_CHART: readonly SockRangeEntry[] = [
  {
    sockLabel: '4–6',
    generalSize: 'XS',
    usShoeMin: 4,
    usShoeMax: 6,
    ukMin: 2,
    ukMax: 4,
    euMin: 35,
    euMax: 37,
    footMinMm: 210,
    footMaxMm: 230,
  },
  {
    sockLabel: '6–8',
    generalSize: 'S',
    usShoeMin: 6,
    usShoeMax: 8,
    ukMin: 4,
    ukMax: 6,
    euMin: 37,
    euMax: 39,
    footMinMm: 230,
    footMaxMm: 245,
  },
  {
    sockLabel: '8–10',
    generalSize: 'M',
    usShoeMin: 8,
    usShoeMax: 10,
    ukMin: 6,
    ukMax: 8,
    euMin: 39,
    euMax: 41,
    footMinMm: 245,
    footMaxMm: 265,
  },
  {
    sockLabel: '9–11',
    generalSize: 'M',
    usShoeMin: 9,
    usShoeMax: 11,
    ukMin: 7,
    ukMax: 9,
    euMin: 40,
    euMax: 42,
    footMinMm: 255,
    footMaxMm: 275,
  },
  {
    sockLabel: '10–12',
    generalSize: 'L',
    usShoeMin: 10,
    usShoeMax: 12,
    ukMin: 8,
    ukMax: 10,
    euMin: 41,
    euMax: 43,
    footMinMm: 265,
    footMaxMm: 285,
  },
];

/** Adult men — US men's shoe windows. */
export const MEN_SOCK_CHART: readonly SockRangeEntry[] = [
  {
    sockLabel: '6–8',
    generalSize: 'S',
    usShoeMin: 6,
    usShoeMax: 8,
    ukMin: 5.5,
    ukMax: 7.5,
    euMin: 39,
    euMax: 41,
    footMinMm: 240,
    footMaxMm: 260,
  },
  {
    sockLabel: '8–10',
    generalSize: 'M',
    usShoeMin: 8,
    usShoeMax: 10,
    ukMin: 7.5,
    ukMax: 9.5,
    euMin: 41,
    euMax: 43,
    footMinMm: 260,
    footMaxMm: 280,
  },
  {
    sockLabel: '9–11',
    generalSize: 'M',
    usShoeMin: 9,
    usShoeMax: 11,
    ukMin: 8.5,
    ukMax: 10.5,
    euMin: 42,
    euMax: 44.5,
    footMinMm: 270,
    footMaxMm: 290,
  },
  {
    sockLabel: '10–13',
    generalSize: 'L',
    usShoeMin: 10,
    usShoeMax: 13,
    ukMin: 9.5,
    ukMax: 12.5,
    euMin: 43,
    euMax: 47,
    footMinMm: 280,
    footMaxMm: 310,
  },
  {
    sockLabel: '12–15',
    generalSize: 'XL',
    usShoeMin: 12,
    usShoeMax: 15,
    ukMin: 11.5,
    ukMax: 14.5,
    euMin: 46,
    euMax: 49,
    footMinMm: 300,
    footMaxMm: 330,
  },
];

/**
 * Children — foot-length primary; US kids shoe windows are approximate.
 * Youth rows use youth US numbering (1–7), not little-kid 1–13.
 */
export const CHILD_SOCK_CHART: readonly SockRangeEntry[] = [
  {
    sockLabel: '0–12 mo',
    generalSize: 'Newborn',
    band: 'Infant',
    usShoeMin: 0,
    usShoeMax: 3,
    ukMin: 0,
    ukMax: 2.5,
    euMin: 15,
    euMax: 19,
    footMinMm: 90,
    footMaxMm: 115,
  },
  {
    sockLabel: '12–24 mo',
    generalSize: 'Toddler',
    band: 'Toddler',
    usShoeMin: 3,
    usShoeMax: 6,
    ukMin: 2.5,
    ukMax: 5.5,
    euMin: 19,
    euMax: 23,
    footMinMm: 115,
    footMaxMm: 140,
  },
  {
    sockLabel: '2T–3T',
    generalSize: 'XS',
    band: 'Toddler',
    usShoeMin: 6,
    usShoeMax: 9,
    ukMin: 5.5,
    ukMax: 8.5,
    euMin: 23,
    euMax: 26,
    footMinMm: 140,
    footMaxMm: 160,
  },
  {
    sockLabel: '4–6 (kids)',
    generalSize: 'S',
    band: 'Little kid',
    usShoeMin: 9,
    usShoeMax: 12,
    ukMin: 8.5,
    ukMax: 11.5,
    euMin: 26,
    euMax: 30,
    footMinMm: 160,
    footMaxMm: 185,
  },
  {
    sockLabel: '6–8 (kids)',
    generalSize: 'M',
    band: 'Little kid',
    usShoeMin: 12,
    usShoeMax: 13,
    ukMin: 11.5,
    ukMax: 13,
    euMin: 30,
    euMax: 32,
    footMinMm: 185,
    footMaxMm: 200,
  },
  {
    sockLabel: '9–11 (youth)',
    generalSize: 'L',
    band: 'Big kid / Youth',
    usShoeMin: 1,
    usShoeMax: 4,
    ukMin: 1,
    ukMax: 3.5,
    euMin: 32,
    euMax: 36,
    footMinMm: 200,
    footMaxMm: 220,
  },
  {
    sockLabel: '10–13 (youth)',
    generalSize: 'XL',
    band: 'Big kid / Youth',
    usShoeMin: 4,
    usShoeMax: 7,
    ukMin: 3.5,
    ukMax: 6.5,
    euMin: 36,
    euMax: 39,
    footMinMm: 220,
    footMaxMm: 245,
  },
];

export function getWomenSockChart(): readonly SockRangeEntry[] {
  return WOMEN_SOCK_CHART;
}

export function getMenSockChart(): readonly SockRangeEntry[] {
  return MEN_SOCK_CHART;
}

export function getChildSockChart(): readonly SockRangeEntry[] {
  return CHILD_SOCK_CHART;
}
