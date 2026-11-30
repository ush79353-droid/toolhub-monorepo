'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { MaxVaccineImmunityForm } from './MaxVaccineImmunityForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type MaxVaccineImmunityFieldErrors,
  type MaxVaccineImmunityInput,
  type MaxVaccineImmunityResult,
} from './types';
import { validateMaxVaccineImmunityInput } from './validation';

export function MaxVaccineImmunityCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const initialValidation = validateMaxVaccineImmunityInput(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<MaxVaccineImmunityFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<MaxVaccineImmunityResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: MaxVaccineImmunityInput) => {
    const validation = validateMaxVaccineImmunityInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateMaxVaccineImmunityInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    const validation = validateMaxVaccineImmunityInput(fresh);
    setInput(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  const summary = [
    'Max Vaccine Immunity Calculator (historical primary series)',
    '',
    result
      ? [
          `Vaccine: ${result.brandLabel}`,
          `Estimated max immunity date: ${result.maxImmunityIso}`,
          result.assumptionNote,
        ].join('\n')
      : '',
    pageUrl,
    '',
    'Omega Calculators — estimated date, not a guarantee',
  ].join('\n');

  return (
    <div className={className}>
      {!isEmbed && headerActions ? (
        <div className="mb-3 flex justify-end">{headerActions}</div>
      ) : null}

      <MaxVaccineImmunityForm
        input={input}
        errors={errors}
        result={result}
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
        clearDisabled={!dirty && !copied}
        feedbackStorageKey={`tool-feedback:${metadata.slug}`}
      />
    </div>
  );
}
