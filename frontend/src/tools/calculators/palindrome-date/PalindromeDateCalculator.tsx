'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { PalindromeDateForm } from './PalindromeDateForm';
import { PalindromeDateResults } from './PalindromeDateResults';
import {
  createBlankInput,
  createEmptyInput,
  type PalindromeDateFieldErrors,
  type PalindromeDateInput,
  type PalindromeDateResult,
} from './types';
import { evaluatePalindromeDate } from './validation';

function inputsEqual(a: PalindromeDateInput, b: PalindromeDateInput): boolean {
  return (
    a.startDate === b.startDate &&
    a.endDate === b.endDate &&
    a.dateFormat === b.dateFormat &&
    a.yearFormat === b.yearFormat &&
    a.showDigitString === b.showDigitString &&
    a.preferencesOpen === b.preferencesOpen &&
    a.funFactOpen === b.funFactOpen
  );
}

export function PalindromeDateCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluatePalindromeDate(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<PalindromeDateFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<PalindromeDateResult | null>(
    () => initialEval.result
  );
  const [currentIndex, setCurrentIndex] = React.useState(0);

  const commit = (next: PalindromeDateInput) => {
    const evaluation = evaluatePalindromeDate(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setCurrentIndex(0);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluatePalindromeDate(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setCurrentIndex(0);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setBaseline(blank);
    const evaluation = evaluatePalindromeDate(blank);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setCurrentIndex(0);
  };

  const dirty = !inputsEqual(input, baseline);
  const hasPartialInput =
    input.startDate.trim() !== '' || input.endDate.trim() !== '';
  const current =
    result && result.totalCount > 0
      ? (result.matches[
          Math.min(currentIndex, result.totalCount - 1)
        ] ?? null)
      : null;
  const summary =
    result != null
      ? formatResultSummary(
          result,
          typeof window !== 'undefined'
            ? window.location.href
            : `/tools/${metadata.slug}`,
          current
        )
      : '';

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">
            Palindrome Date Finder
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Format-aware · range search · calendar matches
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <PalindromeDateForm
          input={input}
          errors={errors}
          digitPatternHint={result?.digitPatternHint}
          onChange={commit}
        />
        <PalindromeDateResults
          result={result}
          currentIndex={currentIndex}
          showDigitString={input.showDigitString}
          funFactOpen={input.funFactOpen}
          hasPartialInput={hasPartialInput}
          onNavigate={setCurrentIndex}
          onToggleFunFact={() =>
            setInput((prev) => ({
              ...prev,
              funFactOpen: !prev.funFactOpen,
            }))
          }
        />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={
            typeof window !== 'undefined'
              ? window.location.href
              : `/tools/${metadata.slug}`
          }
          shareTitle={metadata.title}
          shareText={summary || metadata.title}
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty && !result}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
