'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { PortraitAspectRatioForm } from './PortraitAspectRatioForm';
import {
  createBlankInput,
  createEmptyInput,
  type PortraitAspectRatioFieldErrors,
  type PortraitAspectRatioInput,
  type PortraitAspectRatioResult,
} from './types';
import { evaluatePortraitAspectRatio } from './validation';

function inputsEqual(
  a: PortraitAspectRatioInput,
  b: PortraitAspectRatioInput
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function PortraitAspectRatioCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluatePortraitAspectRatio(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<PortraitAspectRatioFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<PortraitAspectRatioResult | null>(
    () => initialEval.result
  );

  const commit = (next: PortraitAspectRatioInput) => {
    const evaluation = evaluatePortraitAspectRatio(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setBaseline(fresh);
    commit(fresh);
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
            Portrait Aspect Ratio Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Resize to 9:16, 2:3, 4:5, or 3:2 while keeping proportions.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <PortraitAspectRatioForm
          input={input}
          errors={errors}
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
