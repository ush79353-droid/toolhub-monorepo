'use client';

interface YoutubeMoneyResultsProps {
  hasResult: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function YoutubeMoneyResults({
  hasResult,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: YoutubeMoneyResultsProps) {
  if (!hasResult) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter RPM and views to estimate creator revenue. Currency changes the symbol only.
      </p>
    );
  }

  return null;
}
