'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { StateTaxForm } from './StateTaxForm';
import { createDefaultInput, type StateTaxInput } from './types';
import { validateStateTaxInput } from './validation';

function inputsEqual(a: StateTaxInput, b: StateTaxInput): boolean {
  return a.stateCode === b.stateCode;
}

export function StateTaxCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState(defaults);
  const [input, setInput] = React.useState(defaults);
  const [shared, setShared] = React.useState(false);

  const validation = validateStateTaxInput(input);
  const dirty = !inputsEqual(input, baseline);

  const summary = [
    `${metadata.title} | Omega Calculators`,
    `Selected state: ${validation.destination?.state?.name ?? input.stateCode}`,
    validation.destination?.available && validation.destination.href
      ? `Destination: ${validation.destination.href}`
      : 'No dedicated state tax calculator available yet.',
  ].join('\n');

  const handleReset = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setShared(false);
  };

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
 State tax navigator; links only to verified live state calculators.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <StateTaxForm
          input={input}
          validation={validation}
          onChange={setInput}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReset}
          onClear={handleReset}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
