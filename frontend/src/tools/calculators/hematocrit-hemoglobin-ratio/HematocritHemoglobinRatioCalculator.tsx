'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { HematocritHemoglobinRatioForm } from './HematocritHemoglobinRatioForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type HematocritHemoglobinRatioFieldErrors,
  type HematocritHemoglobinRatioInput,
  type HematocritHemoglobinRatioResult,
} from './types';
import { validateHematocritHemoglobinRatioInput } from './validation';

export function HematocritHemoglobinRatioCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] =
    React.useState<HematocritHemoglobinRatioFieldErrors>({});
  const [result, setResult] =
    React.useState<HematocritHemoglobinRatioResult | null>(() =>
      validateHematocritHemoglobinRatioInput(initial).result,
    );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: HematocritHemoglobinRatioInput) => {
    const validation = validateHematocritHemoglobinRatioInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(validateHematocritHemoglobinRatioInput(fresh).result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setErrors({});
    setResult(validateHematocritHemoglobinRatioInput(fresh).result);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  const summary = [
    'Hematocrit to Hemoglobin Ratio Calculator',
    '',
    'Educational Hct/Hgb ratio (rule of three is approximate).',
    'Not a diagnosis or laboratory report.',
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
<HematocritHemoglobinRatioForm
        input={input}
        errors={errors}
        result={result}
        onChange={apply}
      />
        <CalculatorActionsBar
        toolSlug={metadata.slug}
        shareUrl={pageUrl}
        shareTitle={metadata.title}
        shareText="Hematocrit to Hemoglobin Ratio Calculator"
        copyText={summary}
        onReload={handleReload}
        onClear={handleClear}
        clearDisabled={!dirty}
        feedbackStorageKey={`tool-feedback:${metadata.slug}`}
      />

      {result ? (
        <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
      ) : null}
      </div>
    </section>
  );
}
