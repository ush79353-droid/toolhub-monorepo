'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { GravelForm } from './GravelForm';
import {
  DISCLAIMER,
  GUIDANCE_NOTE,
  MODEL_NOTE,
  createDefaultInput,
  type GravelFieldErrors,
  type GravelInput,
  type GravelResult,
} from './types';
import {
  clearGravelCalculator,
  evaluateGravel,
  resetGravelCalculator,
} from './validation';

function eq(a: GravelInput, b: GravelInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function GravelCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const initialEval = evaluateGravel(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [draft, setDraft] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<GravelFieldErrors>(
    () => initialEval.errors,
  );
  const [result, setResult] = React.useState<GravelResult | null>(
    () => initialEval.result,
  );

  const run = (next: GravelInput) => {
    const evaluation = evaluateGravel(next);
    setDraft(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = resetGravelCalculator();
    setBaseline(fresh);
    run(fresh);
  };

  const handleClear = () => {
    const blank = clearGravelCalculator();
    setBaseline(blank);
    setDraft(blank);
    setErrors({});
    setResult(null);
  };

  const dirty = !eq(draft, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary = result?.summaryText ?? '';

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
            Gravel Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Area × depth → volume · density → weight · optional price
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>
        <GravelForm
          input={draft}
          errors={errors}
          result={result}
          onChange={setDraft}
          onCalculate={() => run(draft)}
          onClear={handleClear}
        />
        {result ? (
          <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
        ) : null}
        <p className="text-xs leading-relaxed text-muted-foreground">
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
