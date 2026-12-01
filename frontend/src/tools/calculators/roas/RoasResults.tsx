'use client';

interface RoasResultsProps {
  hasResult: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function RoasResults({
  hasResult,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: RoasResultsProps) {
  if (!hasResult) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter ad spend and ad revenue to calculate ROAS and ad-only ROI.
      </p>
    );
  }

  return null;
}
