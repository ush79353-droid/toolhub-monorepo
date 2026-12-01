'use client';

interface LernerIndexResultsProps {
  hasResult: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

/** Compact share actions — Lerner index stays inline (ADR-023). */
export function LernerIndexResults({
  hasResult,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: LernerIndexResultsProps) {
  if (!hasResult) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter price and marginal cost to see the Lerner index.
      </p>
    );
  }

  return null;
}
