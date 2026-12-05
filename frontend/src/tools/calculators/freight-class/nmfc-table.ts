/**
 * Configurable density → freight class reference (approximate published bands).
 * Density is lb/ft³. Ranges are [minDensity, maxDensity) except class 50 (≥50).
 */

export interface DensityClassBand {
  freightClass: number;
  /** Inclusive lower bound (lb/ft³). */
  minDensity: number;
  /** Exclusive upper bound; Infinity for class 50. */
  maxDensity: number;
  label: string;
}

/** Highest density first so lookup can walk descending mins. */
export const NMFC_DENSITY_CLASS_TABLE: readonly DensityClassBand[] = [
  {
    freightClass: 50,
    minDensity: 50,
    maxDensity: Infinity,
    label: '50 or greater',
  },
  {
    freightClass: 55,
    minDensity: 35,
    maxDensity: 50,
    label: '35–less than 50',
  },
  {
    freightClass: 60,
    minDensity: 30,
    maxDensity: 35,
    label: '30–less than 35',
  },
  {
    freightClass: 65,
    minDensity: 22.5,
    maxDensity: 30,
    label: '22.5–less than 30',
  },
  {
    freightClass: 70,
    minDensity: 15,
    maxDensity: 22.5,
    label: '15–less than 22.5',
  },
  {
    freightClass: 77.5,
    minDensity: 13.5,
    maxDensity: 15,
    label: '13.5–less than 15',
  },
  {
    freightClass: 85,
    minDensity: 12,
    maxDensity: 13.5,
    label: '12–less than 13.5',
  },
  {
    freightClass: 92.5,
    minDensity: 10.5,
    maxDensity: 12,
    label: '10.5–less than 12',
  },
  {
    freightClass: 100,
    minDensity: 9,
    maxDensity: 10.5,
    label: '9–less than 10.5',
  },
  {
    freightClass: 110,
    minDensity: 8,
    maxDensity: 9,
    label: '8–less than 9',
  },
  {
    freightClass: 125,
    minDensity: 7,
    maxDensity: 8,
    label: '7–less than 8',
  },
  {
    freightClass: 150,
    minDensity: 6,
    maxDensity: 7,
    label: '6–less than 7',
  },
  {
    freightClass: 175,
    minDensity: 5,
    maxDensity: 6,
    label: '5–less than 6',
  },
  {
    freightClass: 200,
    minDensity: 4,
    maxDensity: 5,
    label: '4–less than 5',
  },
  {
    freightClass: 250,
    minDensity: 3,
    maxDensity: 4,
    label: '3–less than 4',
  },
  {
    freightClass: 300,
    minDensity: 2,
    maxDensity: 3,
    label: '2–less than 3',
  },
  {
    freightClass: 400,
    minDensity: 1,
    maxDensity: 2,
    label: '1–less than 2',
  },
  {
    freightClass: 500,
    minDensity: 0,
    maxDensity: 1,
    label: 'Less than 1',
  },
];

export function lookupFreightClassByDensity(densityLbFt3: number): {
  freightClass: number;
  densityBandLabel: string;
} | null {
  if (!(densityLbFt3 >= 0) || !Number.isFinite(densityLbFt3)) return null;
  for (const band of NMFC_DENSITY_CLASS_TABLE) {
    if (densityLbFt3 >= band.minDensity && densityLbFt3 < band.maxDensity) {
      return {
        freightClass: band.freightClass,
        densityBandLabel: band.label,
      };
    }
  }
  // Exactly at Infinity-bound class 50 if somehow ≥50 missed
  if (densityLbFt3 >= 50) {
    return { freightClass: 50, densityBandLabel: '50 or greater' };
  }
  return null;
}
