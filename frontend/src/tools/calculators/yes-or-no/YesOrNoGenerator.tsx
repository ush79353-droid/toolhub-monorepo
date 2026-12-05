'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import {
  appendDecision,
  calculateDecisionStatistics,
  emptyResult,
  formatCopyAnswer,
  formatResultSummary,
  formatShareText,
  generateYesOrNo,
} from './calculation';
import { YesOrNoForm } from './YesOrNoForm';
import { YesOrNoResults } from './YesOrNoResults';
import {
  createBlankInput,
  createEmptyInput,
  type YesNoFieldErrors,
  type YesNoGeneratorInput,
  type YesNoGeneratorResult,
} from './types';
import { validateQuestion } from './validation';

const REVEAL_MS = 400;

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function inputsEqual(a: YesNoGeneratorInput, b: YesNoGeneratorInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function YesOrNoGenerator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<YesNoFieldErrors>({});
  const [result, setResult] = React.useState<YesNoGeneratorResult>(() =>
    emptyResult()
  );
  const [isAnimating, setIsAnimating] = React.useState(false);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [copyError, setCopyError] = React.useState<string | null>(null);
  const animTimer = React.useRef<number | null>(null);
  const pendingAnswer = React.useRef<ReturnType<typeof generateYesOrNo> | null>(
    null
  );

  React.useEffect(() => {
    return () => {
      if (animTimer.current != null) window.clearTimeout(animTimer.current);
    };
  }, []);

  const commitInput = (next: YesNoGeneratorInput) => {
    setInput(next);
    setErrors(validateQuestion(next.question));
  };

  const handleReload = () => {
    if (animTimer.current != null) {
      window.clearTimeout(animTimer.current);
      animTimer.current = null;
    }
    pendingAnswer.current = null;
    setIsAnimating(false);
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(emptyResult());
    setCopiedId(null);
    setCopyError(null);
  };

  const handleClear = () => {
    if (animTimer.current != null) {
      window.clearTimeout(animTimer.current);
      animTimer.current = null;
    }
    pendingAnswer.current = null;
    setIsAnimating(false);
    const blank = createBlankInput();
    setInput(blank);
    setErrors({});
    setResult(emptyResult());
    setCopiedId(null);
    setCopyError(null);
  };

  const revealPending = () => {
    const answer = pendingAnswer.current;
    pendingAnswer.current = null;
    setIsAnimating(false);
    if (answer == null) return;
    setResult((prev) => appendDecision(prev, input.question, answer));
  };

  const handleGenerate = () => {
    const nextErrors = validateQuestion(input.question);
    setErrors(nextErrors);
    if (nextErrors.question) return;
    if (isAnimating) return;

    // Choose once per activation — never during SSR
    const answer = generateYesOrNo();
    pendingAnswer.current = answer;

    if (prefersReducedMotion()) {
      revealPending();
      return;
    }

    setIsAnimating(true);
    animTimer.current = window.setTimeout(() => {
      animTimer.current = null;
      revealPending();
    }, REVEAL_MS);
  };

  const handleClearHistory = () => {
    setResult((prev) => ({
      ...prev,
      history: [],
      stats: calculateDecisionStatistics([]),
      // Keep currentAnswer visible after clear-history per prompt
    }));
  };

  const markCopied = (id: string) => {
    setCopiedId(id);
    setCopyError(null);
    window.setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopy = async () => {
    const text = formatCopyAnswer(input.question, result.currentAnswer);
    if (!text) return;
    if (await copyTextToClipboard(text)) markCopied('answer');
    else
      setCopyError(
        'Clipboard copy failed. Select the answer text and copy manually.'
      );
  };

  const handleShare = async () => {
    const text = formatShareText(input.question, result.currentAnswer);
    if (!text) return;
    try {
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({ title: metadata.title, text });
        markCopied('share');
        return;
      }
    } catch {
      // fall through to clipboard
    }
    if (await copyTextToClipboard(text)) markCopied('share');
    else
      setCopyError(
        'Sharing unavailable. Clipboard copy also failed — copy manually.'
      );
  };

  const dirty = !inputsEqual(input, baseline) || result.currentAnswer != null;
  const summary = formatResultSummary(
    input.question,
    result.currentAnswer,
    result.stats,
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`
  );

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
            Yes or No Generator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Random 50/50 · entertainment
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <YesOrNoForm
          input={input}
          errors={errors}
          onChange={commitInput}
          onClearQuestion={() => commitInput({ ...input, question: '' })}
        />
        {copyError ? (
          <p className="text-xs text-destructive" role="alert">
            {copyError}
          </p>
        ) : null}
        <YesOrNoResults
          result={result}
          question={input.question}
          isAnimating={isAnimating}
          historyOpen={input.historyOpen}
          copiedId={copiedId}
          onGenerate={handleGenerate}
          onCopy={() => void handleCopy()}
          onShare={() => void handleShare()}
          onClearHistory={handleClearHistory}
          onToggleHistory={() =>
            commitInput({ ...input, historyOpen: !input.historyOpen })
          }
          generateDisabled={Boolean(errors.question) || isAnimating}
        />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={
            typeof window !== 'undefined'
              ? window.location.href
              : `/tools/${metadata.slug}`
          }
          shareTitle={metadata.title}
          shareText={summary}
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
