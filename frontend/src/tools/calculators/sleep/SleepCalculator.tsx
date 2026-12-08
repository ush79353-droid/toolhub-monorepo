'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { SleepForm } from './SleepForm';
import {
  DISCLAIMER,
  GUIDANCE_NOTE,
  MODEL_NOTE,
  createDefaultCycleInput,
  createDefaultLengthInput,
  createDefaultSettings,
  type CycleFieldErrors,
  type CycleInput,
  type CycleResult,
  type CycleSettings,
  type LengthFieldErrors,
  type LengthInput,
  type LengthResult,
} from './types';
import {
  clearCycleCalculator,
  clearLengthCalculator,
  evaluateCycle,
  evaluateLength,
  resetCycleCalculator,
  resetLengthCalculator,
  resetSettings,
} from './validation';

function eq<T>(a: T, b: T): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function SleepCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';

  const cycle0 = createDefaultCycleInput();
  const length0 = createDefaultLengthInput();
  const settings0 = createDefaultSettings();
  const cycleEval0 = evaluateCycle(cycle0, settings0);
  const lengthEval0 = evaluateLength(length0);

  const [cycleBaseline, setCycleBaseline] = React.useState(() => cycle0);
  const [lengthBaseline, setLengthBaseline] = React.useState(() => length0);
  const [settings, setSettings] = React.useState(() => settings0);
  const [cycleDraft, setCycleDraft] = React.useState(() => cycle0);
  const [lengthDraft, setLengthDraft] = React.useState(() => length0);
  const [cycleErrors, setCycleErrors] = React.useState<CycleFieldErrors>(
    () => cycleEval0.errors,
  );
  const [lengthErrors, setLengthErrors] = React.useState<LengthFieldErrors>(
    () => lengthEval0.errors,
  );
  const [cycleResult, setCycleResult] = React.useState<CycleResult | null>(
    () => cycleEval0.result,
  );
  const [lengthResult, setLengthResult] = React.useState<LengthResult | null>(
    () => lengthEval0.result,
  );

  const runCycle = (next: CycleInput, nextSettings: CycleSettings = settings) => {
    const evaluation = evaluateCycle(next, nextSettings);
    setCycleDraft(next);
    setCycleErrors(evaluation.errors);
    setCycleResult(evaluation.result);
  };

  const runLength = (next: LengthInput) => {
    const evaluation = evaluateLength(next);
    setLengthDraft(next);
    setLengthErrors(evaluation.errors);
    setLengthResult(evaluation.result);
  };

  const handleSettingsSave = (next: CycleSettings) => {
    setSettings(next);
    // Re-run cycle with new settings if we already have a result or valid draft
    runCycle(cycleDraft, next);
  };

  const handleReload = () => {
    const c = resetCycleCalculator();
    const l = resetLengthCalculator();
    const s = resetSettings();
    setCycleBaseline(c);
    setLengthBaseline(l);
    setSettings(s);
    runCycle(c, s);
    runLength(l);
  };

  const handleClearBoth = () => {
    const c = clearCycleCalculator();
    const l = clearLengthCalculator();
    setCycleBaseline(c);
    setLengthBaseline(l);
    setCycleDraft(c);
    setLengthDraft(l);
    setCycleErrors({});
    setLengthErrors({});
    setCycleResult(null);
    setLengthResult(null);
  };

  const dirty =
    !eq(cycleDraft, cycleBaseline) ||
    !eq(lengthDraft, lengthBaseline) ||
    !eq(settings, settings0);

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;

  const summary = [cycleResult?.summaryText, lengthResult?.summaryText]
    .filter(Boolean)
    .join('\n\n');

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
            Sleep Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Sleep cycles + sleep length · independent panels
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>
        <SleepForm
          cycleInput={cycleDraft}
          cycleErrors={cycleErrors}
          cycleResult={cycleResult}
          settings={settings}
          lengthInput={lengthDraft}
          lengthErrors={lengthErrors}
          lengthResult={lengthResult}
          onCycleChange={setCycleDraft}
          onLengthChange={setLengthDraft}
          onSettingsSave={handleSettingsSave}
          onCycleCalculate={() => runCycle(cycleDraft)}
          onCycleClear={() => {
            const blank = clearCycleCalculator();
            setCycleBaseline(blank);
            setCycleDraft(blank);
            setCycleErrors({});
            setCycleResult(null);
          }}
          onLengthCalculate={() => runLength(lengthDraft)}
          onLengthClear={() => {
            const blank = clearLengthCalculator();
            setLengthBaseline(blank);
            setLengthDraft(blank);
            setLengthErrors({});
            setLengthResult(null);
          }}
        />
        {cycleResult || lengthResult ? (
          <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
        ) : null}
        <p className="text-xs leading-relaxed text-muted-foreground">
          {DISCLAIMER}
        </p>
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary || metadata.title}
          copyText={summary}
          onReload={handleReload}
          onClear={handleClearBoth}
          clearDisabled={!dirty && !cycleResult && !lengthResult}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
