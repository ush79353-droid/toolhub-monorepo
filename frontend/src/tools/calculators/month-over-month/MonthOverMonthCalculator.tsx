'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { MonthOverMonthForm } from './MonthOverMonthForm';
import { MonthOverMonthResults } from './MonthOverMonthResults';
import {
  createDefaultInput,
  type MonthOverMonthFieldErrors,
  type MonthOverMonthInput,
  type MonthOverMonthResult,
} from './types';
import { validateMonthOverMonthInput } from './validation';

function inputsEqual(a: MonthOverMonthInput, b: MonthOverMonthInput): boolean {
  return (
    a.month1 === b.month1 &&
    a.month2 === b.month2 &&
    a.cmgrInitial === b.cmgrInitial &&
    a.cmgrFinal === b.cmgrFinal &&
    a.cmgrDuration === b.cmgrDuration &&
    a.cmgrDurationUnit === b.cmgrDurationUnit &&
    a.qoqPrevious === b.qoqPrevious &&
    a.qoqCurrent === b.qoqCurrent &&
    a.yoyPrevious === b.yoyPrevious &&
    a.yoyCurrent === b.yoyCurrent
  );
}

export function MonthOverMonthCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<MonthOverMonthInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<MonthOverMonthInput>(() => defaults);
  const [errors, setErrors] = React.useState<MonthOverMonthFieldErrors>({});
  const [result, setResult] = React.useState<MonthOverMonthResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: MonthOverMonthInput) => {
    const validation = validateMonthOverMonthInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateMonthOverMonthInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = Boolean(
    result?.mom?.formatted ||
      result?.cmgr ||
      result?.qoq?.formatted ||
      result?.yoy?.formatted
  );
  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        result?.mom?.formatted
          ? `MoM: ${result.mom.formatted}%`
          : result?.mom
            ? `MoM: ${result.mom.status}`
            : null,
        result?.cmgr ? `CMGR: ${result.cmgr.formatted}%` : null,
        result?.qoq?.formatted ? `QoQ: ${result.qoq.formatted}%` : null,
        result?.yoy?.formatted ? `YoY: ${result.yoy.formatted}%` : null,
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
 MoM, CMGR, QoQ, and YoY growth; independent sections.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <MonthOverMonthForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />

        <MonthOverMonthResults result={result} />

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
