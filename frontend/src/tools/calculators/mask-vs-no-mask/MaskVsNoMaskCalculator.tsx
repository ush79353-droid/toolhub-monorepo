'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { MaskVsNoMaskForm } from './MaskVsNoMaskForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type MaskVsNoMaskFieldErrors,
  type MaskVsNoMaskInput,
  type MaskVsNoMaskResult,
} from './types';
import { validateMaskVsNoMaskInput } from './validation';

export function MaskVsNoMaskCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const initialValidation = validateMaskVsNoMaskInput(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<MaskVsNoMaskFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<MaskVsNoMaskResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: MaskVsNoMaskInput) => {
    const validation = validateMaskVsNoMaskInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateMaskVsNoMaskInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    const validation = validateMaskVsNoMaskInput(fresh);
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
    'Mask vs. No Mask Calculator (historical educational model)',
    '',
    result
      ? [
          `Re: ${result.re.toFixed(2)}`,
          `People protected (14 d): ${Math.round(result.peopleProtected)}`,
          `Lives (educational CFR 5%): ${Math.round(result.livesSaved)}`,
        ].join('\n')
      : '',
    pageUrl,
    '',
    'Omega Calculators — modeled scenario, not observed outcomes',
  ].join('\n');

  return (
    <div className={className}>
      {!isEmbed && headerActions ? (
        <div className="mb-3 flex justify-end">{headerActions}</div>
      ) : null}

      <MaskVsNoMaskForm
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
