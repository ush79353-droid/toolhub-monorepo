'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { A1cHemoglobinForm } from './A1cHemoglobinForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type A1cHemoglobinFieldErrors,
  type A1cHemoglobinInput,
  type A1cHemoglobinResult,
} from './types';
import { validateA1cHemoglobinInput } from './validation';
import { displayToMgDl, mgDlToDisplay, roundGlucose } from './calculation';

export function A1cHemoglobinCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState(() => defaults);
  const [input, setInput] = React.useState(() => defaults);
  const [errors, setErrors] = React.useState<A1cHemoglobinFieldErrors>({});
  const [result, setResult] = React.useState<A1cHemoglobinResult | null>(null);

  const apply = (next: A1cHemoglobinInput) => {
    // Preserve physical eAG when only the glucose unit changes.
    let working = next;
    if (
      next.glucoseUnit !== input.glucoseUnit &&
      next.eagValue.trim() !== '' &&
      next.driver === input.driver
    ) {
      const n = Number(input.eagValue.replace(/,/g, ''));
      if (Number.isFinite(n)) {
        const mg = displayToMgDl(n, input.glucoseUnit);
        const display = mgDlToDisplay(mg, next.glucoseUnit);
        working = {
          ...next,
          eagValue:
            next.glucoseUnit === 'mmol/L'
              ? roundGlucose(display, next.glucoseUnit).toFixed(1)
              : String(roundGlucose(display, next.glucoseUnit)),
        };
      }
    }

    const validation = validateA1cHemoglobinInput(working);
    setInput({
      ...working,
      ...validation.synced,
    });
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setBaseline(fresh);
    setInput(fresh);
    setErrors({});
    setResult(null);
  };

  const handleClear = () => {
    const empty = createEmptyInput();
    setInput(empty);
    setErrors({});
    setResult(null);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : `/tools/${metadata.slug}`;

  const summary = [
    `${metadata.title} | Omega Calculators`,
    'Educational HbA1c ↔ eAG conversion (URL only).',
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
            Convert HbA1c (%) and estimated average glucose.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <A1cHemoglobinForm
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
          clearDisabled={!dirty && !result}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
