'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  calculateDiceStatistics,
  createHistoryEntry,
  DISCLAIMER,
  formatRollSummary,
  prependHistory,
  rollMultipleDice,
} from './calculation';
import {
  CustomDiceModule,
  DiceHistoryPanel,
  DiceStatsPanel,
  StandardDiceModule,
} from './DiceRollerModules';
import {
  STANDARD_SIDES,
  createBlankCustomInput,
  createBlankStandardInput,
  createDefaultCustomInput,
  createDefaultStandardInput,
  type CustomDiceInput,
  type CustomFieldErrors,
  type DiceHistoryEntry,
  type DiceRollResult,
  type StandardDiceInput,
  type StandardFieldErrors,
} from './types';
import {
  evaluateCustomRoll,
  evaluateStandardRoll,
  parsePositiveInt,
  resetCustom,
  resetStandard,
} from './validation';

const ROLL_MS = 550;

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function DiceRoller({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';

  const [std, setStd] = React.useState<StandardDiceInput>(() =>
    createDefaultStandardInput(),
  );
  const [custom, setCustom] = React.useState<CustomDiceInput>(() =>
    createDefaultCustomInput(),
  );
  const [stdErr, setStdErr] = React.useState<StandardFieldErrors>({});
  const [customErr, setCustomErr] = React.useState<CustomFieldErrors>({});
  const [stdRes, setStdRes] = React.useState<DiceRollResult | null>(null);
  const [customRes, setCustomRes] = React.useState<DiceRollResult | null>(null);
  const [stdPreview, setStdPreview] = React.useState<number[]>([1]);
  const [customPreview, setCustomPreview] = React.useState<number[]>([1, 1]);
  const [stdRolling, setStdRolling] = React.useState(false);
  const [customRolling, setCustomRolling] = React.useState(false);
  const [history, setHistory] = React.useState<DiceHistoryEntry[]>([]);
  const rollCount = React.useRef(0);
  const stdTimer = React.useRef<number | null>(null);
  const customTimer = React.useRef<number | null>(null);
  const animStd = React.useRef<number | null>(null);
  const animCustom = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (stdTimer.current != null) window.clearTimeout(stdTimer.current);
      if (customTimer.current != null) window.clearTimeout(customTimer.current);
      if (animStd.current != null) window.clearInterval(animStd.current);
      if (animCustom.current != null) window.clearInterval(animCustom.current);
    };
  }, []);

  const pushHistory = (
    result: DiceRollResult,
    source: 'standard' | 'custom',
  ) => {
    rollCount.current += 1;
    const entry = createHistoryEntry(result, source, rollCount.current);
    setHistory((prev) => prependHistory(prev, entry));
  };

  const runStandard = () => {
    if (stdRolling) return;
    const evaluated = evaluateStandardRoll(std);
    setStdErr(evaluated.errors);
    if (!evaluated.result) return;

    const final = evaluated.result;
    const count = final.count;
    const reduce = prefersReducedMotion();

    if (reduce) {
      setStdPreview(final.faces);
      setStdRes(final);
      pushHistory(final, 'standard');
      return;
    }

    setStdRolling(true);
    setStdRes(null);
    if (animStd.current != null) window.clearInterval(animStd.current);
    animStd.current = window.setInterval(() => {
      setStdPreview(rollMultipleDice(Math.min(count, 12), STANDARD_SIDES));
    }, 70);

    if (stdTimer.current != null) window.clearTimeout(stdTimer.current);
    stdTimer.current = window.setTimeout(() => {
      if (animStd.current != null) window.clearInterval(animStd.current);
      animStd.current = null;
      setStdPreview(final.faces);
      setStdRes(final);
      setStdRolling(false);
      pushHistory(final, 'standard');
    }, ROLL_MS);
  };

  const runCustom = () => {
    if (customRolling) return;
    const evaluated = evaluateCustomRoll(custom);
    setCustomErr(evaluated.errors);
    if (!evaluated.result) return;

    const final = evaluated.result;
    const reduce = prefersReducedMotion();

    if (reduce) {
      setCustomPreview(final.faces);
      setCustomRes(final);
      pushHistory(final, 'custom');
      return;
    }

    setCustomRolling(true);
    setCustomRes(null);
    if (animCustom.current != null) window.clearInterval(animCustom.current);
    animCustom.current = window.setInterval(() => {
      setCustomPreview(
        rollMultipleDice(Math.min(final.count, 24), final.sides),
      );
    }, 70);

    if (customTimer.current != null) window.clearTimeout(customTimer.current);
    customTimer.current = window.setTimeout(() => {
      if (animCustom.current != null) window.clearInterval(animCustom.current);
      animCustom.current = null;
      setCustomPreview(final.faces);
      setCustomRes(final);
      setCustomRolling(false);
      pushHistory(final, 'custom');
    }, ROLL_MS);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const parts = [
    stdRes ? formatRollSummary(stdRes, '') : null,
    customRes ? formatRollSummary(customRes, '') : null,
  ].filter(Boolean);
  const summary = parts.length
    ? [...parts, pageUrl].join('\n')
    : metadata.title;

  const stdStats = calculateDiceStatistics(
    history.filter((h) => h.source === 'standard'),
    STANDARD_SIDES,
  );
  const customSides = parsePositiveInt(custom.sides) ?? undefined;
  const customStats = calculateDiceStatistics(
    history.filter((h) => h.source === 'custom'),
    customSides,
  );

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
          <h2 className="text-[15px] font-semibold text-accent">Dice Roller</h2>
          <p className="text-xs font-normal text-muted-foreground">
            Virtual D6 · custom-sided dice · session history
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-8 p-4 sm:p-5">
        <StandardDiceModule
          input={std}
          errors={stdErr}
          result={stdRes}
          rolling={stdRolling}
          previewFaces={stdPreview}
          onChange={(next) => {
            setStd(next);
            const n = parsePositiveInt(next.count);
            if (n && !stdRes) {
              setStdPreview(Array.from({ length: Math.min(n, 12) }, () => 1));
            }
          }}
          onRoll={runStandard}
          onClear={() => {
            setStdRes(null);
            setStdErr({});
            setStdPreview([1]);
          }}
          onReset={() => {
            setStd(resetStandard());
            setStdRes(null);
            setStdErr({});
            setStdPreview([1]);
          }}
        />

        <CustomDiceModule
          input={custom}
          errors={customErr}
          result={customRes}
          rolling={customRolling}
          previewFaces={customPreview}
          onChange={setCustom}
          onRoll={runCustom}
          onClear={() => {
            setCustomRes(null);
            setCustomErr({});
            setCustomPreview([1, 1]);
          }}
        />

        <DiceHistoryPanel history={history} onClear={() => setHistory([])} />

        <div className="grid gap-6 lg:grid-cols-2">
          <DiceStatsPanel title="Standard D6 Statistics" stats={stdStats} />
          <DiceStatsPanel title="Custom Dice Statistics" stats={customStats} />
        </div>

        <p className="text-xs leading-relaxed text-muted-foreground">
          {DISCLAIMER}
        </p>

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary}
          copyText={summary}
          onReload={() => {
            setStd(createDefaultStandardInput());
            setCustom(createDefaultCustomInput());
            setStdErr({});
            setCustomErr({});
            setStdRes(null);
            setCustomRes(null);
            setStdPreview([1]);
            setCustomPreview([1, 1]);
            setHistory([]);
            rollCount.current = 0;
          }}
          onClear={() => {
            setStd(createBlankStandardInput());
            setCustom(createBlankCustomInput());
            setStdErr({});
            setCustomErr({});
            setStdRes(null);
            setCustomRes(null);
            setStdPreview([1]);
            setCustomPreview([1, 1]);
          }}
          clearDisabled={false}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
