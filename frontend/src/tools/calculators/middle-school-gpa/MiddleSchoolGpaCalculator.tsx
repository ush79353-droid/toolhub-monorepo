'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { MiddleSchoolGpaForm } from './MiddleSchoolGpaForm';
import {
  DISCLAIMER,
  MODEL_NOTE,
  createEmptyInput,
  type MsGpaFieldErrors,
  type MsGpaInput,
  type MsGpaResult,
} from './types';
import {
  applyMsGpaEdit,
  clearGPACalculator,
  evaluateMsGpa,
  resetGPACalculator,
} from './validation';

function inputsEqual(a: MsGpaInput, b: MsGpaInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function MiddleSchoolGpaCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateMsGpa(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<MsGpaFieldErrors>(
    () => initialEval.errors,
  );
  const [result, setResult] = React.useState<MsGpaResult | null>(
    () => initialEval.result,
  );
  const [incomplete, setIncomplete] = React.useState(
    () => initialEval.incomplete,
  );

  const commit = (next: MsGpaInput) => {
    const evaluation = evaluateMsGpa(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setIncomplete(evaluation.incomplete);
  };

  const handleEdit = (patch: Partial<MsGpaInput>) => {
    commit(applyMsGpaEdit(input, patch));
  };

  const handleReload = () => {
    const fresh = resetGPACalculator();
    setBaseline(fresh);
    commit(fresh);
  };

  const handleClear = () => {
    const blank = clearGPACalculator(input);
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
            Middle School GPA Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Unweighted, credit-weighted &amp; cumulative GPA
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <MiddleSchoolGpaForm
          input={input}
          errors={errors}
          result={result}
          incomplete={incomplete}
          onEdit={handleEdit}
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
