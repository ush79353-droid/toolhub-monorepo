'use client';

import { NUMBER_SYSTEM_LABELS, type DataUnit, type NumberSystem } from './types';

interface MbToGbResultsProps {
  values: Record<DataUnit, string> | null;
  numberSystem: NumberSystem;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function MbToGbResults({
  values,
  numberSystem,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: MbToGbResultsProps) {
  if (!values) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a non-negative value in megabytes or gigabytes to begin.
      </p>
    );
  }

  const factor = numberSystem === 'decimal' ? '1000' : '1024';

  return (
    <div className="space-y-4">
      <div
        className="rounded-xl border border-border bg-brand-softTeal/40 px-4 py-4 sm:px-5"
        aria-live="polite"
      >
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Conversion summary
        </p>
        <p className="mt-1 text-xs text-muted-foreground">{NUMBER_SYSTEM_LABELS[numberSystem]}</p>
        <ul className="mt-3 space-y-1.5 font-mono text-sm tabular-nums text-accent">
          <li className="break-all">
            {values.MB} MB = {values.GB} GB
          </li>
        </ul>
        <p className="mt-3 font-mono text-xs text-muted-foreground">
          GB = MB / {factor} · MB = GB × {factor}
        </p>
      </div>

</div>
  );
}
