import {
  BILIRUBIN_MG_TO_UMOL,
  CREATININE_MG_TO_UMOL,
  DOMAIN_OPTIONS,
  type SofaDomain,
  type SofaScoreInput,
  type SofaScoreResult,
} from './types';

export const SOURCE_NOTE =
  'Original SOFA (Vincent et al., Intensive Care Med 1996; JAMA serial SOFA table). Six organ domains scored 0–4; total 0–24. Respiratory scores 3–4 require respiratory support. Renal uses worse of creatinine or urine-output criterion.';

export function pointsFor(
  domain: SofaDomain,
  value: string,
): number | null {
  const opt = DOMAIN_OPTIONS[domain].find((o) => o.value === value);
  return opt ? opt.points : null;
}

export function calculateSofaScore(
  input: SofaScoreInput,
): SofaScoreResult | null {
  const respiratory = pointsFor('respiratory', input.respiratory);
  const coagulation = pointsFor('coagulation', input.coagulation);
  const liver = pointsFor('liver', input.liver);
  const cardiovascular = pointsFor('cardiovascular', input.cardiovascular);
  const cns = pointsFor('cns', input.cns);
  const renal = pointsFor('renal', input.renal);

  if (
    [respiratory, coagulation, liver, cardiovascular, cns, renal].some(
      (p) => p === null,
    )
  ) {
    return null;
  }

  const total =
    respiratory! +
    coagulation! +
    liver! +
    cardiovascular! +
    cns! +
    renal!;

  return {
    respiratory: respiratory!,
    coagulation: coagulation!,
    liver: liver!,
    cardiovascular: cardiovascular!,
    cns: cns!,
    renal: renal!,
    total,
  };
}

export function bilirubinMgToUmol(mgDl: number): number {
  return Math.round(mgDl * BILIRUBIN_MG_TO_UMOL * 10) / 10;
}

export function creatinineMgToUmol(mgDl: number): number {
  return Math.round(mgDl * CREATININE_MG_TO_UMOL);
}

/** Grade creatinine mg/dL with Vincent cut-points (worse renal of Cr vs UOP handled via dropdown). */
export function gradeCreatinineMgDl(mgDl: number): 0 | 1 | 2 | 3 | 4 {
  if (!Number.isFinite(mgDl)) return 0;
  if (mgDl < 1.2) return 0;
  if (mgDl < 2.0) return 1;
  if (mgDl < 3.5) return 2;
  if (mgDl <= 4.9) return 3;
  return 4;
}

export function gradeMapMmHg(map: number): 0 | 1 {
  return map >= 70 ? 0 : 1;
}
