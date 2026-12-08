'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { GdpForm } from './GdpForm';
import {
  DISCLAIMER,
  GUIDANCE_NOTE,
  MODEL_NOTE,
  createDefaultInput,
  createExampleInput,
  type GdpFieldErrors,
  type GdpInput,
  type GdpResult,
} from './types';
import {
  clearGdpCalculator,
  evaluateGdp,
  resetGdpCalculator,
} from './validation';

function eq(a: GdpInput, b: GdpInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function GdpCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();

  const [baseline, setBaseline] = React.useState(() => initial);
  const [draft, setDraft] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<GdpFieldErrors>({});
  const [result, setResult] = React.useState<GdpResult | null>(null);

  const run = (next: GdpInput) => {
    const evaluation = evaluateGdp(next);
    setDraft(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleChange = (next: GdpInput) => {
    // Live update when inputs change (Omni-style); clear stale result on invalid.
    const evaluation = evaluateGdp(next);
    setDraft(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = resetGdpCalculator();
    setBaseline(fresh);
    setDraft(fresh);
    setErrors({});
    setResult(null);
  };

  const handleClear = () => {
    const blank = clearGdpCalculator();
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
            GDP Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Expenditure approach · C + I + G + (X − M)
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>
        <p className="text-xs text-muted-foreground">
          In the following, you will get familiar with the logic of this
          calculator, how it works, and how to quickly answer the question: How
          to calculate nominal GDP? Use this calculator to understand the
          difference between real and nominal GDP, together with an explanation
          of some related definitions.
        </p>
        <GdpForm
          input={draft}
          errors={errors}
          result={result}
          onChange={handleChange}
          onCalculate={() => run(draft)}
          onClear={handleClear}
          onLoadExample={() => run(createExampleInput())}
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
