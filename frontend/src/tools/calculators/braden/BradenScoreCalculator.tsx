'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { BradenScoreForm } from './BradenScoreForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type BradenFieldErrors,
  type BradenInput,
  type BradenResult,
} from './types';
import { validateBradenInput } from './validation';

export function BradenScoreCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState(() => defaults);
  const [input, setInput] = React.useState(() => defaults);
  const [errors, setErrors] = React.useState<BradenFieldErrors>({});
  const [result, setResult] = React.useState<BradenResult | null>(null);
  const [answeredCount, setAnsweredCount] = React.useState(0);

  const apply = (next: BradenInput) => {
    const validation = validateBradenInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
    setAnsweredCount(validation.answeredCount);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setBaseline(fresh);
    setInput(fresh);
    setErrors({});
    setResult(null);
    setAnsweredCount(0);
  };

  const handleClear = () => {
    const empty = createEmptyInput();
    setInput(empty);
    setErrors({});
    setResult(null);
    setAnsweredCount(0);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : `/tools/${metadata.slug}`;

  const summary = [
    `${metadata.title} | Omega Calculators`,
    result
      ? `Braden ${result.total}/23 — ${result.bandLabel} risk group`
      : 'Educational Braden pressure-injury risk screening (URL only; assessment choices are not stored).',
    pageUrl,
  ].join('\n');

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
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            Braden Scale for pressure-injury risk (6–23).
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BradenScoreForm
          input={input}
          errors={errors}
          result={result}
          answeredCount={answeredCount}
          onChange={apply}
        />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={metadata.title}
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