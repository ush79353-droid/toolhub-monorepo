/**
 * Run: npx tsx --test src/tools/calculators/snap-score/calculation.test.ts
 */
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  ADHD_SYMPTOM_COUNT_THRESHOLD,
  calculateSnapScore,
  countSymptomsRatedModerateOrHigher,
  ODD_SYMPTOM_COUNT_THRESHOLD,
  severityLabel,
  SNAP_ITEM_COUNT,
  SNAP_QUESTIONS,
} from './calculation';
import { validateSnapScoreInput } from './validation';
import {
  createDefaultInput,
  HYPERACTIVITY_FIELDS,
  INATTENTION_FIELDS,
  OPPOSITION_FIELDS,
  type SnapScoreInput,
  type SnapScoreItemScore,
} from './types';
import { WORKED_EXAMPLE } from './worked-example';

function fillFields(
  fields: readonly string[],
  score: SnapScoreItemScore,
  base: SnapScoreInput = createDefaultInput(),
): SnapScoreInput {
  const next = { ...base };
  for (const key of fields) {
    next[key as keyof SnapScoreInput] = score;
  }
  return next;
}

function fullInput(score: SnapScoreItemScore): SnapScoreInput {
  let input = createDefaultInput();
  for (const key of [
    ...INATTENTION_FIELDS,
    ...HYPERACTIVITY_FIELDS,
    ...OPPOSITION_FIELDS,
  ]) {
    input = { ...input, [key]: score };
  }
  return input;
}

describe('SNAP-IV structure', () => {
  it('lists 26 items in Swanson order', () => {
    assert.equal(SNAP_ITEM_COUNT, 26);
    assert.equal(SNAP_QUESTIONS.length, 26);
    assert.equal(SNAP_QUESTIONS[0]!.number, 1);
    assert.equal(SNAP_QUESTIONS[25]!.number, 26);
    assert.equal(SNAP_QUESTIONS.filter((q) => q.subscale === 'inattention').length, 9);
    assert.equal(
      SNAP_QUESTIONS.filter((q) => q.subscale === 'hyperactivity').length,
      9,
    );
    assert.equal(SNAP_QUESTIONS.filter((q) => q.subscale === 'opposition').length, 8);
  });
});

describe('SNAP-IV subscale sums', () => {
  it('sums nine-item ADHD subscales 0–27', () => {
    const result = calculateSnapScore(fullInput(0));
    assert.ok(result);
    assert.equal(result!.inattention.total, 0);
    assert.equal(result!.hyperactivity.total, 0);
    assert.equal(result!.inattention.maxTotal, 27);
  });

  it('all threes → 27 per ADHD subscale and 24 for opposition', () => {
    const result = calculateSnapScore(fullInput(3));
    assert.ok(result);
    assert.equal(result!.inattention.total, 27);
    assert.equal(result!.hyperactivity.total, 27);
    assert.equal(result!.opposition.total, 24);
    assert.equal(result!.inattention.severityBand, 'severe');
    assert.equal(result!.opposition.severityBand, 'severe');
  });

  it('combined ADHD total is IA + HI only (max 54)', () => {
    const result = calculateSnapScore(fullInput(3));
    assert.ok(result);
    assert.equal(result!.combinedAdhd.total, 54);
    assert.equal(result!.combinedAdhd.severityBand, 'severe');
  });
});

describe('SNAP-IV severity band boundaries (instrument guide)', () => {
  it('inattention: 12 not significant, 13 mild, 18 moderate, 23 severe', () => {
    const twelve = fillFields(INATTENTION_FIELDS, 0, fullInput(0));
    for (let i = 0; i < 6; i++) {
      twelve[INATTENTION_FIELDS[i]!] = 2;
    }
    const low = calculateSnapScore(twelve);
    assert.equal(low!.inattention.total, 12);
    assert.equal(low!.inattention.severityBand, 'notSignificant');

    twelve.inattention7 = 1;
    const mildResult = calculateSnapScore(twelve);
    assert.equal(mildResult!.inattention.total, 13);
    assert.equal(mildResult!.inattention.severityBand, 'mild');

    const modResult = calculateSnapScore(
      fillFields(INATTENTION_FIELDS, 2, fullInput(0)),
    );
    assert.equal(modResult!.inattention.total, 18);
    assert.equal(modResult!.inattention.severityBand, 'moderate');

    const severeResult = calculateSnapScore(
      fillFields(INATTENTION_FIELDS, 3, fullInput(0)),
    );
    assert.equal(severeResult!.inattention.total, 27);
    assert.equal(severeResult!.inattention.severityBand, 'severe');
  });

  it('opposition: 7 not significant, 8 mild, 18 moderate, 19 severe', () => {
    const base = fullInput(0);
    const seven = fillFields(OPPOSITION_FIELDS, 0, base);
    for (let i = 0; i < 7; i++) {
      seven[OPPOSITION_FIELDS[i]!] = 1;
    }
    assert.equal(calculateSnapScore(seven)!.opposition.total, 7);
    assert.equal(calculateSnapScore(seven)!.opposition.severityBand, 'notSignificant');

    seven[OPPOSITION_FIELDS[7]!] = 1;
    assert.equal(calculateSnapScore(seven)!.opposition.total, 8);
    assert.equal(calculateSnapScore(seven)!.opposition.severityBand, 'mild');

    const mod = fillFields(OPPOSITION_FIELDS, 2, fullInput(0));
    mod.opposition1 = 3;
    mod.opposition2 = 3;
    assert.equal(calculateSnapScore(mod)!.opposition.total, 18);
    assert.equal(calculateSnapScore(mod)!.opposition.severityBand, 'moderate');

    const sev = fillFields(OPPOSITION_FIELDS, 3, fullInput(0));
    mod.opposition1 = 3;
    assert.equal(calculateSnapScore(sev)!.opposition.total, 24);
    assert.equal(calculateSnapScore(sev)!.opposition.severityBand, 'severe');
  });

  it('combined ADHD: 17 not significant, 18 mild, 39 moderate, 40 severe', () => {
    const zeros = fullInput(0);
    const ia = fillFields(INATTENTION_FIELDS, 1, zeros);
    const combined = fillFields(HYPERACTIVITY_FIELDS, 1, ia);
    assert.equal(calculateSnapScore(combined)!.combinedAdhd.total, 18);
    assert.equal(
      calculateSnapScore(combined)!.combinedAdhd.severityBand,
      'mild',
    );

    const mid = fullInput(2);
    assert.equal(calculateSnapScore(mid)!.combinedAdhd.total, 36);
    assert.equal(
      calculateSnapScore(mid)!.combinedAdhd.severityBand,
      'moderate',
    );

    const hi = fullInput(2);
    hi.inattention1 = 3;
    hi.inattention2 = 3;
    hi.inattention3 = 3;
    hi.inattention4 = 3;
    assert.equal(calculateSnapScore(hi)!.combinedAdhd.total, 40);
    assert.equal(
      calculateSnapScore(hi)!.combinedAdhd.severityBand,
      'severe',
    );
  });
});

