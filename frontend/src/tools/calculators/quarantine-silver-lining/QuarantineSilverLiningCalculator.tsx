'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { QuarantineSilverLiningForm } from './QuarantineSilverLiningForm';
import { QuarantineSilverLiningResults } from './QuarantineSilverLiningResults';
import {
  createBlankInput,
  createEmptyInput,
  type QuarantineFieldErrors,
  type QuarantineSilverLiningInput,
  type QuarantineSilverLiningResult,
} from './types';
import { evaluateQuarantineSilverLining } from './validation';

function inputsEqual(
  a: QuarantineSilverLiningInput,
  b: QuarantineSilverLiningInput
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

function downloadTxt(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function QuarantineSilverLiningCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateQuarantineSilverLining(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<QuarantineFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<QuarantineSilverLiningResult | null>(
    () => initialEval.result
  );

  const commit = (next: QuarantineSilverLiningInput) => {
    const evaluation = evaluateQuarantineSilverLining(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateQuarantineSilverLining(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setErrors({});
    setResult(null);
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
            Quarantine Silver Lining
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Time · cost · emissions estimates
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <QuarantineSilverLiningForm
          input={input}
          errors={errors}
          onChange={commit}
        />
        <QuarantineSilverLiningResults result={result} />

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="h-10 rounded-lg border border-border bg-white px-3 text-sm font-medium text-accent disabled:opacity-50"
            disabled={!summary}
            onClick={() =>
              downloadTxt('quarantine-silver-lining-estimate.txt', summary)
            }
          >
            Download TXT
          </button>
        </div>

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
