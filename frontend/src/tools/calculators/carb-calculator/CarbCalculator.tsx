'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { CarbCalculatorForm } from './CarbCalculatorForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type CarbCalculatorFieldErrors,
  type CarbCalculatorInput,
  type CarbCalculatorResult,
} from './types';
import { validateCarbCalculatorInput } from './validation';

export function CarbCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState(initial);
  const [input, setInput] = React.useState(initial);
  const [errors, setErrors] = React.useState<CarbCalculatorFieldErrors>({});
  const [result, setResult] = React.useState<CarbCalculatorResult | null>(() =>
    validateCarbCalculatorInput(initial).result,
  );

  const apply = (next: CarbCalculatorInput) => {
    const v = validateCarbCalculatorInput(next);
    setInput(next);
    setErrors(v.errors);
    setResult(v.result);
  };

  const reload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(validateCarbCalculatorInput(fresh).result);
  };

  const clear = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setErrors({});
    setResult(validateCarbCalculatorInput(fresh).result);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  return (
    <section
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed ? 'shadow-sm' : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex items-center justify-between border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
        {headerActions}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <CarbCalculatorForm input={input} errors={errors} result={result} onChange={apply} />
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => void copyTextToClipboard(pageUrl)}
            className="rounded-xl border px-4 py-2 text-xs font-semibold"
          >
            Share result
          </button>
          <button type="button" onClick={reload} className="rounded-xl border px-4 py-2 text-xs font-semibold">
            Reload calculator
          </button>
          <button
            type="button"
            disabled={!dirty}
            onClick={clear}
            className="rounded-xl border px-4 py-2 text-xs font-semibold disabled:opacity-40"
          >
            Clear all changes
          </button>
        </div>
            <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          onReload={reload}
          onClear={reload}
          clearDisabled={false}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
</div>
    </section>
  );
}