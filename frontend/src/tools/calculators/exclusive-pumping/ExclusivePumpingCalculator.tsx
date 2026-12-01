'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { ExclusivePumpingForm } from './ExclusivePumpingForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type ExclusivePumpingFieldErrors,
  type ExclusivePumpingInput,
  type ExclusivePumpingResult,
} from './types';
import { validateExclusivePumpingInput } from './validation';

export function ExclusivePumpingCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const initialValidation = validateExclusivePumpingInput(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<ExclusivePumpingFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<ExclusivePumpingResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: ExclusivePumpingInput) => {
    const validation = validateExclusivePumpingInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateExclusivePumpingInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    const validation = validateExclusivePumpingInput(fresh);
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

  const summaryLines = ['Exclusive Pumping Calculator', ''];
  if (result?.pumpingDays != null) {
    summaryLines.push(`Stop pumping in: ${result.pumpingDays} days`);
  }
  if (result?.volumeNeededFlOz != null) {
    summaryLines.push(`Volume needed: ${result.volumeNeededFlOz} US fl oz`);
  }
  summaryLines.push('', pageUrl, '', 'Omega Calculators');
  const summary = summaryLines.join('\n');

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed ? 'shadow-sm' : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
    <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
      <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
      {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
    </div>
      <div className="space-y-4 p-4 sm:p-5">
<ExclusivePumpingForm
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
    </section>
  );
}
