'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import type { ActivityId, ChannelId, InterestId } from './config';
import { DISCLAIMER, MODEL_NOTE } from './config';
import { VolunteerEngagementForm } from './VolunteerEngagementForm';
import {
  createEmptyInput,
  type VolunteerEngagementFieldErrors,
  type VolunteerEngagementInput,
  type VolunteerEngagementResult,
} from './types';
import {
  applyVolunteerEdit,
  clearVolunteerCalculator,
  evaluateVolunteerEngagement,
  resetVolunteerCalculator,
  toggleActivity,
  toggleChannel,
  toggleInterest,
} from './validation';

function inputsEqual(
  a: VolunteerEngagementInput,
  b: VolunteerEngagementInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function VolunteerEngagementProfileCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateVolunteerEngagement(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<VolunteerEngagementFieldErrors>(
    () => initialEval.errors,
  );
  const [result, setResult] = React.useState<VolunteerEngagementResult | null>(
    () => initialEval.result,
  );
  const [incomplete, setIncomplete] = React.useState(
    () => initialEval.incomplete,
  );
  const [missing, setMissing] = React.useState(() => initialEval.missing);

  const commit = (next: VolunteerEngagementInput) => {
    const evaluation = evaluateVolunteerEngagement(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setIncomplete(evaluation.incomplete);
    setMissing(evaluation.missing);
  };

  const handleEdit = (patch: Partial<VolunteerEngagementInput>) => {
    commit(applyVolunteerEdit(input, patch));
  };

  const handleToggleActivity = (id: ActivityId) => {
    commit(toggleActivity(input, id));
  };

  const handleToggleChannel = (id: ChannelId) => {
    commit(toggleChannel(input, id));
  };

  const handleToggleInterest = (id: InterestId) => {
    commit(toggleInterest(input, id));
  };

  const handleReload = () => {
    const fresh = resetVolunteerCalculator();
    setBaseline(fresh);
    commit(fresh);
  };

  const handleClear = () => {
    const blank = clearVolunteerCalculator();
    setBaseline(blank);
    commit(blank);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary =
    result != null ? formatResultSummary(result, pageUrl) : '';
  const copyText = result?.summaryText ?? '';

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
            Volunteer Engagement Profile
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Self-assessment questionnaire (0–100)
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <VolunteerEngagementForm
          input={input}
          errors={errors}
          result={result}
          incomplete={incomplete}
          missing={missing}
          onEdit={handleEdit}
          onToggleActivity={handleToggleActivity}
          onToggleChannel={handleToggleChannel}
          onToggleInterest={handleToggleInterest}
        />
        {result ? (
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
