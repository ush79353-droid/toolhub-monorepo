'use client';

interface YoutubeMoneyResultsProps {
  hasResult: boolean;
}

export function YoutubeMoneyResults({ hasResult }: YoutubeMoneyResultsProps) {
  if (!hasResult) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter RPM and views to estimate creator revenue. Currency changes the symbol only.
      </p>
    );
  }

  return null;
}