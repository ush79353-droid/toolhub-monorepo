'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { WordsPerMinuteForm } from './WordsPerMinuteForm';
import { WordsPerMinuteResults } from './WordsPerMinuteResults';
import {
  createBlankInput,
  createEmptyInput,
  type WordsPerMinuteFieldErrors,
  type WordsPerMinuteInput,
  type WordsPerMinuteResult,
} from './types';
import { evaluateWordsPerMinute } from './validation';

function inputsEqual(a: WordsPerMinuteInput, b: WordsPerMinuteInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function WordsPerMinuteCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateWordsPerMinute(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<WordsPerMinuteFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<WordsPerMinuteResult | null>(
    () => initialEval.result
  );
  const [shared, setShared] = React.useState(false);

  const commit = (next: WordsPerMinuteInput) => {
    const evaluation = evaluateWordsPerMinute(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateWordsPerMinute(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setShared(false);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;
  const summary = shareable
    ? formatResultSummary(
        result,
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug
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
            Words per Minute Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Speaking · reading · reverse WPM
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <WordsPerMinuteForm input={input} errors={errors} onChange={commit} />
        <WordsPerMinuteResults result={result} />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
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
