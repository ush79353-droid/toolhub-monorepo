'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatEtSummary, formatTrapSummary } from './calculation';
import { EngineHorsepowerForm } from './EngineHorsepowerForm';
import {
  DISCLAIMER,
  GUIDANCE_NOTE,
  MODEL_NOTE,
  createDefaultEtInput,
  createDefaultTrapInput,
  type EtFieldErrors,
  type EtInput,
  type EtResult,
  type TrapFieldErrors,
  type TrapInput,
  type TrapResult,
} from './types';
import {
  clearEtCalculator,
  clearTrapCalculator,
  evaluateEt,
  evaluateTrap,
  resetEtCalculator,
  resetTrapCalculator,
} from './validation';

function eq<T>(a: T, b: T): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function EngineHorsepowerCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';

  const etInitial = createDefaultEtInput();
  const trapInitial = createDefaultTrapInput();
  const etEval0 = evaluateEt(etInitial);
  const trapEval0 = evaluateTrap(trapInitial);

  const [etBaseline, setEtBaseline] = React.useState(() => etInitial);
  const [trapBaseline, setTrapBaseline] = React.useState(() => trapInitial);
  const [etInput, setEtInput] = React.useState(() => etInitial);
  const [trapInput, setTrapInput] = React.useState(() => trapInitial);
  const [etErrors, setEtErrors] = React.useState<EtFieldErrors>(
    () => etEval0.errors,
  );
  const [trapErrors, setTrapErrors] = React.useState<TrapFieldErrors>(
    () => trapEval0.errors,
  );
  const [etResult, setEtResult] = React.useState<EtResult | null>(
    () => etEval0.result,
  );
  const [trapResult, setTrapResult] = React.useState<TrapResult | null>(
    () => trapEval0.result,
  );

  const commitEt = (next: EtInput) => {
    const evaluation = evaluateEt(next);
    setEtInput(next);
    setEtErrors(evaluation.errors);
    setEtResult(evaluation.result);
  };

  const commitTrap = (next: TrapInput) => {
    const evaluation = evaluateTrap(next);
    setTrapInput(next);
    setTrapErrors(evaluation.errors);
    setTrapResult(evaluation.result);
  };

  const handleReload = () => {
    const etFresh = resetEtCalculator();
    const trapFresh = resetTrapCalculator();
    setEtBaseline(etFresh);
    setTrapBaseline(trapFresh);
    commitEt(etFresh);
    commitTrap(trapFresh);
  };

  const handleClear = () => {
    const etBlank = clearEtCalculator();
    const trapBlank = clearTrapCalculator();
    setEtBaseline(etBlank);
    setTrapBaseline(trapBlank);
    commitEt(etBlank);
    commitTrap(trapBlank);
  };

  const dirty =
    !eq(etInput, etBaseline) || !eq(trapInput, trapBaseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;

  const summaryParts: string[] = [];
  if (etResult) summaryParts.push(formatEtSummary(etResult, pageUrl));
  if (trapResult) summaryParts.push(formatTrapSummary(trapResult, pageUrl));
  const summary = summaryParts.join('\n\n') || metadata.title;
  const copyText = [
    etResult?.summaryText,
    trapResult?.summaryText,
  ]
    .filter(Boolean)
    .join(' · ');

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
            Engine Horsepower Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            ET · Trap speed — quarter-mile estimates
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>
        <EngineHorsepowerForm
          etInput={etInput}
          etErrors={etErrors}
          etResult={etResult}
          trapInput={trapInput}
          trapErrors={trapErrors}
          trapResult={trapResult}
          onEtChange={commitEt}
          onTrapChange={commitTrap}
          onEtCalculate={() => commitEt(etInput)}
          onTrapCalculate={() => commitTrap(trapInput)}
          onEtClear={() => {
            const blank = clearEtCalculator();
            setEtBaseline(blank);
            commitEt(blank);
          }}
          onTrapClear={() => {
            const blank = clearTrapCalculator();
            setTrapBaseline(blank);
            commitTrap(blank);
          }}
        />
        {etResult || trapResult ? (
          <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
        ) : null}
        <p className="text-xs leading-relaxed text-muted-foreground">
          {DISCLAIMER}
        </p>
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary}
          copyText={copyText || summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
