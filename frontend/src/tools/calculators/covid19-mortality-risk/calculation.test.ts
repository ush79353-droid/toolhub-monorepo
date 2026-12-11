import assert from 'node:assert/strict';
import {
  AGE_CFR,
  SEX_CFR,
  calculateCovid19MortalityRisk,
} from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

// Blank age → note, no age CFR
{
  const r = calculateCovid19MortalityRisk(createDefaultInput());
  assert.equal(r.ageCfrPercent, null);
  assert.match(r.notes[0] ?? '', /fill in your age/i);
}

// Age 85 → 14.8%
{
  const r = calculateCovid19MortalityRisk({
    ...createDefaultInput(),
    ageRaw: '85',
  });
  assert.equal(r.ageBandLabel, '80+');
  assert.equal(r.ageCfrPercent, 14.8);
}

// Sex marginal CFRs
{
  assert.equal(SEX_CFR.female.cfrPercent, 1.7);
  assert.equal(SEX_CFR.male.cfrPercent, 2.8);
}

// Age chart values include published bands
{
  const r = calculateCovid19MortalityRisk({
    ...createDefaultInput(),
    chartMode: 'age',
  });
  assert.equal(r.chartBars.length, AGE_CFR.length);
  assert.equal(r.chartBars.find((b) => b.label === '80+')?.cfrPercent, 14.8);
}

// Never invent a combined product of margins
{
  const r = calculateCovid19MortalityRisk({
    ...createDefaultInput(),
    ageRaw: '70',
    sex: 'male',
    cardiovascular: 'yes',
  });
  assert.equal(r.ageCfrPercent, 8.0);
  assert.equal(r.sexCfrPercent, 2.8);
  assert.ok(r.comorbidityBars.some((b) => b.label.includes('Cardiovascular') && b.highlight));
  assert.doesNotMatch(JSON.stringify(r), /combined personal risk/i);
}

{
  const r = calculateCovid19MortalityRisk({ ...WORKED_EXAMPLE.inputs });
  assert.equal(r.ageBandLabel, WORKED_EXAMPLE.outputs.ageBandLabel);
  assert.ok(
    Math.abs(r.ageCfrPercent! - WORKED_EXAMPLE.outputs.ageCfrPercent) < 1e-6,
  );
  assert.ok(
    Math.abs(r.sexCfrPercent! - WORKED_EXAMPLE.outputs.sexCfrPercent) < 1e-6,
  );
}

console.log('covid19-mortality-risk calculation.test.ts: ok');
