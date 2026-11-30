'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { NsfrForm } from './NsfrForm';
import { NsfrResults } from './NsfrResults';
import {
  createAsfHelperExampleInput,
  createDefaultInput,
  createEmptyInput,
  createExampleInput,
  type NsfrFieldErrors,
  type NsfrInput,
  type NsfrResult,
} from './types';
import { validateNsfrInput } from './validation';

function inputsEqual(a: NsfrInput, b: NsfrInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function NsfrCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<NsfrInput>(() => defaults);
  const [input, setInput] = React.useState<NsfrInput>(() => defaults);
  const [errors, setErrors] = React.useState<NsfrFieldErrors>({});
  const [result, setResult] = React.useState<NsfrResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: NsfrInput) => {
    const validation = validateNsfrInput(next);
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
    setInput(createEmptyInput());
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary = result
    ? [
        'NSFR Calculator | Omega Calculators',
        '',
        `Available Stable Funding: ${result.formattedAsf}`,
        `Required Stable Funding: ${result.formattedRsf}`,
        '',
        `Net Stable Funding Ratio: ${result.formattedNsfr}`,
        '',
        `Funding Surplus / Gap: ${result.formattedGap}`,
        `Coverage Multiple: ${result.formattedMultiple}`,
        '',
        'Interpretation:',
        result.interpretation,
        '',
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug,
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
            Net Stable Funding Ratio (ASF / RSF).
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <NsfrForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onLoadExample={() => apply(createExampleInput())}
          onLoadAsfExample={() => apply(createAsfHelperExampleInput())}
        />
        <NsfrResults result={result} />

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
