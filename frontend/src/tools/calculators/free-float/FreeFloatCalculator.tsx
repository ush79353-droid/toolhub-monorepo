'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatShareCount } from './calculation';
import { FreeFloatForm } from './FreeFloatForm';
import { FreeFloatResults } from './FreeFloatResults';
import {
  createDefaultInput,
  createEmptyInput,
  type FreeFloatFieldErrors,
  type FreeFloatInput,
  type FreeFloatResult,
} from './types';
import { validateFreeFloatInput } from './validation';

function inputsEqual(a: FreeFloatInput, b: FreeFloatInput): boolean {
  return (
    a.outstandingShares === b.outstandingShares &&
    a.restrictedShares === b.restrictedShares &&
    a.closelyHeldShares === b.closelyHeldShares
  );
}

function displayShares(raw: string): string {
  const n = Number(raw.trim().replace(/,/g, ''));
  return Number.isSafeInteger(n) ? formatShareCount(n) : raw;
}

export function FreeFloatCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<FreeFloatInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<FreeFloatInput>(() => defaults);
  const [errors, setErrors] = React.useState<FreeFloatFieldErrors>({});
  const [result, setResult] = React.useState<FreeFloatResult | null>(() =>
    validateFreeFloatInput(defaults).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: FreeFloatInput) => {
    const validation = validateFreeFloatInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateFreeFloatInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput();
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Outstanding Shares: ${displayShares(input.outstandingShares)}`,
        `Restricted Shares: ${displayShares(input.restrictedShares)}`,
        `Closely Held Shares: ${displayShares(input.closelyHeldShares)}`,
        `Free Float: ${result!.formattedFreeFloat} shares`,
        `Free Float Percentage: ${result!.formattedPercentage}`,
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
            Free float shares and free float percentage.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <FreeFloatForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />

        <FreeFloatResults result={result} />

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
