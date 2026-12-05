'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { SaltDoughForm } from './SaltDoughForm';
import {
  DISCLAIMER,
  MODEL_NOTE,
  createBlankInput,
  createEmptyInput,
  type SaltDoughFieldErrors,
  type SaltDoughInput,
  type SaltDoughResult,
} from './types';
import { evaluateSaltDough } from './validation';

function inputsEqual(a: SaltDoughInput, b: SaltDoughInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function SaltDoughCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateSaltDough(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() =>
    initialEval.synced
      ? { ...initial, ...initialEval.synced }
      : initial
  );
  const [errors, setErrors] = React.useState<SaltDoughFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<SaltDoughResult | null>(
    () => initialEval.result
  );

  const commit = (next: SaltDoughInput) => {
    const evaluation = evaluateSaltDough(next);
    const syncedInput = evaluation.synced
      ? { ...next, ...evaluation.synced }
      : next;
    setInput(syncedInput);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const evaluation = evaluateSaltDough(input);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    if (evaluation.synced) {
      setInput({ ...input, ...evaluation.synced });
    }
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
            Salt Dough Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Flour · salt · water recipe scale
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <SaltDoughForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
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
