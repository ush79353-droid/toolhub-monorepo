/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Default microstrip 200 µm / 100 µm / εr 4.5',
  inputs: {
    conductor: 'microstrip' as const,
    t: '35',
    tUnit: 'um' as const,
    w: '200',
    wUnit: 'um' as const,
    h: '100',
    hUnit: 'um' as const,
    s: '150',
    sUnit: 'um' as const,
    h2: '100',
    h2Unit: 'um' as const,
    er: '4.5',
    useEffectiveWidth: true,
  },
  outputs: {
    z0Ohm: 36.94970215704996,
    eEff: 3.536049023261996,
    weffMm: 0.30329686315233445,
    whRatio: 3.032968631523344,
  },
  prose:
    'A microstrip with W 200 µm, H 100 µm, T 35 µm, and εr 4.5 has Z0 ≈ 36.9497 Ω (εeff ≈ 3.53605).',
} as const;
