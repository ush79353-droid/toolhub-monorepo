'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { EasiForm } from './EasiForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type EasiFieldErrors,
  type EasiInput,
  type EasiResult,
} from './types';
import { validateEasiInput } from './validation';

export function EasiScoreCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState(() => defaults);
  const [input, setInput] = React.useState(() => defaults);
  const [errors, setErrors] = React.useState<EasiFieldErrors>({});
  const [result, setResult] = React.useState<EasiResult | null>(null);
  const [answeredRegions, setAnsweredRegions] = React.useState(0);

  const apply = (next: EasiInput) => {
    const validation = validateEasiInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
    setAnsweredRegions(validation.answeredRegions);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setBaseline(fresh);
    setInput(fresh);
    setErrors({});
    setResult(null);
    setAnsweredRegions(0);
  };

  const handleClear = () => {
    const empty = createEmptyInput();
    setInput(empty);
    setErrors({});
    setResult(null);
    setAnsweredRegions(0);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : `/tools/${metadata.slug}`;

  const summary = [
    `${metadata.title} | Omega Calculators`,
    result ? `EASI ${result.formattedTotal}/72` : 'Educational EASI (URL only).',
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
            Eczema Area and Severity Index (0–72).
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <EasiForm
          input={input}
          errors={errors}
          result={result}
          answeredRegions={answeredRegions}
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
