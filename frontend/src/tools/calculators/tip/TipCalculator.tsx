'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { SharedTipModule, StandardTipModule } from './TipModules';
import {
  DISCLAIMER,
  GUIDANCE_NOTE,
  MODEL_NOTE,
  createDefaultShared,
  createDefaultStandard,
  type SharedTipInput,
  type SharedTipResult,
  type StandardTipInput,
  type StandardTipResult,
  type TipFieldErrors,
} from './types';
import {
  clearShared,
  clearStandard,
  evaluateShared,
  evaluateStandard,
  resetShared,
  resetStandard,
} from './validation';

function eq<T>(a: T, b: T): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function TipCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const std0 = createDefaultStandard();
  const sh0 = createDefaultShared();
  const stdEval0 = evaluateStandard(std0);
  const shEval0 = evaluateShared(sh0);

  const [stdBase, setStdBase] = React.useState(() => std0);
  const [shBase, setShBase] = React.useState(() => sh0);
  const [std, setStd] = React.useState(() => std0);
  const [sh, setSh] = React.useState(() => sh0);
  const [stdErr, setStdErr] = React.useState<TipFieldErrors>(
    () => stdEval0.errors,
  );
  const [shErr, setShErr] = React.useState<TipFieldErrors>(
    () => shEval0.errors,
  );
  const [stdRes, setStdRes] = React.useState<StandardTipResult | null>(
    () => stdEval0.result,
  );
  const [shRes, setShRes] = React.useState<SharedTipResult | null>(
    () => shEval0.result,
  );

  const onStdChange = (next: StandardTipInput) => {
    setStd(next);
    if (stdRes) setStdRes(null);
  };
  const onShChange = (next: SharedTipInput) => {
    setSh(next);
    if (shRes) setShRes(null);
  };

  const runStd = () => {
    const e = evaluateStandard(std);
    setStdErr(e.errors);
    setStdRes(e.result);
  };
  const runSh = () => {
    const e = evaluateShared(sh);
    setShErr(e.errors);
    setShRes(e.result);
  };

  const handleReload = () => {
    const s = resetStandard();
    const h = resetShared();
    setStdBase(s);
    setShBase(h);
    setStd(s);
    setSh(h);
    setStdErr({});
    setShErr({});
    setStdRes(null);
    setShRes(null);
  };

  const handleClearAll = () => {
    const s = clearStandard();
    const h = clearShared();
    setStdBase(s);
    setShBase(h);
    setStd(s);
    setSh(h);
    setStdErr({});
    setShErr({});
    setStdRes(null);
    setShRes(null);
  };

  const dirty = !eq(std, stdBase) || !eq(sh, shBase);
  const anyResult = stdRes || shRes;
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary = [stdRes?.summaryText, shRes?.summaryText]
    .filter(Boolean)
    .join('\n\n---\n\n');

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
            Tip Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Standard tip · shared bill split
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-8 p-4 sm:p-5">
        <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

        <StandardTipModule
          input={std}
          errors={stdErr}
          result={stdRes}
          onChange={onStdChange}
          onCalculate={runStd}
          onClear={() => {
            const blank = clearStandard();
            setStdBase(blank);
            setStd(blank);
            setStdErr({});
            setStdRes(null);
          }}
        />

        <SharedTipModule
          input={sh}
          errors={shErr}
          result={shRes}
          onChange={onShChange}
          onCalculate={runSh}
          onClear={() => {
            const blank = clearShared();
            setShBase(blank);
            setSh(blank);
            setShErr({});
            setShRes(null);
          }}
        />

        {anyResult ? (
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
          onClear={handleClearAll}
          clearDisabled={!dirty && !anyResult}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
