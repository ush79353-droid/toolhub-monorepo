'use client';

import * as React from 'react';
import { Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import {
  formatAmount,
  fromGrams,
  parseNumber,
  toGrams,
} from './calculation';
import { WeightWatchersPointsForm } from './WeightWatchersPointsForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type MassUnit,
  type WeightWatchersPointsFieldErrors,
  type WeightWatchersPointsInput,
  type WeightWatchersPointsResult,
} from './types';
import { validateWeightWatchersPointsInput } from './validation';

function convertMassText(
  text: string,
  from: MassUnit,
  to: MassUnit,
): string {
  if (from === to) return text;
  const raw = parseNumber(text);
  if (raw === null) return text;
  return formatAmount(fromGrams(toGrams(raw, from), to));
}

export function WeightWatchersPointsCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState(initial);
  const [input, setInput] = React.useState(initial);
  const [errors, setErrors] = React.useState<WeightWatchersPointsFieldErrors>(
    {},
  );
  const [result, setResult] = React.useState<WeightWatchersPointsResult | null>(
    () => validateWeightWatchersPointsInput(initial).result,
  );
  const [shared, setShared] = React.useState(false);
  const [canShare, setCanShare] = React.useState(false);

  React.useEffect(() => {
    setCanShare(typeof navigator.share === 'function');
  }, []);

  const apply = (next: WeightWatchersPointsInput) => {
    const v = validateWeightWatchersPointsInput(next);
    setInput(next);
    setErrors(v.errors);
    setResult(v.result);
  };

  const onFormChange = (next: WeightWatchersPointsInput) => {
    // Preserve physical mass when only a unit selector changes.
    let patched = next;
    if (next.sugarUnit !== input.sugarUnit) {
      patched = {
        ...patched,
        sugarText: convertMassText(
          input.sugarText,
          input.sugarUnit,
          next.sugarUnit,
        ),
      };
    }
    if (next.proteinUnit !== input.proteinUnit) {
      patched = {
        ...patched,
        proteinText: convertMassText(
          input.proteinText,
          input.proteinUnit,
          next.proteinUnit,
        ),
      };
    }
    if (next.saturatedFatUnit !== input.saturatedFatUnit) {
      patched = {
        ...patched,
        saturatedFatText: convertMassText(
          input.saturatedFatText,
          input.saturatedFatUnit,
          next.saturatedFatUnit,
        ),
      };
    }
    apply(patched);
  };

  const reload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(validateWeightWatchersPointsInput(fresh).result);
    setShared(false);
  };

  const clear = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setErrors({});
    setResult(validateWeightWatchersPointsInput(fresh).result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  // Nutrition privacy: share public page URL only — never label intakes.
  const handleShare = async () => {
    if (canShare) {
      try {
        await navigator.share({
          title: metadata.title,
          text: 'Weight Watchers Points Calculator | Omega Calculators',
          url: pageUrl,
        });
        setShared(true);
        window.setTimeout(() => setShared(false), 2000);
        return;
      } catch {
        // fall through to clipboard
      }
    }
    if (await copyTextToClipboard(pageUrl)) {
      setShared(true);
      window.setTimeout(() => setShared(false), 2000);
    }
  };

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
            Educational SmartPoints from calories, sugar, protein, and sat fat.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <WeightWatchersPointsForm
          input={input}
          errors={errors}
          result={result}
          onChange={onFormChange}
        />

        
        <CalculatorActionsBar
          toolSlug={typeof metadata !== 'undefined' ? metadata.slug : undefined}
          shareUrl={typeof window !== 'undefined' ? window.location.href : undefined}
          shareTitle={typeof metadata !== 'undefined' ? metadata.title : undefined}
          onReload={reload}
          onClear={reload}
          clearDisabled={inputsEqual(input, baseline)}
        />
      </div>
    </section>
  );
}
