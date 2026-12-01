'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { ParacetamolDosageForm } from './ParacetamolDosageForm';
import {
  createEmptyInput,
  createExampleInput,
  inputsEqual,
  type ParacetamolDosageFieldErrors,
  type ParacetamolDosageInput,
  type ParacetamolDosageResult,
} from './types';
import { validateParacetamolDosageInput } from './validation';

export function ParacetamolDosageCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const [baseline, setBaseline] = React.useState<ParacetamolDosageInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<ParacetamolDosageInput>(
    () => initial,
  );
  const [errors, setErrors] = React.useState<ParacetamolDosageFieldErrors>({});
  const [result, setResult] = React.useState<ParacetamolDosageResult>(() =>
    validateParacetamolDosageInput(initial).result,
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: ParacetamolDosageInput) => {
    const validation = validateParacetamolDosageInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(validateParacetamolDosageInput(fresh).result);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setErrors({});
    setResult(validateParacetamolDosageInput(fresh).result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  // Medical privacy: share/copy = public page URL only — never age/weight/dose.
  const summary = [
    metadata.title,
    '',
    'Educational pediatric paracetamol dose ceilings on Omega Calculators.',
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
            Educational pediatric paracetamol mg/kg ceilings from age and weight.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <ParacetamolDosageForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onLoadExample={() => apply(createExampleInput())}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText="Paracetamol Dosage Calculator | Omega Calculators"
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
