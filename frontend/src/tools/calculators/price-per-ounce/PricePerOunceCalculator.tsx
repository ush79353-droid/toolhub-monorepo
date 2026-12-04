'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { PricePerOunceForm } from './PricePerOunceForm';
import {
  createBlankInput,
  createEmptyInput,
  type ProductOptionResult,
  type PricePerOunceFieldErrors,
  type PricePerOunceInput,
  type PricePerOunceResult,
} from './types';
import { evaluatePricePerOunce } from './validation';

function inputsEqual(a: PricePerOunceInput, b: PricePerOunceInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function PricePerOunceCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluatePricePerOunce(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<PricePerOunceFieldErrors>(
    () => initialEval.errors
  );
  const [optionA, setOptionA] = React.useState<ProductOptionResult | null>(
    () => initialEval.optionA
  );
  const [optionB, setOptionB] = React.useState<ProductOptionResult | null>(
    () => initialEval.optionB
  );
  const [result, setResult] = React.useState<PricePerOunceResult | null>(
    () => initialEval.result
  );

  const applyEval = (
    next: PricePerOunceInput,
    evaluation: ReturnType<typeof evaluatePricePerOunce>
  ) => {
    setInput(next);
    setErrors(evaluation.errors);
    setOptionA(evaluation.optionA);
    setOptionB(evaluation.optionB);
    setResult(evaluation.result);
  };

  const commit = (next: PricePerOunceInput) => {
    applyEval(next, evaluatePricePerOunce(next));
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setBaseline(fresh);
    applyEval(fresh, evaluatePricePerOunce(fresh));
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setBaseline(blank);
    applyEval(blank, evaluatePricePerOunce(blank));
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
            Price per Ounce Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Compare two products by cost per ounce.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <PricePerOunceForm
          input={input}
          errors={errors}
          optionA={optionA}
          optionB={optionB}
          result={result}
          onChange={commit}
        />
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
