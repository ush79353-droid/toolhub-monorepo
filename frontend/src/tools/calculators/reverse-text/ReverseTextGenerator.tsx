'use client';

import * as React from 'react';
import { Share2, ThumbsDown, ThumbsUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatResultSummary } from './calculation';
import { ReverseTextForm } from './ReverseTextForm';
import { ReverseTextResults } from './ReverseTextResults';
import {
  createBlankInput,
  createEmptyInput,
  type ReverseTextFieldErrors,
  type ReverseTextInput,
  type ReverseTextResult,
} from './types';
import { evaluateReverseText } from './validation';

function inputsEqual(a: ReverseTextInput, b: ReverseTextInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

function downloadTxt(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function ReverseTextGenerator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateReverseText(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<ReverseTextFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<ReverseTextResult | null>(
    () => initialEval.result
  );
  const [copied, setCopied] = React.useState<'out' | 'in' | null>(null);
  const [shared, setShared] = React.useState(false);
  const [canShare, setCanShare] = React.useState(false);
  const [feedback, setFeedback] = React.useState<'yes' | 'no' | null>(null);

  React.useEffect(() => {
    setCanShare(typeof navigator.share === 'function');
  }, []);

  const commit = (next: ReverseTextInput) => {
    const evaluation = evaluateReverseText(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateReverseText(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setCopied(null);
    setShared(false);
    setFeedback(null);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setErrors({});
    setResult(evaluateReverseText(blank).result);
    setCopied(null);
    setShared(false);
    setFeedback(null);
  };

  const handleSwap = () => {
    if (!result) return;
    commit({ ...input, text: result.output });
  };

  const dirty = !inputsEqual(input, baseline);
  const summary =
    result != null
      ? formatResultSummary(
          result,
          input.text,
          typeof window !== 'undefined'
            ? window.location.href
            : '/tools/' + metadata.slug
        )
      : '';

  const handleCopyOut = async () => {
    if (!result || input.text.length === 0) return;
    if (await copyTextToClipboard(result.output)) {
      setCopied('out');
      window.setTimeout(() => setCopied(null), 2000);
    }
  };

  const handleCopyIn = async () => {
    if (input.text.length === 0) return;
    if (await copyTextToClipboard(input.text)) {
      setCopied('in');
      window.setTimeout(() => setCopied(null), 2000);
    }
  };

  const handleShare = async () => {
    if (!summary) return;
    if (canShare) {
      try {
        await navigator.share({ title: metadata.title, text: summary });
        setShared(true);
        window.setTimeout(() => setShared(false), 2000);
        return;
      } catch {
        // fall through
      }
    }
    if (await copyTextToClipboard(summary)) {
      setCopied('out');
      window.setTimeout(() => setCopied(null), 2000);
    }
  };

  return (
    <section
      aria-label={`${metadata.title} converter panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">
            Reverse Text Generator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Words · lines · palindromes · Unicode-safe
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <ReverseTextForm input={input} errors={errors} onChange={commit} />
        <ReverseTextResults
          result={result}
          original={input.text}
          onCopyOutput={() => void handleCopyOut()}
          onCopyOriginal={() => void handleCopyIn()}
          copied={copied}
        />

        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            className="h-10"
            onClick={handleSwap}
            disabled={!result || input.text.length === 0}
          >
            Swap input ↔ output
          </Button>
          <Button
            type="button"
            variant="outline"
            className="h-10"
            onClick={() =>
              result &&
              downloadTxt('omega-reversed-text.txt', result.output)
            }
            disabled={!result || input.text.length === 0}
          >
            Download TXT
          </Button>
        </div>

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty && input.text.length === 0}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
