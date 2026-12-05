'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { PricePerWeightForm } from './PricePerWeightForm';
import {
  createBlankInput,
  createEmptyInput,
  type ProductOptionResult,
  type PricePerWeightFieldErrors,
  type PricePerWeightInput,
  type PricePerWeightResult,
} from './types';
import { evaluatePricePerWeight } from './validation';

function inputsEqual(a: PricePerWeightInput, b: PricePerWeightInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function PricePerWeightCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluatePricePerWeight(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<PricePerWeightFieldErrors>(
    () => initialEval.errors
  );
  const [optionA, setOptionA] = React.useState<ProductOptionResult | null>(
    () => initialEval.optionA
  );
  const [optionB, setOptionB] = React.useState<ProductOptionResult | null>(
    () => initialEval.optionB
  );
  const [result, setResult] = React.useState<PricePerWeightResult | null>(
    () => initialEval.result
  );

  const applyEval = (
    next: PricePerWeightInput,
    evaluation: ReturnType<typeof evaluatePricePerWeight>
  ) => {
    setInput(next);
    setErrors(evaluation.errors);
    setOptionA(evaluation.optionA);
    setOptionB(evaluation.optionB);
    setResult(evaluation.result);
  };

  const commit = (next: PricePerWeightInput) => {
    applyEval(next, evaluatePricePerWeight(next));
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setBaseline(fresh);
    applyEval(fresh, evaluatePricePerWeight(fresh));
  };

  const handleClear = () => {
    const blank = createBlankInput('weight');
    setBaseline(blank);
    applyEval(blank, evaluatePricePerWeight(blank));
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
            Price per Weight Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Compare two products by cost per gram, kilogram, pound, or ounce.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <PricePerWeightForm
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
