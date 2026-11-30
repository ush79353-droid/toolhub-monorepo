'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  CEFR_LEVELS,
  CURRENT_LEVEL_LABELS,
  EMPHASIS_LABELS,
  HOUR_PROFILE_LABELS,
  defaultAllocation,
  type CefrLevel,
  type CurrentLevel,
  type DurationUnit,
  type EnglishLearningTimeFieldErrors,
  type EnglishLearningTimeInput,
  type HourProfile,
  type LearningEmphasis,
  type StudyAllocation,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';

function FieldShell({
  error,
  children,
}: {
  error?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
        error ? 'border-rose-400' : ''
      }`}
    >
      {children}
    </div>
  );
}

function Accordion({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className={sectionClass}>
      <button
        type="button"
        className="flex w-full items-center justify-between text-sm font-semibold text-accent"
        onClick={onToggle}
        aria-expanded={open}
      >
        {title}
        <span aria-hidden>{open ? '−' : '+'}</span>
      </button>
      {open ? <div className="mt-3 space-y-3">{children}</div> : null}
    </div>
  );
}

interface Props {
  input: EnglishLearningTimeInput;
  errors: EnglishLearningTimeFieldErrors;
  onChange: (next: EnglishLearningTimeInput) => void;
}

export function EnglishLearningTimeForm({
  input,
  errors,
  onChange,
}: Props) {
  const set = (patch: Partial<EnglishLearningTimeInput>) =>
    onChange({ ...input, ...patch });

  const setAlloc = (key: keyof StudyAllocation, raw: string) => {
    const n = Number(raw);
    set({
      allocation: {
        ...input.allocation,
        [key]: Number.isFinite(n) ? n : 0,
      },
    });
  };

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Weekly lessons</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="elt-dur">
              Average lesson time
            </label>
            <div className="flex gap-2">
              <FieldShell error={errors.lessonDuration}>
                <input
                  id="elt-dur"
                  type="text"
                  inputMode="decimal"
                  className={inputClass}
                  value={input.lessonDuration}
                  onChange={(e) => set({ lessonDuration: e.target.value })}
                />
              </FieldShell>
              <select
                className={selectClass}
                style={{ maxWidth: '7.5rem' }}
                value={input.lessonUnit}
                onChange={(e) =>
                  set({ lessonUnit: e.target.value as DurationUnit })
                }
              >
                <option value="hours">Hours</option>
                <option value="minutes">Minutes</option>
              </select>
            </div>
            {errors.lessonDuration ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.lessonDuration}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="elt-lessons">
              Lessons per week
            </label>
            <FieldShell error={errors.lessonsPerWeek}>
              <input
                id="elt-lessons"
                type="text"
                inputMode="numeric"
                className={inputClass}
                value={input.lessonsPerWeek}
                onChange={(e) => set({ lessonsPerWeek: e.target.value })}
              />
            </FieldShell>
            {errors.lessonsPerWeek ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.lessonsPerWeek}
              </p>
            ) : null}
          </div>
        </div>
      </div>

      <Accordion
        title="Independent English study"
        open={input.showSelfStudy}
        onToggle={() => set({ showSelfStudy: !input.showSelfStudy })}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <Num
            label="Self-study hours / day"
            value={input.selfHoursPerDay}
            error={errors.selfHoursPerDay}
            onChange={(v) => set({ selfHoursPerDay: v })}
          />
          <Num
            label="Self-study days / week"
            value={input.selfDaysPerWeek}
            error={errors.selfDaysPerWeek}
            onChange={(v) => set({ selfDaysPerWeek: v })}
          />
          <Num
            label="Conversation hours / week"
            tip="Do not double-count lesson speaking time."
            value={input.conversationHoursPerWeek}
            error={errors.conversationHoursPerWeek}
            onChange={(v) => set({ conversationHoursPerWeek: v })}
          />
          <Num
            label="Listening/reading practice / week"
            value={input.practiceHoursPerWeek}
            error={errors.practiceHoursPerWeek}
            onChange={(v) => set({ practiceHoursPerWeek: v })}
          />
        </div>
      </Accordion>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">
          Personalized CEFR plan
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Hour assumption</label>
            <select
              className={selectClass}
              value={input.hourProfile}
              onChange={(e) =>
                set({ hourProfile: e.target.value as HourProfile })
              }
            >
              {(Object.keys(HOUR_PROFILE_LABELS) as HourProfile[]).map((p) => (
                <option key={p} value={p}>
                  {HOUR_PROFILE_LABELS[p]}
                </option>
              ))}
            </select>
            <p className="mt-1 text-[11px] text-muted-foreground">
              Illustrative planning ranges — not official CEFR mandates. One
              profile is used consistently for all transitions.
            </p>
          </div>
          <div>
            <label className={labelClass}>Progress within current→next</label>
            <FieldShell error={errors.progressPercent}>
              <input
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={input.progressPercent}
                onChange={(e) => set({ progressPercent: e.target.value })}
              />
              <span className="pr-3 text-xs text-muted-foreground">%</span>
            </FieldShell>
            {errors.progressPercent ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.progressPercent}
              </p>
            ) : (
              <p className="mt-1 text-[11px] text-muted-foreground">
                User-estimated — not a validated language assessment.
              </p>
            )}
          </div>
          <div>
            <label className={labelClass}>Current level</label>
            <select
              className={selectClass}
              value={input.currentLevel}
              onChange={(e) =>
                set({ currentLevel: e.target.value as CurrentLevel })
              }
            >
              {(Object.keys(CURRENT_LEVEL_LABELS) as CurrentLevel[]).map(
                (l) => (
                  <option key={l} value={l}>
                    {CURRENT_LEVEL_LABELS[l]}
                  </option>
                )
              )}
            </select>
          </div>
          <div>
            <label className={labelClass}>Target level</label>
            <select
              className={selectClass}
              value={input.targetLevel}
              onChange={(e) =>
                set({ targetLevel: e.target.value as CefrLevel })
              }
            >
              {CEFR_LEVELS.map((l) => (
                <option key={l} value={l}>
                  {CURRENT_LEVEL_LABELS[l]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>Study start date</label>
            <FieldShell error={errors.startDate}>
              <input
                type="date"
                className={inputClass}
                value={input.startDate}
                onChange={(e) => set({ startDate: e.target.value })}
              />
            </FieldShell>
          </div>
          <div>
            <label className={labelClass}>Study days / week</label>
            <FieldShell error={errors.studyDaysPerWeek}>
              <input
                type="text"
                inputMode="numeric"
                className={inputClass}
                value={input.studyDaysPerWeek}
                onChange={(e) => set({ studyDaysPerWeek: e.target.value })}
              />
            </FieldShell>
            {errors.studyDaysPerWeek ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.studyDaysPerWeek}
              </p>
            ) : null}
          </div>
        </div>
      </div>

      <Accordion
        title="Study breaks & vacations"
        open={input.showBreaks}
        onToggle={() => set({ showBreaks: !input.showBreaks })}
      >
        <div className="grid gap-3 sm:grid-cols-3">
          <Num
            label="Break weeks / year"
            value={input.breakWeeksPerYear}
            error={errors.breakWeeksPerYear}
            onChange={(v) => set({ breakWeeksPerYear: v })}
          />
          <Num
            label="Vacation weeks (one-time)"
            value={input.vacationWeeks}
            error={errors.vacationWeeks}
            onChange={(v) => set({ vacationWeeks: v })}
          />
          <Num
            label="Missed weeks (one-time)"
            value={input.missedWeeks}
            error={errors.missedWeeks}
            onChange={(v) => set({ missedWeeks: v })}
          />
        </div>
      </Accordion>

      <Accordion
        title="Reverse: hours/week for a target date"
        open={input.showReverse}
        onToggle={() => set({ showReverse: !input.showReverse })}
      >
        <div>
          <label className={labelClass}>Target completion date</label>
          <FieldShell error={errors.targetDate}>
            <input
              type="date"
              className={inputClass}
              value={input.targetDate}
              onChange={(e) => set({ targetDate: e.target.value })}
            />
          </FieldShell>
          {errors.targetDate ? (
            <p className="mt-1 text-xs text-rose-600">{errors.targetDate}</p>
          ) : null}
        </div>
      </Accordion>

      <Accordion
        title="Study intensity comparison"
        open={input.showIntensity}
        onToggle={() => set({ showIntensity: !input.showIntensity })}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <Num
            label="Light h/week"
            value={input.lightHours}
            error={errors.lightHours}
            onChange={(v) => set({ lightHours: v })}
          />
          <Num
            label="Regular h/week"
            value={input.regularHours}
            error={errors.regularHours}
            onChange={(v) => set({ regularHours: v })}
          />
          <Num
            label="Intensive h/week"
            value={input.intensiveHours}
            error={errors.intensiveHours}
            onChange={(v) => set({ intensiveHours: v })}
          />
          <Num
            label="Very intensive h/week"
            value={input.veryIntensiveHours}
            error={errors.veryIntensiveHours}
            onChange={(v) => set({ veryIntensiveHours: v })}
          />
        </div>
      </Accordion>

      <Accordion
        title="Personalized weekly allocation"
        open={input.showPlan}
        onToggle={() => set({ showPlan: !input.showPlan })}
      >
        <div>
          <label className={labelClass}>Learning emphasis</label>
          <select
            className={selectClass}
            value={input.emphasis}
            onChange={(e) => {
              const emphasis = e.target.value as LearningEmphasis;
              set({
                emphasis,
                allocation: defaultAllocation(emphasis),
              });
            }}
          >
            {(Object.keys(EMPHASIS_LABELS) as LearningEmphasis[]).map((e) => (
              <option key={e} value={e}>
                {EMPHASIS_LABELS[e]}
              </option>
            ))}
          </select>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {(
            [
              'vocabulary',
              'grammar',
              'listening',
              'speaking',
              'reading',
              'writing',
              'review',
            ] as (keyof StudyAllocation)[]
          ).map((k) => (
            <Num
              key={k}
              label={`${k} %`}
              value={String(input.allocation[k])}
              onChange={(v) => setAlloc(k, v)}
            />
          ))}
        </div>
        {errors.allocation ? (
          <p className="text-xs text-rose-600">{errors.allocation}</p>
        ) : (
          <p className="text-[11px] text-muted-foreground">
            Percentages must total 100%. Suggestions do not guarantee CEFR
            outcomes.
          </p>
        )}
      </Accordion>

      {errors.form ? (
        <p className="text-sm text-rose-600">{errors.form}</p>
      ) : null}
    </div>
  );
}

function Num({
  label,
  value,
  error,
  onChange,
  tip,
}: {
  label: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
  tip?: string;
}) {
  return (
    <div>
      <label className={labelClass}>
        {label}
        {tip ? <InfoTooltip text={tip} /> : null}
      </label>
      <FieldShell error={error}>
        <input
          type="text"
          inputMode="decimal"
          className={inputClass}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </FieldShell>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}
