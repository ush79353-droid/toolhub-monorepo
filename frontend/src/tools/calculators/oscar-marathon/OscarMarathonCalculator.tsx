'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { OscarMarathonForm } from './OscarMarathonForm';
import { OscarMarathonResults } from './OscarMarathonResults';
import {
  DISCLAIMER,
  createBlankInput,
  createDefaultInput,
  createEmptyInput,
  type OscarMarathonFieldErrors,
  type OscarMarathonInput,
  type OscarMarathonResult,
} from './types';
import { evaluateOscarMarathon } from './validation';

function inputsEqual(a: OscarMarathonInput, b: OscarMarathonInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function OscarMarathonCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateOscarMarathon(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<OscarMarathonFieldErrors>(
    () => initialEval.errors,
  );
  const [result, setResult] = React.useState<OscarMarathonResult | null>(
    () => initialEval.result,
  );

  const commit = (next: OscarMarathonInput) => {
    const evaluation = evaluateOscarMarathon(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setBaseline(fresh);
    commit(fresh);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setBaseline(blank);
    setInput(blank);
    setErrors({});
    setResult(null);
  };

  const dirty = !inputsEqual(input, baseline);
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
            Oscar Marathon Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Winners catalog · breaks · multi-day schedule
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <OscarMarathonForm
          input={input}
          errors={errors}
          onChange={commit}
        />
        <OscarMarathonResults result={result} />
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
          onClear={handleClear}
          clearDisabled={!dirty && result == null}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
