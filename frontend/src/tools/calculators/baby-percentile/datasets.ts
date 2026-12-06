/** WHO Child Growth Standards LMS (completed months 0–24).
 * WFA: re-exported from weight-percentile (0–60 table, used through month 24).
 * LHFA & HCFA: RCPCH mirror of WHO expanded tables (WHO2006.csv).
 * Official:
 * - https://www.who.int/tools/child-growth-standards/standards/length-height-for-age
 * - https://www.who.int/tools/child-growth-standards/standards/head-circumference-for-age
 * - https://www.who.int/tools/child-growth-standards/standards/weight-for-age
 * Computation: WHO Child Growth Standards — Methods and development (LMS).
 */

export interface WhoLms {
  readonly L: number;
  readonly M: number;
  readonly S: number;
}

export const WHO_BABY_AGE_MONTHS_MIN = 0;
export const WHO_BABY_AGE_MONTHS_MAX = 24;

import {
  WHO_WFA_LMS_BOYS as WFA_BOYS_FULL,
  WHO_WFA_LMS_GIRLS as WFA_GIRLS_FULL,
  type WhoWfaLms,
} from '../weight-percentile/datasets';

export type { WhoWfaLms };

/** WHO weight-for-age LMS indices 0–24 (slice of 0–60 table). */
export const WHO_WFA_LMS_BOYS: readonly WhoWfaLms[] = WFA_BOYS_FULL.slice(0, 25);
export const WHO_WFA_LMS_GIRLS: readonly WhoWfaLms[] = WFA_GIRLS_FULL.slice(0, 25);


export const WHO_LHFA_LMS_BOYS: readonly WhoLms[] = [
  { L: 1, M: 49.8842, S: 0.03795 }, // 0
  { L: 1, M: 54.7244, S: 0.03557 }, // 1
  { L: 1, M: 58.4249, S: 0.03424 }, // 2
  { L: 1, M: 61.4292, S: 0.03328 }, // 3
  { L: 1, M: 63.886, S: 0.03257 }, // 4
  { L: 1, M: 65.9026, S: 0.03204 }, // 5
  { L: 1, M: 67.6236, S: 0.03165 }, // 6
  { L: 1, M: 69.1645, S: 0.03139 }, // 7
  { L: 1, M: 70.5994, S: 0.03124 }, // 8
  { L: 1, M: 71.9687, S: 0.03117 }, // 9
  { L: 1, M: 73.2812, S: 0.03118 }, // 10
  { L: 1, M: 74.5388, S: 0.03125 }, // 11
  { L: 1, M: 75.7488, S: 0.03137 }, // 12
  { L: 1, M: 76.9186, S: 0.03154 }, // 13
  { L: 1, M: 78.0497, S: 0.03174 }, // 14
  { L: 1, M: 79.1458, S: 0.03197 }, // 15
  { L: 1, M: 80.2113, S: 0.03222 }, // 16
  { L: 1, M: 81.2487, S: 0.0325 }, // 17
  { L: 1, M: 82.2587, S: 0.03279 }, // 18
  { L: 1, M: 83.2418, S: 0.0331 }, // 19
  { L: 1, M: 84.1996, S: 0.03342 }, // 20
  { L: 1, M: 85.1348, S: 0.03376 }, // 21
  { L: 1, M: 86.0477, S: 0.0341 }, // 22
  { L: 1, M: 86.941, S: 0.03445 }, // 23
  { L: 1, M: 87.8161, S: 0.03479 }, // 24
];

export const WHO_LHFA_LMS_GIRLS: readonly WhoLms[] = [
  { L: 1, M: 49.1477, S: 0.0379 }, // 0
  { L: 1, M: 53.6872, S: 0.0364 }, // 1
  { L: 1, M: 57.0673, S: 0.03568 }, // 2
  { L: 1, M: 59.8029, S: 0.0352 }, // 3
  { L: 1, M: 62.0899, S: 0.03486 }, // 4
  { L: 1, M: 64.0301, S: 0.03463 }, // 5
  { L: 1, M: 65.7311, S: 0.03448 }, // 6
  { L: 1, M: 67.2873, S: 0.03441 }, // 7
  { L: 1, M: 68.7498, S: 0.0344 }, // 8
  { L: 1, M: 70.1435, S: 0.03444 }, // 9
  { L: 1, M: 71.4818, S: 0.03452 }, // 10
  { L: 1, M: 72.771, S: 0.03464 }, // 11
  { L: 1, M: 74.015, S: 0.03479 }, // 12
  { L: 1, M: 75.2176, S: 0.03496 }, // 13
  { L: 1, M: 76.3817, S: 0.03514 }, // 14
  { L: 1, M: 77.5099, S: 0.03534 }, // 15
  { L: 1, M: 78.6055, S: 0.03555 }, // 16
  { L: 1, M: 79.671, S: 0.03576 }, // 17
  { L: 1, M: 80.7079, S: 0.03598 }, // 18
  { L: 1, M: 81.7182, S: 0.0362 }, // 19
  { L: 1, M: 82.7036, S: 0.03643 }, // 20
  { L: 1, M: 83.6654, S: 0.03666 }, // 21
  { L: 1, M: 84.604, S: 0.03688 }, // 22
  { L: 1, M: 85.5202, S: 0.03711 }, // 23
  { L: 1, M: 86.4153, S: 0.03734 }, // 24
];

