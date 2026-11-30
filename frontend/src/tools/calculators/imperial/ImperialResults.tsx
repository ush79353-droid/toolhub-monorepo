'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatImperial } from './calculation';
import { fieldsForCategory } from './types';
import type { ImperialResult } from './types';

interface ImperialResultsProps {
  result: ImperialResult | null;
  invalid: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
  /** Eyebrow above the primary result line. */
  resultHeading?: string;
}

export function ImperialResults({
  result,
  invalid,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
  resultHeading = 'Imperial conversion',
}: ImperialResultsProps) {

  if (invalid) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a valid value for the selected measurement category.
      </p>
    );
  }

  if (!result) {
    return (
      <div className="space-y-4">
        <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
          Results appear after you enter a value. Choose a category, then edit any unit field.
        </p>
        <FeedbackRow feedback={feedback} setFeedback={setFeedback} />
      </div>
    );
  }

  const source = fieldsForCategory(result.category).find((f) => f.key === result.sourceKey);
  const preview = fieldsForCategory(result.category)
    .filter((f) => f.section !== 'other')
    .slice(0, 4);

  return (
    <div className="space-y-4">
      <div
        className="rounded-xl border border-border bg-brand-softTeal/40 px-4 py-4 sm:px-5"
        aria-live="polite"
      >
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {resultHeading}
        </p>
        <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-accent sm:text-xl">
          {formatImperial(result.values[result.sourceKey]!, result.category)}{' '}
          {source?.symbol ?? result.sourceKey}
        </p>
        <ul className="mt-3 space-y-1 text-sm tabular-nums text-muted-foreground">
          {preview.map((field) => (
            <li key={field.key}>
              {formatImperial(result.values[field.key]!, result.category)} {field.symbol}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" className="h-10" onClick={onCopy}>
          {copied ? <Check className="mr-1.5 h-4 w-4" /> : <Copy className="mr-1.5 h-4 w-4" />}
          {copied ? 'Copied' : 'Copy result'}
        </Button>
        <Button
          type="button"
          variant="outline"
          className="h-10"
          onClick={onShare}
          disabled={!canShare}
        >
          {shared ? <Check className="mr-1.5 h-4 w-4" /> : <Share2 className="mr-1.5 h-4 w-4" />}
          {shared ? 'Shared' : 'Share result'}
        </Button>
      </div>

      <FeedbackRow feedback={feedback} setFeedback={setFeedback} />
    </div>
  );
}

function FeedbackRow({
  feedback,
  setFeedback,
}: {
  feedback: 'yes' | 'no' | null;
  setFeedback: (value: 'yes' | 'no') => void;
}) {
  return (
        <CalculatorActionsBar mode="feedback-only" />
  );
}
