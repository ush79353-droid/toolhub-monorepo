'use client';

interface OnlineMarketingConversionResultsProps {
  hasResult: boolean;
}

export function OnlineMarketingConversionResults({
  hasResult,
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