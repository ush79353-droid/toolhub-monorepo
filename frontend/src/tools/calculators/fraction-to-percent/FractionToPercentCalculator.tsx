'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  formatFractionSummary,
  formatPercentSummary,
} from './calculation';
import { FractionToPercentForm } from './FractionToPercentForm';
import {
  createBlankFractionInput,
  createBlankPercentInput,
  createDefaultFractionInput,
  createDefaultPercentInput,
  type FractionFieldErrors,
  type FractionToPercentInput,
  type FractionToPercentResult,
  type PercentFieldErrors,
  type PercentToFractionInput,
  type PercentToFractionResult,
} from './types';
import {
  evaluateFractionToPercent,
  evaluatePercentToFraction,
} from './validation';

export function FractionToPercentCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';

  const fracDefaults = createDefaultFractionInput();
  const pctDefaults = createDefaultPercentInput();
  const fracInitial = evaluateFractionToPercent(fracDefaults);
  const pctInitial = evaluatePercentToFraction(pctDefaults);

  const [fracBaseline, setFracBaseline] = React.useState(fracDefaults);
  const [pctBaseline, setPctBaseline] = React.useState(pctDefaults);

  const [fraction, setFraction] =
    React.useState<FractionToPercentInput>(fracDefaults);
  const [fracErrors, setFracErrors] = React.useState<FractionFieldErrors>(
    fracInitial.errors,
  );
  const [fracResult, setFracResult] =
    React.useState<FractionToPercentResult | null>(fracInitial.result);
  const [fracIncomplete, setFracIncomplete] = React.useState(
    fracInitial.incomplete,
  );

  const [percent, setPercent] =
    React.useState<PercentToFractionInput>(pctDefaults);
  const [pctErrors, setPctErrors] = React.useState<PercentFieldErrors>(
    pctInitial.errors,
  );
  const [pctResult, setPctResult] =
    React.useState<PercentToFractionResult | null>(pctInitial.result);
  const [pctIncomplete, setPctIncomplete] = React.useState(
    pctInitial.incomplete,
  );

  const applyFraction = (next: FractionToPercentInput) => {
    const e = evaluateFractionToPercent(next);
    setFraction(next);
    setFracErrors(e.errors);
    setFracResult(e.result);
    setFracIncomplete(e.incomplete);
  };

  const applyPercent = (next: PercentToFractionInput) => {
    const e = evaluatePercentToFraction(next);
    setPercent(next);
    setPctErrors(e.errors);
    setPctResult(e.result);
    setPctIncomplete(e.incomplete);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;

  const summaryParts = [
    fracResult ? formatFractionSummary(fracResult, '') : null,
    pctResult ? formatPercentSummary(pctResult, '') : null,
  ].filter(Boolean);
  const summary = summaryParts.length
    ? [...summaryParts, pageUrl].join('\n\n')
    : metadata.title;

  const dirty =
    fraction.numerator !== fracBaseline.numerator ||
    fraction.denominator !== fracBaseline.denominator ||
    fraction.precision !== fracBaseline.precision ||
    percent.percentage !== pctBaseline.percentage ||
    percent.precision !== pctBaseline.precision;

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
            Fraction to percent calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Convert fractions ↔ percentages with simplification
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <FractionToPercentForm
          fraction={fraction}
          fractionErrors={fracErrors}
          fractionResult={fracResult}
          fractionIncomplete={fracIncomplete}
          percent={percent}
          percentErrors={pctErrors}
          percentResult={pctResult}
          percentIncomplete={pctIncomplete}
          onFractionChange={applyFraction}
          onPercentChange={applyPercent}
        />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary}
          copyText={summary}
          onReload={() => {
            const f = createDefaultFractionInput();
            const p = createDefaultPercentInput();
            setFracBaseline(f);
            setPctBaseline(p);
            applyFraction(f);
            applyPercent(p);
          }}
          onClear={() => {
            const f = createBlankFractionInput(fraction.precision);
            const p = createBlankPercentInput(percent.precision);
            setFracBaseline(f);
            setPctBaseline(p);
            applyFraction(f);
            applyPercent(p);
          }}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
