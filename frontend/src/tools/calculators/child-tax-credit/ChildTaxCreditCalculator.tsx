'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { ChildTaxCreditForm } from './ChildTaxCreditForm';
import {
  createDefaultInput,
  type ChildTaxCreditFieldErrors,
  type ChildTaxCreditInput,
  type ChildTaxCreditResult,
} from './types';
import { validateChildTaxCreditInput } from './validation';

function inputsEqual(a: ChildTaxCreditInput, b: ChildTaxCreditInput): boolean {
  return (
    a.filingStatus === b.filingStatus &&
    a.agi === b.agi &&
    a.child1Age === b.child1Age &&
    a.child2Age === b.child2Age &&
    a.childrenOpen === b.childrenOpen
  );
}

export function ChildTaxCreditCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<ChildTaxCreditInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<ChildTaxCreditInput>(() => defaults);
  const [errors, setErrors] = React.useState<ChildTaxCreditFieldErrors>({});
  const [result, setResult] = React.useState<ChildTaxCreditResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: ChildTaxCreditInput) => {
    const validation = validateChildTaxCreditInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateChildTaxCreditInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const statusLabel =
    input.filingStatus === 'joint'
      ? 'Joint'
      : input.filingStatus === 'head_of_household'
        ? 'Head of household'
        : 'Single';
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Tax year: ${result.taxYear}`,
        `Filing status: ${statusLabel}`,
        `AGI: $${input.agi}`,
        `Child ages: ${input.child1Age || '; '} / ${input.child2Age || '; '}`,
        `Eligible children: ${result.eligibleChildren}`,
        `Estimated CTC: $${result.formattedEstimatedCredit}`,
        `Income-related reduction: $${result.formattedPhaseoutReduction}`,
        `Refundable ACTC: ${result.refundableNote}`,
        result.assumptionsNote,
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
            Fixed USD · tax year 2025 Child Tax Credit estimate
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <ChildTaxCreditForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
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
