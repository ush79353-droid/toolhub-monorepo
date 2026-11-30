'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { ComparativeAdvantageForm } from './ComparativeAdvantageForm';
import { ComparativeAdvantageResults } from './ComparativeAdvantageResults';
import {
  createDefaultInput,
  createEmptyInput,
  createExampleInput,
  type ComparativeAdvantageFieldErrors,
  type ComparativeAdvantageInput,
  type ComparativeAdvantageResult,
} from './types';
import { validateComparativeAdvantageInput } from './validation';

function inputsEqual(
  a: ComparativeAdvantageInput,
  b: ComparativeAdvantageInput
): boolean {
  return (
    a.countryXGoodA === b.countryXGoodA &&
    a.countryXGoodB === b.countryXGoodB &&
    a.countryYGoodA === b.countryYGoodA &&
    a.countryYGoodB === b.countryYGoodB &&
    a.laborEndowment === b.laborEndowment
  );
}

export function ComparativeAdvantageCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<ComparativeAdvantageInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<ComparativeAdvantageInput>(
    () => defaults
  );
  const [errors, setErrors] = React.useState<ComparativeAdvantageFieldErrors>(
    {}
  );
  const [result, setResult] = React.useState<ComparativeAdvantageResult | null>(
    null
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: ComparativeAdvantageInput) => {
    const validation = validateComparativeAdvantageInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput();
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const handleLoadExample = () => {
    apply(createExampleInput());
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        '',
        `Summary: ${result!.summary}`,
        `OC X: A=${result!.formattedOcXA}, B=${result!.formattedOcXB}`,
        `OC Y: A=${result!.formattedOcYA}, B=${result!.formattedOcYB}`,
        `Absolute: ${result!.absoluteSummary}`,
        '',
        result!.formulaBreakdown,
        '',
        `Calculator: ${typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}`,
      ].join('\n')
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
            Opportunity costs and comparative advantage for two goods.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <ComparativeAdvantageForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onLoadExample={handleLoadExample}
        />
        <ComparativeAdvantageResults result={result} />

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
