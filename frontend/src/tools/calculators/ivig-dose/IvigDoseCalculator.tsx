'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { IvigDoseForm } from './IvigDoseForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type IvigDoseFieldErrors,
  type IvigDoseInput,
  type IvigDoseResult,
} from './types';
import { validateIvigDoseInput } from './validation';

export function IvigDoseCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<IvigDoseFieldErrors>({});
  const [result, setResult] = React.useState<IvigDoseResult | null>(() =>
    validateIvigDoseInput(initial).result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: IvigDoseInput) => {
    const validation = validateIvigDoseInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(validateIvigDoseInput(fresh).result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setErrors({});
    setResult(validateIvigDoseInput(fresh).result);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  const summary = [
    'IVIG Dose Calculator',
    '',
    'Educational IVIG / RhIG worksheet — not a prescription.',
    '',
    pageUrl,
    '',
    'Omega Calculators',
  ].join('\n');

  const handleCopy = async () => {
    if (await copyTextToClipboard(summary)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {!isEmbed && headerActions ? (
        <div className="flex justify-end">{headerActions}</div>
      ) : null}

      <IvigDoseForm
        input={input}
        errors={errors}
        result={result}
        onChange={apply}
      />

            <CalculatorActionsBar
        toolSlug={metadata.slug}
        shareUrl={pageUrl}
        shareTitle={metadata.title}
        shareText="IVIG Dose Calculator"
        copyText={summary}
        onReload={handleReload}
        onClear={handleClear}
        clearDisabled={!dirty}
        feedbackStorageKey={`tool-feedback:${metadata.slug}`}
      />

      <p className="text-xs text-muted-foreground">
        Educational worksheet only — not a prescription, transfusion order, or
        medical advice. Confirm current product labeling and institutional
        protocol with a licensed clinician.
      </p>
    </div>
  );
}
