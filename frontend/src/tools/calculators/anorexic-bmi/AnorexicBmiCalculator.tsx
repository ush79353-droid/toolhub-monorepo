'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { AnorexicBmiForm } from './AnorexicBmiForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type AnorexicBmiFieldErrors,
  type AnorexicBmiInput,
  type AnorexicBmiResult,
} from './types';
import { validateAnorexicBmiInput } from './validation';

export function AnorexicBmiCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<AnorexicBmiInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<AnorexicBmiInput>(() => defaults);
  const [errors, setErrors] = React.useState<AnorexicBmiFieldErrors>({});
  const [result, setResult] = React.useState<AnorexicBmiResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const handleChange = (next: AnorexicBmiInput) => {
    setInput(next);
    setErrors({});
    setResult(null);
  };

  const handleCalculate = () => {
    const validation = validateAnorexicBmiInput(input);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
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
    setInput(createEmptyInput());
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);

  // Privacy: share only public URL + BMI figure — never height/weight/age/sex.
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `BMI: ${result.formattedBmi} kg/m²`,
        result.healthyRangeLabel
          ? `WHO adult healthy range: ${result.healthyRangeLabel}`
          : null,
        result.disclaimer,
        '',
        `Calculator: ${pageUrl}`,
      ]
        .filter(Boolean)
        .join('\n')
    : '';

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
            Compute BMI from height and weight (screening only).
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <AnorexicBmiForm
          input={input}
          errors={errors}
          result={result}
          onChange={handleChange}
          onCalculate={handleCalculate}
          onClear={handleClear}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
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
