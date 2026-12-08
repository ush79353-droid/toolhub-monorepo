'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { PaperWeightForm } from './PaperWeightForm';
import {
  DISCLAIMER,
  GUIDANCE_NOTE,
  MODEL_NOTE,
  createDefaultInput,
  type PaperWeightFieldErrors,
  type PaperWeightInput,
  type PaperWeightResult,
} from './types';
import {
  clearPaperWeightCalculator,
  evaluatePaperWeight,
  resetPaperWeightCalculator,
} from './validation';

function eq(a: PaperWeightInput, b: PaperWeightInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function PaperWeightCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const initialEval = evaluatePaperWeight(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [draft, setDraft] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<PaperWeightFieldErrors>(
    () => initialEval.errors,
  );
  const [result, setResult] = React.useState<PaperWeightResult | null>(
    () => initialEval.result,
  );

  const run = (next: PaperWeightInput) => {
    const evaluation = evaluatePaperWeight(next);
    setDraft(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleChange = (next: PaperWeightInput) => {
    setDraft(next);
    if (result) setResult(null);
  };

  const handleReload = () => {
    const fresh = resetPaperWeightCalculator();
    setBaseline(fresh);
    run(fresh);
  };

  const handleClear = () => {
    const blank = clearPaperWeightCalculator();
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
            Paper Weight Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            GSM × area × sheets → mass
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>
        <PaperWeightForm
          input={draft}
          errors={errors}
          result={result}
          onChange={handleChange}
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
