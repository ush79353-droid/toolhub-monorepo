'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { TylenolOverdoseForm } from './TylenolOverdoseForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type TylenolOverdoseFieldErrors,
  type TylenolOverdoseInput,
  type TylenolOverdoseResult,
} from './types';
import { validateTylenolOverdoseInput } from './validation';

export function TylenolOverdoseCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<TylenolOverdoseFieldErrors>({});
  const [result, setResult] = React.useState<TylenolOverdoseResult | null>(() =>
    validateTylenolOverdoseInput(initial).result,
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: TylenolOverdoseInput) => {
    const validation = validateTylenolOverdoseInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(validateTylenolOverdoseInput(fresh).result);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setErrors({});
    setResult(validateTylenolOverdoseInput(fresh).result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  // Medical privacy: share public page URL only — never serialize clinical inputs.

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
            Educational Rumack–Matthew acetaminophen timing worksheet — not a
            treatment order.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <TylenolOverdoseForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText="Tylenol Overdose Calculator on Omega Calculators (educational)"
          copyText={pageUrl}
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
