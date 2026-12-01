'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { BmiWeightLossForm } from './BmiWeightLossForm';
import {
  createEmptyInput,
  createExampleInput,
  inputsEqual,
  type BmiWeightLossFieldErrors,
  type BmiWeightLossInput,
  type BmiWeightLossResult,
} from './types';
import { validateBmiWeightLossInput } from './validation';

export function BmiWeightLossCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const [baseline, setBaseline] = React.useState<BmiWeightLossInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<BmiWeightLossInput>(() => initial);
  const [errors, setErrors] = React.useState<BmiWeightLossFieldErrors>({});
  const [result, setResult] = React.useState<BmiWeightLossResult | null>(null);
  const [currentOpen, setCurrentOpen] = React.useState(true);
  const [percentileOpen, setPercentileOpen] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: BmiWeightLossInput) => {
    const validation = validateBmiWeightLossInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    setCurrentOpen(true);
    setPercentileOpen(false);
    setShared(false);
  };

  const handleClear = () => {
    setInput(createEmptyInput());
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  // Medical privacy: share/copy carry only the public page URL — never H/W/targets.
  const summary = [
    metadata.title,
    '',
    'Estimate target weight from BMI on Omega Calculators.',
    pageUrl,
  ].join('\n');

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            Current BMI, target BMI, and weight to lose or gain.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BmiWeightLossForm
          input={input}
          errors={errors}
          result={result}
          currentOpen={currentOpen}
          percentileOpen={percentileOpen}
          onToggleCurrent={() => setCurrentOpen((o) => !o)}
          onTogglePercentile={() => setPercentileOpen((o) => !o)}
          onChange={apply}
          onLoadExample={() => apply(createExampleInput())}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText="BMI Weight Loss Calculator | Omega Calculators"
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
