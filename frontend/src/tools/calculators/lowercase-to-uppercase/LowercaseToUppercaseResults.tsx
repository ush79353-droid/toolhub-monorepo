'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
import { copyTextToClipboard } from '@/tools/shared/clipboard';

interface LowercaseToUppercaseResultsProps {
  output: string;
  hasInput: boolean;
  characters: number;
  words: number;
  lines: number;
  shared: boolean;
  canShare: boolean;
  onShare: () => void;
}

export function LowercaseToUppercaseResults({
  output,
  hasInput,
  characters,
  words,
  lines,
  shared,
  canShare,
  onShare,
}: LowercaseToUppercaseResultsProps) {
  const [copied, setCopied] = React.useState(false);

  if (!hasInput) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter or paste text above to see the uppercase result, character count, and word count.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <label htmlFor="lower-to-upper-output" className="mb-1.5 block text-[13px] font-medium text-accent">
          Uppercase result
        </label>
        <div className="rounded-lg border border-border bg-brand-softTeal/40 focus-within:ring-2 focus-within:ring-ring">
          <textarea
            id="lower-to-upper-output"
            rows={5}
            readOnly
            className="min-h-[120px] w-full resize-y break-words bg-transparent px-3 py-2.5 font-mono text-sm leading-relaxed text-accent outline-none"
            value={output}
            aria-live="polite"
          />
        </div>
      </div>

<p className="text-xs text-muted-foreground" aria-live="polite">
        Characters (Unicode code points): {characters}
        <span className="mx-2 text-border">·</span>
        Words: {words}
        <span className="mx-2 text-border">·</span>
        Lines: {lines}
      </p>

            <CalculatorActionsBar
          onReload={() => { if (typeof window !== 'undefined') window.location.reload(); }}
          onClear={() => { if (typeof window !== 'undefined') window.location.reload(); }}
          clearDisabled={false}
        />
    </div>
  );
}
