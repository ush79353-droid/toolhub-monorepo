'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { OlgaTokarczukBooksForm } from './OlgaTokarczukBooksForm';
import { OlgaTokarczukBooksResults } from './OlgaTokarczukBooksResults';
import {
  createBlankInput,
  createEmptyInput,
  type OlgaFieldErrors,
  type OlgaReadingResult,
  type OlgaTokarczukInput,
} from './types';
import { evaluateOlgaTokarczuk } from './validation';

function inputsEqual(a: OlgaTokarczukInput, b: OlgaTokarczukInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function OlgaTokarczukBooksCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateOlgaTokarczuk(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<OlgaFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<OlgaReadingResult | null>(
    () => initialEval.result
  );

  const commit = (next: OlgaTokarczukInput) => {
    const evaluation = evaluateOlgaTokarczuk(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateOlgaTokarczuk(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setBaseline(blank);
    const evaluation = evaluateOlgaTokarczuk(blank);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary =
    result != null
      ? formatResultSummary(
          result,
          typeof window !== 'undefined'
            ? window.location.href
            : `/tools/${metadata.slug}`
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
            Olga Tokarczuk Books Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Reading plan · English editions
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <OlgaTokarczukBooksForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
        />
        <OlgaTokarczukBooksResults result={result} />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={
            typeof window !== 'undefined'
              ? window.location.href
              : `/tools/${metadata.slug}`
          }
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
