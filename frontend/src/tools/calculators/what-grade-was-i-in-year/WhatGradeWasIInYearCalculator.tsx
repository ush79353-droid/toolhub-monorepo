'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { WhatGradeWasIInYearForm } from './WhatGradeWasIInYearForm';
import {
  DISCLAIMER,
  MODEL_NOTE,
  createBlankInput,
  createEmptyInput,
  type WhatGradeWasIInYearFieldErrors,
  type WhatGradeWasIInYearInput,
  type WhatGradeWasIInYearResult,
} from './types';
import { evaluateWhatGradeWasIInYear } from './validation';

function inputsEqual(
  a: WhatGradeWasIInYearInput,
  b: WhatGradeWasIInYearInput
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function WhatGradeWasIInYearCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const nowYear = new Date().getFullYear();
  const initial = createEmptyInput();
  const initialEval = evaluateWhatGradeWasIInYear(initial, nowYear);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<WhatGradeWasIInYearFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] =
    React.useState<WhatGradeWasIInYearResult | null>(
      () => initialEval.result
    );

  const commit = (next: WhatGradeWasIInYearInput) => {
    const evaluation = evaluateWhatGradeWasIInYear(next, nowYear);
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
            What Grade Was I in Year
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Starting grade · school year · year of interest
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <WhatGradeWasIInYearForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
          nowYear={nowYear}
        />
        {result ? (
          <>
            <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
            <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
          </>
        ) : null}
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
