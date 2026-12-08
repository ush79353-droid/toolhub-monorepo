import type {
  DemandMode,
  WastewaterInput,
  WastewaterMode,
  WastewaterResult,
  YesNo,
} from './types';

/**
 * Omni Wastewater (metric mass balance):
 * effluent_BOD = untreated − primary_removed
 * BOD_load (kg/d) = flow (m³/d) × effluent_BOD (g/L)
 * MLVSS_kg = BOD_load / (F/M); MLVSS_g/L = MLVSS_kg / volume_m³
 * HRT = volume / flow_through
 * MCRT = MLSS×(Va+Vc) / (WAS×Qw + ESS×Qe)
 * sludge age = (MLSS×Va) / (SS_inf×Q)
 * SVI = settled_solids / MLSS
 * https://www.omnicalculator.com/biology/wastewater
 */

const SOURCE_NOTE =
  'Omni Wastewater: metric mass = concentration×flow/volume; F/M, HRT, MCRT, sludge age, SVI modes.';

const DISCLAIMER =
  'Engineering estimate only — verify design criteria with local standards and plant data.';

function round(n: number, d = 4): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

function parseOpt(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) throw new Error('Enter valid numbers.');
  return n;
}

function requirePos(n: number | null, label: string): number {
  if (n == null) throw new Error(`Enter ${label}.`);
  if (!(n > 0)) throw new Error(`${label} must be positive.`);
  return n;
}

function requireNonNeg(n: number | null, label: string): number {
  if (n == null) throw new Error(`Enter ${label}.`);
  if (!(n >= 0)) throw new Error(`${label} must be ≥ 0.`);
  return n;
}

function tankVolume(
  known: YesNo,
  volume: number | null,
  length: number | null,
  width: number | null,
  swd: number | null,
  freeboard: number | null,
  label: string,
): number {
  if (known === 'yes') return requirePos(volume, `${label} volume`);
  const L = requirePos(length, `${label} length`);
  const W = requirePos(width, `${label} width`);
  const D = requirePos(swd, `${label} side wall depth`);
  const FB = requireNonNeg(freeboard, `${label} freeboard`);
  if (!(D > FB)) throw new Error(`${label}: side wall depth must exceed freeboard.`);
  return L * W * (D - FB);
}

function needsFm(mode: WastewaterMode): boolean {
  return mode === 'fm' || mode === 'everything';
}
function needsHrt(mode: WastewaterMode): boolean {
  return mode === 'hrt' || mode === 'everything';
}
function needsMcrt(mode: WastewaterMode): boolean {
  return mode === 'mcrt' || mode === 'everything';
}
function needsSludge(mode: WastewaterMode): boolean {
  return mode === 'sludge-age' || mode === 'everything';
}
function needsSvi(mode: WastewaterMode): boolean {
  return mode === 'svi' || mode === 'everything';
}
function includesBod(d: DemandMode): boolean {
  return d === 'bod' || d === 'both';
}
function includesCod(d: DemandMode): boolean {
  return d === 'cod' || d === 'both';
}

function solveFmPair(
  loadKgD: number,
  volumeM3: number,
  fmRaw: number | null,
  mlvssGLRaw: number | null,
  label: string,
): { fm: number; mlvssGL: number; mlvssKg: number } {
  if (fmRaw != null && fmRaw > 0) {
    const mlvssKg = loadKgD / fmRaw;
    return {
      fm: round(fmRaw),
      mlvssKg: round(mlvssKg),
      mlvssGL: round(mlvssKg / volumeM3),
    };
  }
  if (mlvssGLRaw != null && mlvssGLRaw > 0) {
    const mlvssKg = mlvssGLRaw * volumeM3;
    return {
      fm: round(loadKgD / mlvssKg),
      mlvssKg: round(mlvssKg),
      mlvssGL: round(mlvssGLRaw),
    };
  }
  throw new Error(`Enter ${label} F/M ratio or MLVSS concentration.`);
}

