/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 m helium sphere lifting 0.5 kg',
  inputs: {
    payloadMassKg: 0.5,
    balloonDiameterM: 1,
    balloonVolumeM3: 0.5235987756,
    balloonEnvelopeMassKg: 0.05,
    attachmentMassKg: 0,
    airDensityKgM3: 1.225,
    gasDensityKgM3: 0.169,
    liftMarginFraction: 0,
  },
  outputs: {
    buoyantForceN: 6.290069,
    gasMassKg: 0.0884881931,
    displacedAirMassKg: 0.6414085001,
    grossLiftKg: 0.552920307,
    envelopePlusAttachmentKg: 0.05,
    netLiftPerBalloonKg: 0.502920307,
    effectiveLiftPerBalloonKg: 0.502920307,
    requiredBalloonCount: 1,
    totalGasVolumeM3: 0.5235987756,
    totalNetLiftKg: 0.502920307,
    excessLiftKg: 0.002920307,
    canLiftPayload: true,
  },
  prose:
    'A 1 m diameter helium sphere (0.5235987756 m³) with a 0.05 kg envelope has about 0.502920307 kg net lift, so 1 balloon can lift a 0.5 kg payload.',
} as const;
