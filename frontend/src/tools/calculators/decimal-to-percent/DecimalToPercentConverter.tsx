'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  formatDecimalSummary,
  formatPercentSummary,
} from './calculation';
import { DecimalToPercentForm } from './DecimalToPercentForm';
import {
  createBlankDecimalInput,
  createBlankPercentInput,
  createDefaultDecimalInput,
  createDefaultPercentInput,
  type DecimalFieldErrors,
  type DecimalToPercentInput,
  type DecimalToPercentResult,
  type PercentFieldErrors,
  type PercentToDecimalInput,
  type PercentToDecimalResult,
} from './types';
import {
  evaluateDecimalToPercent,
  evaluatePercentToDecimal,
} from './validation';

export function DecimalToPercentConverter({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';

  const decDefaults = createDefaultDecimalInput();
  const pctDefaults = createDefaultPercentInput();
  const decInitial = evaluateDecimalToPercent(decDefaults);
  const pctInitial = evaluatePercentToDecimal(pctDefaults);

  const [decBaseline, setDecBaseline] = React.useState(decDefaults);
  const [pctBaseline, setPctBaseline] = React.useState(pctDefaults);

  const [decimalInput, setDecimalInput] =
    React.useState<DecimalToPercentInput>(decDefaults);
  const [decimalErrors, setDecimalErrors] = React.useState<DecimalFieldErrors>(
    decInitial.errors,
  );
  const [decimalResult, setDecimalResult] =
    React.useState<DecimalToPercentResult | null>(decInitial.result);
  const [decimalIncomplete, setDecimalIncomplete] = React.useState(
    decInitial.incomplete,
  );

  const [percentInput, setPercentInput] =
    React.useState<PercentToDecimalInput>(pctDefaults);
  const [percentErrors, setPercentErrors] = React.useState<PercentFieldErrors>(
    pctInitial.errors,
  );
  const [percentResult, setPercentResult] =
    React.useState<PercentToDecimalResult | null>(pctInitial.result);
  const [percentIncomplete, setPercentIncomplete] = React.useState(
    pctInitial.incomplete,
  );

  const applyDecimal = (next: DecimalToPercentInput) => {
    const e = evaluateDecimalToPercent(next);
    setDecimalInput(next);
    setDecimalErrors(e.errors);
    setDecimalResult(e.result);
    setDecimalIncomplete(e.incomplete);
  };

  const applyPercent = (next: PercentToDecimalInput) => {
    const e = evaluatePercentToDecimal(next);
    setPercentInput(next);
    setPercentErrors(e.errors);
    setPercentResult(e.result);
    setPercentIncomplete(e.incomplete);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;

  const summaryParts = [
    decimalResult ? formatDecimalSummary(decimalResult, '') : null,
    percentResult ? formatPercentSummary(percentResult, '') : null,
  ].filter(Boolean);
  const summary = summaryParts.length
    ? [...summaryParts, pageUrl].join('\n\n')
    : metadata.title;

  const dirty =
    decimalInput.decimal !== decBaseline.decimal ||
    decimalInput.precision !== decBaseline.precision ||
    percentInput.percentage !== pctBaseline.percentage ||
    percentInput.precision !== pctBaseline.precision;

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
          <h2 className="text-[15px] font-semibold text-accent">
            Decimal to percent converter
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Multiply by 100 — optional reverse divide by 100
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <DecimalToPercentForm
          decimalInput={decimalInput}
          decimalErrors={decimalErrors}
          decimalResult={decimalResult}
          decimalIncomplete={decimalIncomplete}
          percentInput={percentInput}
          percentErrors={percentErrors}
          percentResult={percentResult}
          percentIncomplete={percentIncomplete}
          onDecimalChange={applyDecimal}
          onPercentChange={applyPercent}
        />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary}
          copyText={summary}
          onReload={() => {
            const d = createDefaultDecimalInput();
            const p = createDefaultPercentInput();
            setDecBaseline(d);
            setPctBaseline(p);
            applyDecimal(d);
            applyPercent(p);
          }}
          onClear={() => {
            const d = createBlankDecimalInput(decimalInput.precision);
            const p = createBlankPercentInput(percentInput.precision);
            setDecBaseline(d);
            setPctBaseline(p);
            applyDecimal(d);
            applyPercent(p);
          }}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
