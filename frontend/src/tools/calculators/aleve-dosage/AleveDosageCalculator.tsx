'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { AleveDosageForm } from './AleveDosageForm';
import { AleveDosageResults } from './AleveDosageResults';
import {
  createDefaultInput,
  createEmptyInput,
  type AleveDosageFieldErrors,
  type AleveDosageInput,
  type AleveDosageResult,
} from './types';
import { validateAleveDosageInput } from './validation';

function inputsEqual(a: AleveDosageInput, b: AleveDosageInput): boolean {
  return a.indication === b.indication && a.drugType === b.drugType;
}

export function AleveDosageCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState<AleveDosageInput>(
    () => initial
  );
  const [input, setInput] = React.useState<AleveDosageInput>(() => initial);
  const [errors, setErrors] = React.useState<AleveDosageFieldErrors>({});
  const [result, setResult] = React.useState<AleveDosageResult | null>(() =>
    validateAleveDosageInput(initial).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: AleveDosageInput) => {
    const validation = validateAleveDosageInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateAleveDosageInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput();
    const validation = validateAleveDosageInput(empty);
    setInput(empty);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);

  // Medical privacy: share the public page URL only (no regimen payload).
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href.split('?')[0]
      : '/tools/' + metadata.slug;

  const summary = [
    `${metadata.title} | Omega Calculators`,
    'Educational naproxen / Aleve label lookup — not medical advice.',
    pageUrl,
  ].join('\n');

  return (
    <div className={`space-y-4 ${className}`}>
      {!isEmbed && headerActions ? (
        <div className="flex justify-end">{headerActions}</div>
      ) : null}

      <AleveDosageForm input={input} errors={errors} onChange={apply} />

      <AleveDosageResults result={result} />

            <CalculatorActionsBar
        toolSlug={metadata.slug}
        shareUrl={pageUrl}
        shareTitle={metadata.title}
        shareText={metadata.title}
        copyText={summary}
        onReload={handleReload}
        onClear={handleClear}
        clearDisabled={!dirty}
        feedbackStorageKey={`tool-feedback:${metadata.slug}`}
      />
    </div>
  );
}
