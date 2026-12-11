/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Arterial pH from HCO₃ 24 and PaCO₂ 40',
  inputs: {
    bicarbonateText: '24',
    paco2Text: '40',
    paco2Unit: 'mmHg' as const,
  },
  outputs: {
    ph: 7.389600533883199,
    formattedPh: '7.39',
  },
  prose:
    'With bicarbonate 24 mEq/L and PaCO₂ 40 mmHg, Henderson–Hasselbalch gives an arterial blood pH of 7.389600533883199 (displayed 7.39).',
} as const;
