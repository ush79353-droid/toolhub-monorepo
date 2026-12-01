'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { TylenolDosageForm } from './TylenolDosageForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type TylenolDosageFieldErrors,
  type TylenolDosageInput,
  type TylenolDosageResult,
} from './types';
import { validateTylenolDosageInput } from './validation';

export function TylenolDosageCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState<TylenolDosageInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<TylenolDosageInput>(() => initial);
  const [errors, setErrors] = React.useState<TylenolDosageFieldErrors>({});
  const [result, setResult] = React.useState<TylenolDosageResult | null>(
    () => validateTylenolDosageInput(initial).result,
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: TylenolDosageInput) => {
    const validation = validateTylenolDosageInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateTylenolDosageInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput();
    const validation = validateTylenolDosageInput(empty);
    setInput(empty);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);

  // Medical privacy: share public page URL only.
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        'Educational TYLENOL Drug Facts lookup ready.',
        result.disclaimer,
        '',
        `Calculator: ${typeof window !== 'undefined' ? `${window.location.origin}/tools/${metadata.slug}` : '/tools/' + metadata.slug}`,
      ].join('\n')
    : '';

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
            TYLENOL® adult OTC label dose lookup (12+).
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <TylenolDosageForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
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
