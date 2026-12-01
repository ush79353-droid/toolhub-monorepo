'use client';

interface OnlineMarketingConversionResultsProps {
  hasResult: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function OnlineMarketingConversionResults({
  hasResult,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: OnlineMarketingConversionResultsProps) {
  if (!hasResult) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter funnel, cost, or revenue values to fill related marketing metrics.
      </p>
    );
  }

  return null;
}
