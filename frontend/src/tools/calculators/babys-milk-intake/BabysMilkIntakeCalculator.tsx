'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { BabysMilkIntakeForm } from './BabysMilkIntakeForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type BabysMilkIntakeFieldErrors,
  type BabysMilkIntakeInput,
  type BabysMilkIntakeResult,
} from './types';
import { validateBabysMilkIntakeInput } from './validation';

export function BabysMilkIntakeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const initialValidation = validateBabysMilkIntakeInput(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<BabysMilkIntakeFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<BabysMilkIntakeResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: BabysMilkIntakeInput) => {
    const validation = validateBabysMilkIntakeInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateBabysMilkIntakeInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    const validation = validateBabysMilkIntakeInput(fresh);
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

  const summaryLines = [
    "Baby's Milk Intake Calculator",
    '',
    'Educational guide — not a prescription.',
  ];
  if (result) {
    summaryLines.push('', `Daily: ${result.dailyMl} mL`);
    if (result.perFeedMl != null) {
      summaryLines.push(`Per feed: ${result.perFeedMl} mL`);
    }
  }
  summaryLines.push('', pageUrl, '', 'Omega Calculators');
  const summary = summaryLines.join('\n');

  return (
    <div className={className}>
      {!isEmbed && headerActions ? (
        <div className="mb-3 flex justify-end">{headerActions}</div>
      ) : null}

      <BabysMilkIntakeForm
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