export function calculateWastewater(input: WastewaterInput): WastewaterResult {
  const mode = input.mode;
  const demand = input.demand;

  let primaryEffluentBodGL: number | null = null;
  let primaryEffluentCodGL: number | null = null;
  let bodLoadKgD: number | null = null;
  let codLoadKgD: number | null = null;
  let aerationVolumeM3: number | null = null;
  let fmBod: number | null = null;
  let fmCod: number | null = null;
  let mlvssBodGL: number | null = null;
  let mlvssBodKg: number | null = null;
  let mlvssCodGL: number | null = null;
  let mlvssCodKg: number | null = null;
  let hrtDays: number | null = null;
  let mcrtDays: number | null = null;
  let sludgeAgeDays: number | null = null;
  let svi: number | null = null;

  const parts: string[] = [];

  if (needsFm(mode) || needsHrt(mode) || needsMcrt(mode) || needsSludge(mode)) {
    aerationVolumeM3 = tankVolume(
      input.volumeKnown,
      parseOpt(input.volumeM3),
      parseOpt(input.lengthM),
      parseOpt(input.widthM),
      parseOpt(input.sideWallDepthM),
      parseOpt(input.freeboardM),
      'Aeration tank',
    );
  }

  if (needsFm(mode)) {
    const flow = requirePos(parseOpt(input.effluentFlowM3d), 'effluent flow');
    if (includesBod(demand)) {
      const untreated = requireNonNeg(
        parseOpt(input.untreatedBodGL),
        'untreated influent BOD',
      );
      const treated = requireNonNeg(
        parseOpt(input.treatedBodGL),
        'primary treated BOD',
      );
      if (treated > untreated) {
        throw new Error('Primary treated BOD cannot exceed untreated BOD.');
      }
      primaryEffluentBodGL = round(untreated - treated);
      bodLoadKgD = round(flow * primaryEffluentBodGL);
      const pair = solveFmPair(
        bodLoadKgD,
        aerationVolumeM3!,
        parseOpt(input.fmBod),
        parseOpt(input.mlvssBodGL),
        'BOD',
      );
      fmBod = pair.fm;
      mlvssBodGL = pair.mlvssGL;
      mlvssBodKg = pair.mlvssKg;
      parts.push(`BOD F/M ${fmBod}; MLVSS ${mlvssBodGL} g/L (${mlvssBodKg} kg)`);
    }
    if (includesCod(demand)) {
      const untreated = requireNonNeg(
        parseOpt(input.untreatedCodGL),
        'untreated influent COD',
      );
      const treated = requireNonNeg(
        parseOpt(input.treatedCodGL),
        'primary treated COD',
      );
      if (treated > untreated) {
        throw new Error('Primary treated COD cannot exceed untreated COD.');
      }
      primaryEffluentCodGL = round(untreated - treated);
      codLoadKgD = round(flow * primaryEffluentCodGL);
      const pair = solveFmPair(
        codLoadKgD,
        aerationVolumeM3!,
        parseOpt(input.fmCod),
        parseOpt(input.mlvssCodGL),
        'COD',
      );
      fmCod = pair.fm;
      mlvssCodGL = pair.mlvssGL;
      mlvssCodKg = pair.mlvssKg;
      parts.push(`COD F/M ${fmCod}; MLVSS ${mlvssCodGL} g/L (${mlvssCodKg} kg)`);
    }
  }

  if (needsHrt(mode)) {
    const flow = requirePos(parseOpt(input.flowThroughM3d), 'flow through');
    hrtDays = round(aerationVolumeM3! / flow);
    parts.push(`HRT ${hrtDays} d`);
  }

  if (needsMcrt(mode)) {
    const mlss = requirePos(parseOpt(input.mlssGL), 'MLSS');
    const clarifierVol = tankVolume(
      input.clarifierVolumeKnown,
      parseOpt(input.clarifierVolumeM3),
      parseOpt(input.clarifierLengthM),
      parseOpt(input.clarifierWidthM),
      parseOpt(input.clarifierSideWallDepthM),
      parseOpt(input.clarifierFreeboardM),
      'Secondary clarifier',
    );
    const qe = requireNonNeg(parseOpt(input.effluentSsFlowM3d), 'effluent SS flow');
    const ess = requireNonNeg(parseOpt(input.effluentSsGL), 'effluent SS');
    const qw = requireNonNeg(parseOpt(input.wastedFlowM3d), 'wasted flow');
    const wss = requireNonNeg(parseOpt(input.wastedSsGL), 'wasted sludge SS');
    const mlssTotal = mlss * (aerationVolumeM3! + clarifierVol);
    const ssLeaving = qw * wss + qe * ess;
    if (!(ssLeaving > 0)) throw new Error('SS leaving the system must be positive.');
    mcrtDays = round(mlssTotal / ssLeaving);
    parts.push(`MCRT ${mcrtDays} d`);
  }

  if (needsSludge(mode)) {
    const mlss = requirePos(parseOpt(input.mlssGL), 'MLSS');
    const flow = requirePos(parseOpt(input.effluentFlowM3d), 'effluent flow');
    const ssInf = requirePos(
      parseOpt(input.primaryEffluentSsGL),
      'primary clarifier effluent SS',
    );
    const mlssAeration = mlss * aerationVolumeM3!;
    const ssInfluent = ssInf * flow;
    sludgeAgeDays = round(mlssAeration / ssInfluent);
    parts.push(`Sludge age ${sludgeAgeDays} d`);
  }

  if (needsSvi(mode)) {
    const mlss = requirePos(parseOpt(input.mlssGL), 'MLSS');
    const settled = requirePos(parseOpt(input.settledSolidsMlL), 'settled solids');
    svi = round(settled / mlss);
    parts.push(`SVI ${svi}`);
  }

  if (!parts.length) throw new Error('Enter the inputs for the selected mode.');

  return {
    primaryEffluentBodGL,
    primaryEffluentCodGL,
    bodLoadKgD,
    codLoadKgD,
    aerationVolumeM3: aerationVolumeM3 == null ? null : round(aerationVolumeM3),
    fmBod,
    fmCod,
    mlvssBodGL,
    mlvssBodKg,
    mlvssCodGL,
    mlvssCodKg,
    hrtDays,
    mcrtDays,
    sludgeAgeDays,
    svi,
    interpretation: parts.join(' · '),
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
