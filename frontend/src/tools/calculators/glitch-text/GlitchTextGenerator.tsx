'use client';

import * as React from 'react';
import { Share2, ThumbsDown, ThumbsUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ToolComponentProps } from '@/tools/types';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatResultSummary } from './calculation';
import { GlitchTextForm } from './GlitchTextForm';
import { GlitchTextResults } from './GlitchTextResults';
import {
  createBlankInput,
  createEmptyInput,
  type GlitchTextFieldErrors,
  type GlitchTextInput,
  type GlitchTextResult,
} from './types';
import { evaluateGlitchText } from './validation';

function inputsEqual(a: GlitchTextInput, b: GlitchTextInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function GlitchTextGenerator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateGlitchText(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<GlitchTextFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<GlitchTextResult | null>(
    () => initialEval.result
  );
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [shared, setShared] = React.useState(false);
  const [canShare, setCanShare] = React.useState(false);
  const [feedback, setFeedback] = React.useState<'yes' | 'no' | null>(null);

  React.useEffect(() => {
    setCanShare(typeof navigator.share === 'function');
  }, []);

  const commit = (next: GlitchTextInput) => {
    const evaluation = evaluateGlitchText(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateGlitchText(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setCopiedId(null);
    setShared(false);
    setFeedback(null);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setErrors({});
    setResult(null);
    setCopiedId(null);
    setShared(false);
    setFeedback(null);
  };

  const handleRegenerate = () => {
    commit({ ...input, seed: (input.seed + 1) >>> 0 || 1 });
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;
  const summary = shareable
    ? formatResultSummary(
        result,
        input.text,
        typeof window !== 'undefined'
          ? window.location.href
          : `/tools/${metadata.slug}`
      )
    : '';

  const handleCopyGlitch = async () => {
    if (!result) return;
    if (await copyTextToClipboard(result.output)) {
      setCopiedId('glitch');
      window.setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleCopyOriginal = async () => {
    if (!input.text) return;
    if (await copyTextToClipboard(input.text)) {
      setCopiedId('original');
      window.setTimeout(() => setCopiedId(null), 2000);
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
      setCopiedId('share');
      window.setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <section
      aria-label={`${metadata.title} tool panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">
            Glitch Text Generator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Unicode Zalgo · combining marks
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <GlitchTextForm
          input={input}
          errors={errors}
          onChange={commit}
          onRegenerate={handleRegenerate}
        />
        <GlitchTextResults
          result={result}
          originalText={input.text}
          copiedId={copiedId}
          onCopyGlitch={() => void handleCopyGlitch()}
          onCopyOriginal={() => void handleCopyOriginal()}
        />

        <div className="grid grid-cols-[auto_1fr] gap-3 border-t border-border pt-4">
          <button
            type="button"
            onClick={() => void handleShare()}
            disabled={!shareable}
            className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-3.5 text-center transition-colors hover:bg-muted/20 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-rose-500 text-white">
              <Share2 className="h-4 w-4" />
            </div>
            <span className="text-xs font-semibold text-accent">
              {shared || copiedId === 'share' ? 'Shared' : 'Share result'}
            </span>
          </button>
          <div className="flex flex-col gap-2">
            <Button
              type="button"
              variant="outline"
              className="h-10 w-full justify-center text-sm"
              onClick={handleReload}
            >
              Reset calculator
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-10 w-full justify-center text-sm"
              onClick={handleClear}
              disabled={!dirty && !input.text}
            >
              Clear all
            </Button>
          </div>
        </div>

        {!isEmbed ? (
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs text-muted-foreground">
            <span>Was this tool helpful?</span>
            <div className="flex gap-2">
              <button
                type="button"
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 ${
                  feedback === 'yes'
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-border'
                }`}
                onClick={() => setFeedback('yes')}
              >
                <ThumbsUp className="h-3.5 w-3.5" /> Yes
              </button>
              <button
                type="button"
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 ${
                  feedback === 'no'
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-border'
                }`}
                onClick={() => setFeedback('no')}
              >
                <ThumbsDown className="h-3.5 w-3.5" /> No
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
