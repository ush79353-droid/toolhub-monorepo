'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { PhillipsCurveForm } from './PhillipsCurveForm';
import { PhillipsCurveResults } from './PhillipsCurveResults';
import {
  createDefaultInput,
  createEmptyInput,
  createExampleInput,
  type PhillipsCurveInput,
  type PhillipsCurveResult,
  type PhillipsFieldErrors,
} from './types';
import { validatePhillipsCurveInput } from './validation';

function inputsEqual(a: PhillipsCurveInput, b: PhillipsCurveInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function PhillipsCurveCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<PhillipsCurveInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<PhillipsCurveInput>(() => defaults);
  const [errors, setErrors] = React.useState<PhillipsFieldErrors>({});
  const [result, setResult] = React.useState<PhillipsCurveResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: PhillipsCurveInput) => {
    const validation = validatePhillipsCurveInput(next);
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
    setInput(createEmptyInput(input.version));
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary = result
    ? [
        'Phillips Curve Calculator | Omega Calculators',
        '',
        `Model: ${result.versionLabel}`,
        `Target: ${result.targetLabel}`,
        '',
        `${result.primaryLabel}: ${result.formattedPrimary}`,
        result.formattedUnemploymentGap !== '—'
          ? `Unemployment Gap: ${result.formattedUnemploymentGap}`
          : null,
        result.formattedInflationSurprise !== '—'
          ? `Inflation vs Expectations: ${result.formattedInflationSurprise}`
          : null,
        '',
        'Interpretation:',
        result.interpretation,
        '',
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug,
      ]
        .filter(Boolean)
        .join('\n')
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
            Inflation, wages, unemployment, and expectations.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <PhillipsCurveForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onLoadExample={() => apply(createExampleInput(input.version))}
        />
        <PhillipsCurveResults result={result} />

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
