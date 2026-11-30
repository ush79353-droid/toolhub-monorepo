'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { StandingDeskHeightForm } from './StandingDeskHeightForm';
import { StandingDeskHeightResults } from './StandingDeskHeightResults';
import {
  createBlankInput,
  createEmptyInput,
  type StandingDeskHeightFieldErrors,
  type StandingDeskHeightInput,
  type StandingDeskHeightResult,
} from './types';
import { evaluateStandingDeskHeight } from './validation';

function inputsEqual(
  a: StandingDeskHeightInput,
  b: StandingDeskHeightInput
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function StandingDeskHeightCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateStandingDeskHeight(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<StandingDeskHeightFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<StandingDeskHeightResult | null>(
    () => initialEval.result
  );
  const [shared, setShared] = React.useState(false);

  const commit = (next: StandingDeskHeightInput) => {
    const evaluation = evaluateStandingDeskHeight(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateStandingDeskHeight(fresh);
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
            Standing Desk Height Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Elbow height · sit/stand · MET calories
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <StandingDeskHeightForm
          input={input}
          errors={errors}
          onChange={commit}
        />
        <StandingDeskHeightResults result={result} />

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
