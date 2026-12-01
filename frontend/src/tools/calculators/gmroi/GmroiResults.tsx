'use client';

import type { GmroiResult } from './types';

interface GmroiResultsProps {
  result: GmroiResult | null;
  invalid: boolean;
  incomplete: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

/** Compact share actions — GMROI stays inline (ADR-023). */
export function GmroiResults({
  result,
  invalid,
  incomplete,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: GmroiResultsProps) {
  if (invalid) {
    return (
      <p className="text-sm text-muted-foreground">
        Fix the highlighted fields to calculate GMROI.
      </p>
    );
  }

  if (incomplete || !result) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter average inventory cost and gross profit to see GMROI. Starting and final inventory
        can auto-fill the average.
      </p>
    );
  }

  return null;
}
