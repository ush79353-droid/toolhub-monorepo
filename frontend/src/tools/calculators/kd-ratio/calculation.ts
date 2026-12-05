import {
  DISCLAIMER,
  MODEL_NOTE,
  type KdResult,
  type RatioValue,
} from './types';

export function calculateKDRatio(
  kills: number,
  deaths: number
): RatioValue {
  if (deaths === 0) {
    if (kills === 0) {
      return { kind: 'na', value: null, display: 'N/A' };
    }
    return { kind: 'infinity', value: null, display: '∞' };
  }
  const value = kills / deaths;
  return { kind: 'number', value, display: formatRatio(value) };
}

export function calculateKDARatio(
  kills: number,
  deaths: number,
  assists: number
): RatioValue {
  if (deaths === 0) {
    if (kills === 0 && assists === 0) {
      return { kind: 'na', value: null, display: 'N/A' };
    }
    return { kind: 'infinity', value: null, display: '∞' };
  }
  const value = (kills + assists) / deaths;
  return { kind: 'number', value, display: formatRatio(value) };
}

export function calculateKillDeathDifference(
  kills: number,
  deaths: number
): number {
  return kills - deaths;
}

export function calculateTotalContributions(
  kills: number,
  assists: number
): number {
  return kills + assists;
}

export function formatRatio(n: number): string {
  if (!Number.isFinite(n)) return 'N/A';
  return n.toFixed(2);
}

/**
 * Additional kills needed for target KD assuming deaths unchanged.
 * Returns null if target invalid or deaths = 0 (∞ already / unreachable finite target).
 */
export function calculateRequiredKillsForTargetKD(
  kills: number,
  deaths: number,
  targetKd: number
): number | null {
  if (!(deaths > 0) || !(targetKd >= 0) || !Number.isFinite(targetKd)) {
    return null;
  }
  const requiredTotal = targetKd * deaths;
  const additional = Math.max(0, Math.ceil(requiredTotal - kills - 1e-12));
  return additional;
}

export function generateKdResult(args: {
  kills: number;
  deaths: number;
  assists: number;
  targetKd: number | null;
}): KdResult {
  const kd = calculateKDRatio(args.kills, args.deaths);
  const kda = calculateKDARatio(args.kills, args.deaths, args.assists);
  const diff = calculateKillDeathDifference(args.kills, args.deaths);
  const contrib = calculateTotalContributions(args.kills, args.assists);

  let kdBand: KdResult['kdBand'] = 'undefined';
  let kdBandLabel = 'KD undefined (zero deaths or no combat yet).';
  if (kd.kind === 'number' && kd.value != null) {
    if (kd.value < 1) {
      kdBand = 'below-one';
      kdBandLabel = 'Below 1.00 — more deaths than kills.';
    } else if (Math.abs(kd.value - 1) < 1e-12) {
      kdBand = 'equal-one';
      kdBandLabel = 'Exactly 1.00 — equal kills and deaths.';
    } else {
      kdBand = 'above-one';
      kdBandLabel = 'Above 1.00 — more kills than deaths.';
    }
  } else if (kd.kind === 'infinity') {
    kdBandLabel =
      'Infinity display — kills with zero deaths (conventional gaming notation).';
  }

  let additionalKillsNeeded: number | null = null;
  if (args.targetKd != null) {
    additionalKillsNeeded = calculateRequiredKillsForTargetKD(
      args.kills,
      args.deaths,
      args.targetKd
    );
  }

  let interpretation: string;
  if (kd.kind === 'number' && kd.value != null) {
    interpretation = `Your KD ratio of ${kd.display} means you have eliminated approximately ${kd.display} opponents for every death. Your KDA of ${kda.display} includes assists.`;
  } else if (kd.kind === 'infinity') {
    interpretation =
      'KD/KDA shown as ∞ — conventional gaming display when you have kills (or assists) and no deaths. Mathematically, division by zero is undefined.';
  } else {
    interpretation =
      'A KD ratio cannot be determined until at least one kill or death is recorded.';
  }

  return {
    kills: args.kills,
    deaths: args.deaths,
    assists: args.assists,
    kd,
    kda,
    killDeathDifference: diff,
    totalContributions: contrib,
    kdBand,
    kdBandLabel,
    targetKd: args.targetKd,
    additionalKillsNeeded,
    interpretation,
    summaryText: [
      `KD ${kd.display}`,
      `KDA ${kda.display}`,
      `${args.kills}/${args.deaths}/${args.assists}`,
    ].join(' · '),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: KdResult,
  pageUrl: string
): string {
  const diff =
    result.killDeathDifference >= 0
      ? `+${result.killDeathDifference}`
      : String(result.killDeathDifference);
  return [
    result.summaryText,
    `Diff ${diff} · Contributions ${result.totalContributions}`,
    `KD = K/D · KDA = (K+A)/D`,
    result.additionalKillsNeeded != null
      ? `Additional kills for target: ${result.additionalKillsNeeded}`
      : null,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
