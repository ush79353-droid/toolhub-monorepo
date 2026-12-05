'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { AzimuthForm } from './AzimuthForm';
import {
  DISCLAIMER,
  MODEL_NOTE,
  createBlankInput,
  createEmptyInput,
  type AzimuthFieldErrors,
  type AzimuthInput,
  type AzimuthResult,
} from './types';
import { evaluateAzimuth } from './validation';

function inputsEqual(a: AzimuthInput, b: AzimuthInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function AzimuthCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateAzimuth(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<AzimuthFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<AzimuthResult | null>(
    () => initialEval.result
  );
  const [sectionOpen, setSectionOpen] = React.useState({
    start: true,
    end: true,
    azimuth: true,
  });

  const commit = (next: AzimuthInput) => {
    const evaluation = evaluateAzimuth(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setBaseline(fresh);
    setSectionOpen({ start: true, end: true, azimuth: true });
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
            Azimuth Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Start · end · distance · initial bearing
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <AzimuthForm
          input={input}
          errors={errors}
          result={result}
          sectionOpen={sectionOpen}
          onChange={commit}
          onSectionToggle={(key) =>
            setSectionOpen((s) => ({ ...s, [key]: !s[key] }))
          }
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
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
