'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  formatResultSummary,
  getStatisticsSnapshot,
  toDisplayRow,
} from './calculation';
import { getActiveCategories } from './data';
import { EverySecondCategoryCard } from './EverySecondCategoryCard';
import {
  createEmptyInput,
  type EverySecondInput,
  type EverySecondSnapshot,
  type StatisticCategoryId,
} from './types';

function inputsEqual(a: EverySecondInput, b: EverySecondInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function EverySecondCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const categories = React.useMemo(() => getActiveCategories(), []);
  const [baseline, setBaseline] = React.useState(() => createEmptyInput());
  const [input, setInput] = React.useState(() => createEmptyInput());
  const startedAtRef = React.useRef<number>(Date.now());
  const [snapshot, setSnapshot] = React.useState<EverySecondSnapshot>(() =>
    getStatisticsSnapshot(startedAtRef.current, Date.now())
  );

  const refresh = React.useCallback(() => {
    setSnapshot(getStatisticsSnapshot(startedAtRef.current, Date.now()));
  }, []);

  React.useEffect(() => {
    const tick = () => {
      if (document.visibilityState === 'hidden') return;
      refresh();
    };
    tick();
    const id = window.setInterval(tick, 250);
    const onVis = () => {
      if (document.visibilityState === 'visible') refresh();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [refresh]);

  const toggleCategory = (id: StatisticCategoryId) => {
    setInput((prev) => ({
      ...prev,
      openCategories: {
        ...prev.openCategories,
        [id]: !prev.openCategories[id],
      },
    }));
  };

  const handleReload = () => {
    startedAtRef.current = Date.now();
    refresh();
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    startedAtRef.current = Date.now();
    refresh();
  };

  const dirty = !inputsEqual(input, baseline);
  const summary = formatResultSummary(
    snapshot,
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`
  );

  const rowsByCategory = React.useMemo(() => {
    const map = new Map<StatisticCategoryId, ReturnType<typeof toDisplayRow>[]>();
    for (const row of snapshot.rows) {
      const list = map.get(row.category) ?? [];
      list.push(row);
      map.set(row.category, list);
    }
    return map;
  }, [snapshot.rows]);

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
            Every second
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Reference-based projections · not a live feed
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <p className="text-xs text-muted-foreground">
          Elapsed since open:{' '}
          <span className="font-medium tabular-nums text-accent">
            {snapshot.elapsedSeconds.toFixed(1)}s
          </span>
          . Values recompute from baselines each tick (no rounded drift).
        </p>

        <div className="space-y-3">
          {categories.map((cat) => (
            <EverySecondCategoryCard
              key={cat.id}
              category={cat}
              rows={rowsByCategory.get(cat.id) ?? []}
              open={input.openCategories[cat.id]}
              onToggle={() => toggleCategory(cat.id)}
            />
          ))}
        </div>

        <p className="text-[11px] text-muted-foreground">{snapshot.modelNote}</p>
        <p className="text-[11px] text-muted-foreground">{snapshot.disclaimer}</p>

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={
            typeof window !== 'undefined'
              ? window.location.href
              : `/tools/${metadata.slug}`
          }
          shareTitle={metadata.title}
          shareText={summary || metadata.title}
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty && snapshot.elapsedSeconds < 0.5}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
