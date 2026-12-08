import {
  AREA_RATES,
  BUTTS_PER_LITER,
  VESSELS,
  WEEKS_PER_YEAR,
  type CigaretteButtsInput,
  type CigaretteButtsResult,
} from './types';

/**
 * Omni Cigarette butts cleanup:
 * total = people × (minutes/60) × butts_per_hour
 * regular_week = total × frequency/week
 * yearly = regular_week × 52.1785714286
 * volume = butts / 170 / vessel_L
 * water_L = butts × 0.8; plastic_kg = butts × 0.00038321995 × 0.453592
 * children = butts/6; dogs = butts/34.7753866667
 * https://www.omnicalculator.com/ecology/cigarette-butts
 */

function round(n: number, d = 4): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

function parsePos(raw: string, label: string): number {
  const t = raw.trim();
  if (!t) throw new Error(`Enter ${label}.`);
  const n = Number(t);
  if (!Number.isFinite(n) || !(n > 0)) {
    throw new Error(`${label} must be positive.`);
  }
  return n;
}

export function calculateCigaretteButts(
  input: CigaretteButtsInput,
): CigaretteButtsResult {
  const people = parsePos(input.participants, 'number of participants');
  const minutes = parsePos(input.timeMinutes, 'time cleaning');
  const area = AREA_RATES.find((a) => a.id === input.areaId);
  if (!area) throw new Error('Select an area type.');
  const vessel = VESSELS.find((v) => v.id === input.vesselId);
  if (!vessel) throw new Error('Select a container type.');
  const vesselL =
    vessel.liters == null
      ? parsePos(input.customVesselL, 'custom vessel volume')
      : vessel.liters;

  const hours = minutes / 60;
  const sessionButts = people * hours * area.buttsPerHour;

  let buttsCollected: number;
  let periodLabel: string;
  if (input.mode === 'once') {
    buttsCollected = sessionButts;
    periodLabel = 'per cleanup';
  } else {
    const freq = parsePos(input.frequencyPerWeek, 'cleanup frequency');
    buttsCollected = sessionButts * freq * WEEKS_PER_YEAR;
    periodLabel = 'per year';
  }

  const containersFilled = buttsCollected / BUTTS_PER_LITER / vesselL;
  const waterSavedL = buttsCollected * 0.8;
  const plasticPreventedKg = buttsCollected * 0.00038321995 * 0.453592;
  const childrenHospitalizationProxy = buttsCollected / 6;
  const dogsFatalProxy = buttsCollected / 34.7753866667;

  return {
    buttsCollected: round(buttsCollected, 0),
    containersFilled: round(containersFilled, 1),
    waterSavedL: round(waterSavedL, 0),
    plasticPreventedKg: round(plasticPreventedKg, 2),
    childrenHospitalizationProxy: round(childrenHospitalizationProxy, 0),
    dogsFatalProxy: round(dogsFatalProxy, 0),
    periodLabel,
    interpretation: `≈ ${round(buttsCollected, 0)} butts (${periodLabel}); ~${round(containersFilled, 1)} × ${vesselL} L containers.`,
    sourceNote:
      'Omni Cigarette butts: area butts/hour; 170 butts/L; impact proxies water×0.8, plastic & toxicity factors from Omni.',
    disclaimer:
      'Cleanup estimate with Omni published proxies — toxicity figures are illustrative comparisons, not medical claims.',
  };
}
