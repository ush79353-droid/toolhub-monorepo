'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { copyTextToClipboard } from '@/tools/shared/clipboard';

interface UppercaseToLowercaseResultsProps {
  output: string;
  hasInput: boolean;
  characters: number;
  words: number;
  lines: number;
  shared: boolean;
  canShare: boolean;
  onShare: () => void;
}

export function UppercaseToLowercaseResults({
  output,
  hasInput,
  characters,
  words,
  lines,
  shared,
  canShare,
  onShare,
}: UppercaseToLowercaseResultsProps) {
  const [copied, setCopied] = React.useState(false);

  if (!hasInput) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter or paste text above to see the lowercase result, character count, and word count.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <label htmlFor="upper-to-lower-output" className="mb-1.5 block text-[13px] font-medium text-accent">
          Lowercase result
        </label>
        <div className="rounded-lg border border-border bg-brand-softTeal/40 focus-within:ring-2 focus-within:ring-ring">
          <textarea
            id="upper-to-lower-output"
            rows={5}
            readOnly
            className="min-h-[120px] w-full resize-y break-words bg-transparent px-3 py-2.5 font-mono text-sm leading-relaxed text-accent outline-none"
            value={output}
            aria-live="polite"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          className="h-10"
          disabled={output.length === 0}
          onClick={() => {
            if (!output) return;
            void copyTextToClipboard(output).then((ok) => {
              if (!ok) return;
              setCopied(true);
              window.setTimeout(() => setCopied(false), 2000);
            });
          }}
        >
          {copied ? <Check className="mr-1.5 h-4 w-4" /> : <Copy className="mr-1.5 h-4 w-4" />}
          {copied ? 'Copied' : 'Copy result'}
        </Button>
        <Button type="button" variant="outline" className="h-10" onClick={onShare} disabled={!canShare && output.length === 0}>
          {shared ? <Check className="mr-1.5 h-4 w-4" /> : <Share2 className="mr-1.5 h-4 w-4" />}
          {shared ? (canShare ? 'Shared' : 'Copied') : 'Share result'}
        </Button>
      </div>

      <p className="text-xs text-muted-foreground" aria-live="polite">
        Characters: {characters}
        <span className="mx-2 text-border">·</span>
        Words: {words}
        <span className="mx-2 text-border">·</span>
        Lines: {lines}
      </p>

            <CalculatorActionsBar mode="feedback-only" />
    </div>
  );
}
