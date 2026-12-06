'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { TinettiForm } from './TinettiForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type TinettiFieldErrors,
  type TinettiInput,
  type TinettiResult,
} from './types';
import { validateTinettiInput } from './validation';

export function TinettiCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState(() => defaults);
  const [input, setInput] = React.useState(() => defaults);
  const [errors, setErrors] = React.useState<TinettiFieldErrors>({});
  const [result, setResult] = React.useState<TinettiResult | null>(null);
  const [answeredCount, setAnsweredCount] = React.useState(0);

  const apply = (next: TinettiInput) => {
    const validation = validateTinettiInput(next);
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
      ? `POMA ${result.total}/28 — ${result.riskLabel}`
      : 'Educational Tinetti POMA mobility score (URL only; observations are not stored).',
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
          <h2 className="text-base font-semibold text-accent">{metadata.title}</h2>
          <p className="text-xs text-muted-foreground">
            Balance /16 + Gait /12 = /28
          </p>
        </div>
        {headerActions}
      </div>

      <div className="space-y-4 px-4 py-4 sm:px-5">
        <TinettiForm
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