describe('SNAP-IV symptom counts', () => {
  it('counts items rated 2 or 3 only', () => {
    const input = fullInput(1);
    input.inattention1 = 2;
    input.inattention2 = 3;
    assert.equal(
      countSymptomsRatedModerateOrHigher(input, INATTENTION_FIELDS),
      2,
    );
  });

  it('ADHD threshold is 6/9; ODD threshold is 4/8', () => {
    assert.equal(ADHD_SYMPTOM_COUNT_THRESHOLD, 6);
    assert.equal(ODD_SYMPTOM_COUNT_THRESHOLD, 4);
  });

  it('six inattention items at 2 → teaching ADHD inattentive screen', () => {
    const input = fullInput(0);
    for (let i = 0; i < 6; i++) {
      input[INATTENTION_FIELDS[i]!] = 2;
    }
    const result = calculateSnapScore(input);
    assert.ok(result);
    assert.equal(result!.screen.inattentionCountMeetsThreshold, true);
    assert.equal(result!.screen.hyperactivityCountMeetsThreshold, false);
    assert.match(result!.screen.adhdScreenLabel, /inattentive/i);
  });

  it('four opposition items at 3 → teaching ODD screen', () => {
    const input = fullInput(0);
    for (let i = 0; i < 4; i++) {
      input[OPPOSITION_FIELDS[i]!] = 3;
    }
    const result = calculateSnapScore(input);
    assert.ok(result);
    assert.equal(result!.screen.oddCountMeetsThreshold, true);
  });
});

describe('severity labels', () => {
  it('maps bands to Swanson wording', () => {
    assert.equal(severityLabel('notSignificant'), 'Symptoms not clinically significant');
    assert.equal(severityLabel('mild'), 'Mild symptoms');
    assert.equal(severityLabel('moderate'), 'Moderate symptoms');
    assert.equal(severityLabel('severe'), 'Severe symptoms');
  });
});

describe('validateSnapScoreInput', () => {
  it('returns no result until all 26 items answered', () => {
    const partial = fullInput(2);
    partial.inattention1 = null;
    const v = validateSnapScoreInput(partial);
    assert.equal(v.result, null);
    assert.equal(v.answeredCount, 25);
    assert.ok(v.errors.form);
  });

  it('computes result when complete', () => {
    const v = validateSnapScoreInput(fullInput(0));
    assert.ok(v.result);
    assert.equal(v.isValid, true);
  });
});
describe('worked example', () => {
  it('locks WORKED_EXAMPLE to the engine', () => {
    const r = calculateSnapScore({ ...WORKED_EXAMPLE.inputs });
    assert.ok(r);
    assert.equal(r.inattention.total, WORKED_EXAMPLE.outputs.inattentionTotal);
    assert.equal(r.inattention.severityBand, WORKED_EXAMPLE.outputs.inattentionSeverityBand);
    assert.equal(r.hyperactivity.total, WORKED_EXAMPLE.outputs.hyperactivityTotal);
    assert.equal(
      r.hyperactivity.severityBand,
      WORKED_EXAMPLE.outputs.hyperactivitySeverityBand,
    );
    assert.equal(r.opposition.total, WORKED_EXAMPLE.outputs.oppositionTotal);
    assert.equal(r.opposition.severityBand, WORKED_EXAMPLE.outputs.oppositionSeverityBand);
    assert.equal(r.combinedAdhd.total, WORKED_EXAMPLE.outputs.combinedAdhdTotal);
    assert.equal(
      r.combinedAdhd.severityBand,
      WORKED_EXAMPLE.outputs.combinedAdhdSeverityBand,
    );
    assert.equal(
      r.combinedAdhd.formattedTotal,
      WORKED_EXAMPLE.outputs.combinedAdhdFormattedTotal,
    );
    assert.equal(
      r.screen.inattentionCountMeetsThreshold,
      WORKED_EXAMPLE.outputs.inattentionCountMeetsThreshold,
    );
    assert.equal(
      r.screen.hyperactivityCountMeetsThreshold,
      WORKED_EXAMPLE.outputs.hyperactivityCountMeetsThreshold,
    );
    assert.equal(
      r.screen.oddCountMeetsThreshold,
      WORKED_EXAMPLE.outputs.oddCountMeetsThreshold,
    );
  });
});
