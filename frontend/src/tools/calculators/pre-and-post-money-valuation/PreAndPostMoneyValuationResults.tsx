'use client';

interface PreAndPostMoneyValuationResultsProps {
  hasResult: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function PreAndPostMoneyValuationResults({
  hasResult,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: PreAndPostMoneyValuationResultsProps) {
  if (!hasResult) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter any two related values. Blank fields fill automatically without overwriting what you
        typed.
      </p>
    );
  }

  return null;
}
