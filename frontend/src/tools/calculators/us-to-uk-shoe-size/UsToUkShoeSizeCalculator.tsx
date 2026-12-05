'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { UsToUkShoeForm } from './UsToUkShoeForm';
import {
  createBlankInput,
  createEmptyInput,
  type ShoeSizeFieldErrors,
  type ShoeSizeInput,
  type ShoeSizeResult,
} from './types';
import { evaluateUsToUk } from './validation';

function inputsEqual(a: ShoeSizeInput, b: ShoeSizeInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function UsToUkShoeSizeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateUsToUk(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<ShoeSizeFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<ShoeSizeResult | null>(
    () => initialEval.result
  );
  const [sectionOpen, setSectionOpen] = React.useState({
    age: true,
    sizes: true,
    foot: true,
    other: true,
  });

  const commit = (next: ShoeSizeInput) => {
    const evaluation = evaluateUsToUk(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    setSectionOpen({ age: true, sizes: true, foot: true, other: true });
    const evaluation = evaluateUsToUk(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setBaseline(blank);
    const evaluation = evaluateUsToUk(blank);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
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
            US to UK Shoe Size Converter
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Adult &amp; kids · US men/women ↔ AU men / UK · foot length
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <UsToUkShoeForm
          input={input}
          errors={errors}
          result={result}
          sectionOpen={sectionOpen}
          onChange={commit}
          onSectionToggle={(key) =>
            setSectionOpen((s) => ({ ...s, [key]: !s[key] }))
          }
        />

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
