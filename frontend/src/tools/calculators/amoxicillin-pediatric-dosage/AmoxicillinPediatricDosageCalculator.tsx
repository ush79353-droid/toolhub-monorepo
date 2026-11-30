'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { AmoxicillinPediatricDosageForm } from './AmoxicillinPediatricDosageForm';
import { AmoxicillinPediatricDosageResults } from './AmoxicillinPediatricDosageResults';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type AmoxicillinPediatricDosageFieldErrors,
  type AmoxicillinPediatricDosageInput,
  type AmoxicillinPediatricDosageResult,
} from './types';
import { validateAmoxicillinPediatricDosageInput } from './validation';

export function AmoxicillinPediatricDosageCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState(initial);
  const [input, setInput] =
    React.useState<AmoxicillinPediatricDosageInput>(initial);
  const [errors, setErrors] =
    React.useState<AmoxicillinPediatricDosageFieldErrors>({});
  const [result, setResult] =
    React.useState<AmoxicillinPediatricDosageResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: AmoxicillinPediatricDosageInput) => {
    const validation = validateAmoxicillinPediatricDosageInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setBaseline(fresh);
    setInput(fresh);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput();
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);

  // Medical privacy: share only the public page URL — never age/weight/dose.
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;
  const summary = [
    metadata.title,
    '',
    'Educational pediatric amoxicillin dosage helper on Omega Calculators.',
    'Clinical inputs are not included in this share for privacy.',
    '',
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
            Pediatric amoxicillin dose check (informational).
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <AmoxicillinPediatricDosageForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />

        <AmoxicillinPediatricDosageResults result={result} />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText="Educational amoxicillin pediatric dosage helper"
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
