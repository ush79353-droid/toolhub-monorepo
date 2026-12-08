'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { LoveForm } from './LoveForm';
import {
  DISCLAIMER,
  createDefaultInput,
  createEmptyInput,
  type LoveFieldErrors,
  type LoveInput,
  type LoveResult,
} from './types';
import { evaluateLove, resetLoveCalculator } from './validation';

function inputsEqual(a: LoveInput, b: LoveInput): boolean {
  return a.name1 === b.name1 && a.name2 === b.name2;
}

export function LoveCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<LoveFieldErrors>({});
  const [result, setResult] = React.useState<LoveResult | null>(null);
  const busy = React.useRef(false);

  const handleCalculate = () => {
    if (busy.current) return;
    busy.current = true;
    try {
      const evaluation = evaluateLove(input);
      setErrors(evaluation.errors);
      setResult(evaluation.result);
      if (evaluation.result) {
        window.requestAnimationFrame(() => {
          document
            .getElementById('love-results')
            ?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      }
    } finally {
      busy.current = false;
    }
  };

  const handleReset = () => {
    const blank = resetLoveCalculator();
    setBaseline(blank);
    setInput(blank);
    setErrors({});
    setResult(null);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setBaseline(fresh);
    setInput(fresh);
    setErrors({});
    setResult(null);
  };

  const dirty = !inputsEqual(input, baseline) || result != null;
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary =
    result != null ? formatResultSummary(result, pageUrl) : metadata.title;
  const copyText = result?.summaryText ?? '';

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
            Love Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Entertainment name compatibility · 0–100%
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <LoveForm
          input={input}
          errors={errors}
          result={result}
          onChange={(next) => {
            setInput(next);
            if (result) setResult(null);
          }}
          onCalculate={handleCalculate}
          onReset={handleReset}
        />
        <p className="text-xs leading-relaxed text-muted-foreground">
          {DISCLAIMER}
        </p>
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary}
          copyText={copyText || summary}
          onReload={handleReload}
          onClear={handleReset}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
