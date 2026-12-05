'use client';

import {
  AI_USAGE_OPTIONS,
  GUIDANCE_NOTE,
  INDUSTRIES,
  OCCUPATION_SUGGESTIONS,
  RESPONSIBILITIES,
  WORK_CHARACTERISTIC_OPTIONS,
  type AiJobRiskFieldErrors,
  type AiJobRiskInput,
  type AiJobRiskResult,
  type AiUsage,
  type ResponsibilityId,
  type WorkCharacteristic,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass = inputClass;
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';

interface Props {
  input: AiJobRiskInput;
  errors: AiJobRiskFieldErrors;
  result: AiJobRiskResult | null;
  onChange: (next: AiJobRiskInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function ScoreBar({ score, label }: { score: number; label: string }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between gap-2 text-xs">
        <span className="text-accent">{label}</span>
        <span className="tabular-nums text-muted-foreground">{score}/100</span>
      </div>
      <div
        className="h-2 overflow-hidden rounded-full bg-muted"
        role="progressbar"
        aria-valuenow={score}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
      >
        <div
          className="h-full rounded-full bg-primary transition-[width]"
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );
}

export function AiJobRiskForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<AiJobRiskInput>) =>
    onChange({ ...input, ...patch });

  const toggleResponsibility = (id: ResponsibilityId) => {
    const has = input.responsibilities.includes(id);
    const next = has
      ? input.responsibilities.filter((r) => r !== id)
      : [...input.responsibilities, id];
    set({
      responsibilities: next,
      otherResponsibility:
        id === 'other' && has ? '' : input.otherResponsibility,
    });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>

      <div>
        <label className={labelClass} htmlFor="ajr-occupation">
          What is your occupation?
        </label>
        <input
          id="ajr-occupation"
          type="text"
          list="ajr-occupation-suggestions"
          className={inputClass}
          value={input.occupation}
          onChange={(e) => set({ occupation: e.target.value })}
          placeholder="Search or type a custom occupation"
          aria-invalid={Boolean(errors.occupation)}
        />
        <datalist id="ajr-occupation-suggestions">
          {OCCUPATION_SUGGESTIONS.map((o) => (
            <option key={o} value={o} />
          ))}
        </datalist>
        <FieldError message={errors.occupation} />
      </div>

      <div>
        <label className={labelClass} htmlFor="ajr-industry">
          Which industry do you work in?
        </label>
        <select
          id="ajr-industry"
          className={selectClass}
          value={input.industry}
          onChange={(e) => set({ industry: e.target.value })}
          aria-invalid={Boolean(errors.industry)}
        >
          <option value="">Select industry</option>
          {INDUSTRIES.map((ind) => (
            <option key={ind} value={ind}>
              {ind}
            </option>
          ))}
        </select>
        <FieldError message={errors.industry} />
      </div>

      <fieldset className={sectionClass}>
        <legend className={labelClass}>
          What are your main job responsibilities?
        </legend>
        <p className="mb-2 text-xs text-muted-foreground">
          Select all that apply. Exposure is assessed per task—not by title alone.
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          {RESPONSIBILITIES.map((r) => (
            <label
              key={r.id}
              className="flex cursor-pointer items-start gap-2 text-sm text-accent"
            >
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
                checked={input.responsibilities.includes(r.id)}
                onChange={() => toggleResponsibility(r.id)}
              />
              <span>{r.label}</span>
            </label>
          ))}
        </div>
        <FieldError message={errors.responsibilities} />
        {input.responsibilities.includes('other') ? (
          <div className="mt-3">
            <label className={labelClass} htmlFor="ajr-other">
              Describe other responsibility
            </label>
            <input
              id="ajr-other"
              type="text"
              className={inputClass}
              value={input.otherResponsibility}
              onChange={(e) => set({ otherResponsibility: e.target.value })}
              aria-invalid={Boolean(errors.otherResponsibility)}
            />
            <FieldError message={errors.otherResponsibility} />
          </div>
        ) : null}
      </fieldset>

      <fieldset>
        <legend className={labelClass}>How would you describe your work?</legend>
        <div className="space-y-2">
          {WORK_CHARACTERISTIC_OPTIONS.map((o) => (
            <label
              key={o.id}
              className="flex cursor-pointer items-start gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="ajr-work"
                className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
                checked={input.workCharacteristic === o.id}
                onChange={() =>
                  set({ workCharacteristic: o.id as WorkCharacteristic })
                }
              />
              <span>{o.label}</span>
            </label>
          ))}
        </div>
        <FieldError message={errors.workCharacteristic} />
      </fieldset>

      <fieldset>
        <legend className={labelClass}>
          How much AI is currently involved in your work?
        </legend>
        <p className="mb-2 text-xs text-muted-foreground">
          Current usage helps frame adaptation tips—it does not equal future job
          loss.
        </p>
        <div className="space-y-2">
          {AI_USAGE_OPTIONS.map((o) => (
            <label
              key={o.id}
              className="flex cursor-pointer items-start gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="ajr-ai"
                className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
                checked={input.aiUsage === o.id}
                onChange={() => set({ aiUsage: o.id as AiUsage })}
              />
              <span>{o.label}</span>
            </label>
          ))}
        </div>
        <FieldError message={errors.aiUsage} />
      </fieldset>

      {result ? (
        <div className="space-y-4" aria-live="polite">
          <div className="rounded-xl border border-border bg-muted/20 px-4 py-4">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              AI Exposure Score
            </p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
              {result.overallScore}
              <span className="text-base font-medium text-muted-foreground">
                /100
              </span>
            </p>
            <p className="mt-1 text-sm font-medium text-primary">
              Exposure classification: {result.bandLabel}
            </p>
            <div className="mt-3">
              <ScoreBar score={result.overallScore} label="Overall exposure" />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              {result.interpretation}
            </p>
          </div>

          <div className={sectionClass}>
            <h3 className="text-sm font-semibold text-accent">
              Assessment breakdown
            </h3>
            <div className="mt-3 space-y-3">
              {result.dimensions.map((d) => (
                <ScoreBar key={d.id} score={d.score} label={d.label} />
              ))}
            </div>
          </div>

          <div className={sectionClass}>
            <h3 className="text-sm font-semibold text-accent">
              Task-level results
            </h3>
            <ul className="mt-3 space-y-3">
              {result.tasks.map((t) => (
                <li
                  key={t.id}
                  className="rounded-lg border border-border bg-white px-3 py-2.5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-sm font-medium text-accent">
                      {t.label}
                    </span>
                    <span className="text-xs tabular-nums text-muted-foreground">
                      {t.exposure}/100 · {t.bandLabel}
                    </span>
                  </div>
                  <ScoreBar score={t.exposure} label={`${t.label} exposure`} />
                  <p className="mt-2 text-xs text-muted-foreground">
                    {t.explanation}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    <span className="font-medium text-accent">AI may help: </span>
                    {t.aiApplication}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    <span className="font-medium text-accent">
                      Human skills:{' '}
                    </span>
                    {t.humanSkills}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className={sectionClass}>
            <h3 className="text-sm font-semibold text-accent">
              What this means
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {result.explanation}
            </p>
          </div>

          {result.highExposureTasks.length > 0 ? (
            <div className={sectionClass}>
              <h3 className="text-sm font-semibold text-accent">
                Tasks with higher automation exposure
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {result.highExposureTasks.join(' · ')}
              </p>
            </div>
          ) : null}

          {result.assistTasks.length > 0 ? (
            <div className={sectionClass}>
              <h3 className="text-sm font-semibold text-accent">
                Tasks AI may assist with
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {result.assistTasks.join(' · ')}
              </p>
            </div>
          ) : null}

          {result.humanSkillHighlights.length > 0 ? (
            <div className={sectionClass}>
              <h3 className="text-sm font-semibold text-accent">
                Human skills that matter
              </h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                {result.humanSkillHighlights.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className={sectionClass}>
            <h3 className="text-sm font-semibold text-accent">
              Career adaptation recommendations
            </h3>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
              {result.recommendations.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </div>
  );
}
