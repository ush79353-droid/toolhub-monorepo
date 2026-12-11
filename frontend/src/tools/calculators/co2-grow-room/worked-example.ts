/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2×3×2.5 m room from 420 to 1200 ppm',
  inputs: {
    widthM: 2,
    lengthM: 3,
    heightM: 2.5,
    currentPpm: 420,
    targetPpm: 1200,
    timeMinutes: 30,
  },
  outputs: {
    areaM2: 6,
    volumeM3: 15,
    requiredCo2M3: 0.0117,
    flowRateM3PerHr: 0.0234,
    safetyNote: null,
    interpretation:
      'Δ780 ppm → ≈ 0.0117 m³ CO₂ for 15 m³ room; flow ≈ 0.0234 m³/hr.',
    sourceNote:
      'Omni: CO₂ needed = (target−current)/10⁶ × room volume; flow = needed / time.',
    disclaimer:
      'Educational horticulture estimate only. Elevated CO₂ is hazardous to people — ventilate and do not occupy enriched rooms. Typical plant enrichment targets cited around 1200–1500 ppm; occupational exposure limits differ.',
  },
  prose:
    'A 2×3×2.5 m grow room (15 m³) raised from 420 to 1200 ppm needs about 0.0117 m³ CO₂, or 0.0234 m³/hr over 30 minutes.',
} as const;
