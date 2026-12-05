'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { DatingTheoryForm } from './DatingTheoryForm';
import {
  DISCLAIMER,
  MODEL_NOTE,
  createBlankInput,
  createEmptyInput,
  type DatingTheoryFieldErrors,
  type DatingTheoryInput,
  type DatingTheoryResult,
} from './types';
import { evaluateDatingTheory } from './validation';

function inputsEqual(a: DatingTheoryInput, b: DatingTheoryInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function DatingTheoryCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateDatingTheory(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<DatingTheoryFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<DatingTheoryResult | null>(
    () => initialEval.result
  );

  const commit = (next: DatingTheoryInput) => {
    const evaluation = evaluateDatingTheory(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const evaluation = evaluateDatingTheory(input);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setBaseline(blank);
    commit(blank);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary =
    result != null ? formatResultSummary(result, pageUrl) : '';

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
            Dating Theory Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Optimal stopping · secretary problem
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <DatingTheoryForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
        />
        {result ? (
          <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
        ) : null}
        <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs leading-relaxed text-rose-950">
          {DISCLAIMER}
        </p>
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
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
