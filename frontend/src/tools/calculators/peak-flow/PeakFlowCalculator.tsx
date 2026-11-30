'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { PeakFlowForm } from './PeakFlowForm';
import {
  createEmptyInput,
  createExampleInput,
  inputsEqual,
  type PeakFlowFieldErrors,
  type PeakFlowInput,
  type PeakFlowResult,
} from './types';
import { validatePeakFlowInput } from './validation';

export function PeakFlowCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validatePeakFlowInput(initial);
  const [baseline, setBaseline] = React.useState<PeakFlowInput>(() => initial);
  const [input, setInput] = React.useState<PeakFlowInput>(() => initial);
  const [errors, setErrors] = React.useState<PeakFlowFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<PeakFlowResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: PeakFlowInput) => {
    const validation = validatePeakFlowInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    const validation = validatePeakFlowInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    const validation = validatePeakFlowInput(fresh);
    setInput(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  const summary = [
    'Peak Flow Calculator — Estimated Peak Expiratory Flow',
    '',
    'Educational PEF worksheet (Hankinson / Nunn & Gregg).',
    'Not medical advice.',
    '',
    pageUrl,
    '',
    'Omega Calculators',
  ].join('\n');

  const handleCopy = async () => {
    if (await copyTextToClipboard(summary)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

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
            Estimated peak expiratory flow (educational).
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <PeakFlowForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onLoadExample={() => {
            const ex = createExampleInput();
            const pred = validatePeakFlowInput(ex).result;
            apply({
              ...ex,
              measuredPef: pred ? Math.round(pred.estimatedPefLs * 100) / 100 : null,
              measuredUnit: 'L/s',
              personalBest: pred
                ? Math.round(pred.estimatedPefLs * 100) / 100
                : null,
              personalBestUnit: 'L/s',
              pefMax: 8,
              pefMin: 8,
            });
          }}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText="Peak Flow Calculator on Omega Calculators"
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
