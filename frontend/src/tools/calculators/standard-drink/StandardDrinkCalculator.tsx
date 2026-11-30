'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { StandardDrinkForm } from './StandardDrinkForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type StandardDrinkFieldErrors,
  type StandardDrinkInput,
  type StandardDrinkResult,
} from './types';
import { validateStandardDrinkInput } from './validation';

export function StandardDrinkCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const initialValidation = validateStandardDrinkInput(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<StandardDrinkFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<StandardDrinkResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: StandardDrinkInput) => {
    const validation = validateStandardDrinkInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateStandardDrinkInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    const validation = validateStandardDrinkInput(fresh);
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
    'Standard Drink Calculator',
    '',
    result ? `Standard drinks: ${result.standardDrinks}` : '',
    result?.regionNote ?? '',
    pageUrl,
    '',
    'Omega Calculators',
  ].join('\n');

  return (
    <div className={className}>
      {!isEmbed && headerActions ? (
        <div className="mb-3 flex justify-end">{headerActions}</div>
      ) : null}

      <StandardDrinkForm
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
