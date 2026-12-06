'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { HappinessForm } from './HappinessForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type ShsFieldErrors,
  type ShsInput,
  type ShsResult,
} from './types';
import { validateHappinessInput } from './validation';

export function HappinessCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState(() => defaults);
  const [input, setInput] = React.useState(() => defaults);
  const [errors, setErrors] = React.useState<ShsFieldErrors>({});
  const [result, setResult] = React.useState<ShsResult | null>(null);
  const [answeredCount, setAnsweredCount] = React.useState(0);

  const apply = (next: ShsInput) => {
    const validation = validateHappinessInput(next);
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
      ? `Subjective Happiness Scale mean ${result.formattedMean}/7.00 — ${result.interpretationSummary} (educational self-report; answers not included).`
      : 'Subjective Happiness Scale self-report (URL only; answers are not stored or shared).',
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
            Subjective Happiness Scale (SHS) mean score (1.0–7.0).
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <HappinessForm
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