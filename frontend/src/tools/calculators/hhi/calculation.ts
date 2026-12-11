import type { HhiResult } from './types';

/**
 * HHI = Σ (market share %)² for each listed firm.
 * Shares are percentages (0–100), not decimals.
 */
export function calculateHhi(shares: readonly number[]): HhiResult | null {
  if (shares.length === 0) return null;
  if (!shares.every((s) => Number.isFinite(s) && s >= 0)) return null;

  const shareTotal = shares.reduce((sum, s) => sum + s, 0);
  if (!Number.isFinite(shareTotal) || shareTotal > 100) return null;

  const hhi = shares.reduce((sum, s) => sum + s * s, 0);
  if (!Number.isFinite(hhi)) return null;

  const formattedHhi = Number(hhi.toFixed(4)).toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 4,
  });
  const formattedShareTotal = Number(shareTotal.toFixed(4)).toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 4,
  });

  return {
    shares: [...shares],
    shareTotal,
    hhi,
    firmCount: shares.length,
    coversPartialMarket: shareTotal < 100,
    formattedHhi,
    formattedShareTotal,
  };
}

function formatSharePercent(share: number): string {
  return Number(share.toFixed(4)).toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 4,
  });
}

/** Multi-line copy/share text for CalculatorActionsBar. */
export function formatResultSummary(
  toolTitle: string,
  result: HhiResult | null,
  pageUrl: string
): string {
  if (!result) return '';

  const lines = [`${toolTitle} | Omega Calculators`];
  result.shares.forEach((share, index) => {
    lines.push(`Firm ${index + 1}: ${formatSharePercent(share)}%`);
  });
  lines.push(`Share total: ${result.formattedShareTotal}%`);
  lines.push(`HHI: ${result.formattedHhi}`);
  if (result.coversPartialMarket) {
    lines.push(
      `Note: Based on ${result.firmCount} listed firm${result.firmCount === 1 ? '' : 's'} totaling ${result.formattedShareTotal}% of the market (not a full 100%).`
    );
  }

  const url = pageUrl.trim();
  if (url) lines.push(url);
  return lines.join('\n');
}