export const WHO_HCFA_LMS_BOYS: readonly WhoLms[] = [
  { L: 1, M: 34.4618, S: 0.0369 }, // 0
  { L: 1, M: 37.2759, S: 0.0313 }, // 1
  { L: 1, M: 39.1285, S: 0.03 }, // 2
  { L: 1, M: 40.5135, S: 0.0292 }, // 3
  { L: 1, M: 41.6317, S: 0.0287 }, // 4
  { L: 1, M: 42.5576, S: 0.0284 }, // 5
  { L: 1, M: 43.3306, S: 0.0282 }, // 6
  { L: 1, M: 43.9803, S: 0.028 }, // 7
  { L: 1, M: 44.53, S: 0.028 }, // 8
  { L: 1, M: 44.9998, S: 0.0279 }, // 9
  { L: 1, M: 45.4051, S: 0.0279 }, // 10
  { L: 1, M: 45.7573, S: 0.0279 }, // 11
  { L: 1, M: 46.0661, S: 0.0279 }, // 12
  { L: 1, M: 46.3395, S: 0.0279 }, // 13
  { L: 1, M: 46.5844, S: 0.0279 }, // 14
  { L: 1, M: 46.806, S: 0.0279 }, // 15
  { L: 1, M: 47.0088, S: 0.028 }, // 16
  { L: 1, M: 47.1962, S: 0.028 }, // 17
  { L: 1, M: 47.3711, S: 0.028 }, // 18
  { L: 1, M: 47.5357, S: 0.028 }, // 19
  { L: 1, M: 47.6919, S: 0.0281 }, // 20
  { L: 1, M: 47.8408, S: 0.0281 }, // 21
  { L: 1, M: 47.9833, S: 0.0281 }, // 22
  { L: 1, M: 48.1201, S: 0.0282 }, // 23
  { L: 1, M: 48.2515, S: 0.0282 }, // 24
];

export const WHO_HCFA_LMS_GIRLS: readonly WhoLms[] = [
  { L: 1, M: 33.8787, S: 0.035 }, // 0
  { L: 1, M: 36.5463, S: 0.0321 }, // 1
  { L: 1, M: 38.2521, S: 0.0317 }, // 2
  { L: 1, M: 39.5328, S: 0.0314 }, // 3
  { L: 1, M: 40.5817, S: 0.0312 }, // 4
  { L: 1, M: 41.459, S: 0.031 }, // 5
  { L: 1, M: 42.1995, S: 0.0309 }, // 6
  { L: 1, M: 42.829, S: 0.0308 }, // 7
  { L: 1, M: 43.3671, S: 0.0306 }, // 8
  { L: 1, M: 43.83, S: 0.0305 }, // 9
  { L: 1, M: 44.2319, S: 0.0304 }, // 10
  { L: 1, M: 44.5844, S: 0.0304 }, // 11
  { L: 1, M: 44.8965, S: 0.0303 }, // 12
  { L: 1, M: 45.1752, S: 0.0302 }, // 13
  { L: 1, M: 45.4265, S: 0.0301 }, // 14
  { L: 1, M: 45.6551, S: 0.0301 }, // 15
  { L: 1, M: 45.865, S: 0.03 }, // 16
  { L: 1, M: 46.0598, S: 0.0299 }, // 17
  { L: 1, M: 46.2424, S: 0.0299 }, // 18
  { L: 1, M: 46.4152, S: 0.0298 }, // 19
  { L: 1, M: 46.5801, S: 0.0298 }, // 20
  { L: 1, M: 46.7384, S: 0.0297 }, // 21
  { L: 1, M: 46.8913, S: 0.0297 }, // 22
  { L: 1, M: 47.0391, S: 0.0296 }, // 23
  { L: 1, M: 47.1822, S: 0.0296 }, // 24
];
