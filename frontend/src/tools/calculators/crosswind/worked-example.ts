/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Runway 36 with 090° wind at 20 kt',
  inputs: {
    runwayNumber: '36',
    useCustomHeading: false,
    customRunwayHeading: '',
    windDirection: '90',
    windReference: 'magnetic' as const,
    magneticVariation: '0',
    windSpeed: '20',
    windSpeedUnit: 'kt' as const,
  },
  outputs: {
    runwayHeadingDegrees: 0,
    windDirectionMagneticDegrees: 90,
    windSpeedKnots: 20,
    relativeWindAngleDegrees: 90,
    signedCrosswindKnots: 20,
    crosswindMagnitudeKnots: 20,
    crosswindDirection: 'right',
    signedHeadwindKnots: 0,
    headwindMagnitudeKnots: 0,
    tailwindMagnitudeKnots: 0,
    longitudinalWindType: 'none',
  },
  prose:
    'On runway 36 with a magnetic wind from 090° at 20 kt, the crosswind is 20 kt from the right and the headwind/tailwind component is 0 kt.',
} as const;
