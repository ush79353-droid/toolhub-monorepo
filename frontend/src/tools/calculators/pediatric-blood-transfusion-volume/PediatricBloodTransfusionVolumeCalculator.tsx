'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { PediatricBloodTransfusionVolumeForm } from './PediatricBloodTransfusionVolumeForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type PediatricBloodTransfusionVolumeFieldErrors,
  type PediatricBloodTransfusionVolumeInput,
  type PediatricBloodTransfusionVolumeResult,
} from './types';
import { validatePediatricBloodTransfusionVolumeInput } from './validation';

export function PediatricBloodTransfusionVolumeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const initialValidation = validatePediatricBloodTransfusionVolumeInput(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] =
    React.useState<PediatricBloodTransfusionVolumeFieldErrors>(
      () => initialValidation.errors,
    );
  const [result, setResult] =
    React.useState<PediatricBloodTransfusionVolumeResult | null>(
      () => initialValidation.result,
    );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: PediatricBloodTransfusionVolumeInput) => {
    const validation = validatePediatricBloodTransfusionVolumeInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validatePediatricBloodTransfusionVolumeInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    const validation = validatePediatricBloodTransfusionVolumeInput(fresh);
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
    'Pediatric Blood Transfusion Volume Calculator',
    '',
    result ? `Volume: ${result.volumeMl} mL` : '',
    pageUrl,
    '',
    'Omega Calculators',
  ].join('\n');

  return (
    <div className={className}>
      {!isEmbed && headerActions ? (
        <div className="mb-3 flex justify-end">{headerActions}</div>
      ) : null}

      <PediatricBloodTransfusionVolumeForm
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
