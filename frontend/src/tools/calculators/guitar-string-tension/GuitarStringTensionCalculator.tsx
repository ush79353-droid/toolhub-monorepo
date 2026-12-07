'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { GuitarStringTensionForm } from './GuitarStringTensionForm';
import {
  DISCLAIMER,
  MODEL_NOTE,
  createBlankInput,
  createEmptyInput,
  type GuitarStringTensionFieldErrors,
  type GuitarStringTensionInput,
  type GuitarStringTensionResult,
} from './types';
import { evaluateGuitarStringTension } from './validation';

function inputsEqual(
  a: GuitarStringTensionInput,
  b: GuitarStringTensionInput
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function GuitarStringTensionCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateGuitarStringTension(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<GuitarStringTensionFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<GuitarStringTensionResult | null>(
    () => initialEval.result
  );
  const [derivedFrequencyHz, setDerivedFrequencyHz] = React.useState<
    number | null
  >(() => initialEval.derivedFrequencyHz);

  const commit = (next: GuitarStringTensionInput) => {
    const evaluation = evaluateGuitarStringTension(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setDerivedFrequencyHz(evaluation.derivedFrequencyHz);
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
            Guitar String Tension Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Scale · pitch · μ · T = 4μL²f²
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <GuitarStringTensionForm
          input={input}
          errors={errors}
          result={result}
          derivedFrequencyHz={derivedFrequencyHz}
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
          copyText={copyText || summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
