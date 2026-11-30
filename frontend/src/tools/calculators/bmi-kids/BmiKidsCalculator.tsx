'use client';

import * as React from 'react';

import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { BmiKidsForm } from './BmiKidsForm';
import {
  createEmptyInput,
  inputsEqual,
  type BmiKidsFieldErrors,
  type BmiKidsInput,
  type BmiKidsResult,
} from './types';
import { validateBmiKidsInput } from './validation';

export function BmiKidsCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const [baseline, setBaseline] = React.useState<BmiKidsInput>(() => initial);
  const [input, setInput] = React.useState<BmiKidsInput>(() => initial);
  const [errors, setErrors] = React.useState<BmiKidsFieldErrors>({});
  const [result, setResult] = React.useState<BmiKidsResult | null>(null);

  const apply = (next: BmiKidsInput) => {
    const validation = validateBmiKidsInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
  };

  const handleClear = () => {
    setInput(createEmptyInput());
    setErrors({});
    setResult(null);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : '/tools/' + metadata.slug;

  // Medical privacy: share/copy carry only the public page URL — never H/W/age.
  const summary = [
    metadata.title,
    '',
    'Calculate child BMI and CDC BMI-for-age percentile on Omega Calculators.',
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
            Child BMI, BMI Prime, and optional CDC BMI-for-age percentile.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BmiKidsForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText="BMI Calculator for Kids | Omega Calculators"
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
