'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { CheckDigitForm } from './CheckDigitForm';
import { CheckDigitResults } from './CheckDigitResults';
import {
  createEmptyInput,
  createExampleInput,
  type CheckDigitFieldErrors,
  type CheckDigitInput,
  type CheckDigitResult,
} from './types';
import { validateCheckDigitInput } from './validation';

function inputsEqual(a: CheckDigitInput, b: CheckDigitInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function CheckDigitCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createExampleInput();
  const [baseline, setBaseline] = React.useState<CheckDigitInput>(() => initial);
  const [input, setInput] = React.useState<CheckDigitInput>(() => initial);
  const [errors, setErrors] = React.useState<CheckDigitFieldErrors>({});
  const [result, setResult] = React.useState<CheckDigitResult | null>(() =>
    validateCheckDigitInput(initial).result,
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: CheckDigitInput) => {
    const validation = validateCheckDigitInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createExampleInput();
    const validation = validateCheckDigitInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const handleClear = () => {
    setInput(createEmptyInput());
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;

  const summary = shareable
    ? [
        'Check Digit Calculator',
        '',
        `Mode: ${result!.mode}`,
        `Format: ${result!.formatLabel}`,
        `Padded payload: ${result!.paddedPayload}`,
        `Weighted sum: ${result!.weightedSum}`,
        `Remainder: ${result!.remainder}`,
        `Check digit: ${result!.checkDigit}`,
        `Complete GTIN: ${result!.completeGTIN}`,
        result!.mode === 'validate'
          ? `Validation: ${result!.isValid ? 'valid' : 'invalid'} (supplied ${result!.suppliedCheckDigit})`
          : '',
        '',
        result!.interpretation,
        '',
        'Omega Calculators',
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug,
      ]
        .filter(Boolean)
        .join('\n')
    : '';

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed ? 'shadow-sm' : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            GS1 Modulo 10 check digits for GTIN barcodes.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CheckDigitForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onLoadExample={() => apply(createExampleInput())}
        />
        <CheckDigitResults result={result} />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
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
