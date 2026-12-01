'use client';

interface PaybackPeriodResultsProps {
  hasResult: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function PaybackPeriodResults({
  hasResult,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: PaybackPeriodResultsProps) {
  if (!hasResult) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter an initial investment and cash flows to estimate payback and discounted payback.
      </p>
    );
  }

  return null;
}
