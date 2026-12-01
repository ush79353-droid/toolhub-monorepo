'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import type { TranslationDirection } from './types';

interface LeetSpeakResultsProps {
  output: string;
  hasInput: boolean;
  direction: TranslationDirection;
  shared: boolean;
  canShare: boolean;
  onShare: () => void;
}

export function LeetSpeakResults({
  output,
  hasInput,
  direction,
  shared,
  canShare,
  onShare,
}: LeetSpeakResultsProps) {
  const [copied, setCopied] = React.useState(false);

  if (!hasInput) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter text above to see the leet-speak translation. Reverse mode is approximate.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <label htmlFor="leet-speak-output" className="mb-1.5 block text-[13px] font-medium text-accent">
          Translation
        </label>
        <div className="rounded-lg border border-border bg-brand-softTeal/40 focus-within:ring-2 focus-within:ring-ring">
          <textarea
            id="leet-speak-output"
            rows={5}
            readOnly
            className="min-h-[120px] w-full resize-y break-words bg-transparent px-3 py-2.5 font-mono text-sm leading-relaxed text-accent outline-none"
            value={output}
            aria-live="polite"
          />
        </div>
        {direction === 'leet-to-text' ? (
          <p className="text-xs text-amber-800" role="status">
            Approximate reverse mapping: digit 1 becomes I (not L). Unknown symbols stay as-is.
          </p>
        ) : null}
      </div>
        <CalculatorActionsBar
          onReload={() => { if (typeof window !== 'undefined') window.location.reload(); }}
          onClear={() => { if (typeof window !== 'undefined') window.location.reload(); }}
          clearDisabled={false}
        />
    </div>
  );
}
