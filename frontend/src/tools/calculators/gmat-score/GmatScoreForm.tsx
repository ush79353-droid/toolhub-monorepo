'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { validTotalScores } from './calculation';
import {
  SECTION_LABELS,
  type GmatScoreFieldErrors,
  type GmatScoreInput,
  type ScoreMode,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const checkClass = 'h-4 w-4 rounded border-border text-accent';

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

interface Props {
  input: GmatScoreInput;
  errors: GmatScoreFieldErrors;
  onChange: (next: GmatScoreInput) => void;
}

const TOTALS = validTotalScores();

export function GmatScoreForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<GmatScoreInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Current GMAT Exam scale: section scores 60–90; total 205–805 (steps of
        10, ending in 5). Estimates use an unofficial linear model—not GMAC&apos;s
        proprietary algorithm.
      </p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="gmat-mode">
          Score mode
          <InfoTooltip content="Estimate from section scores, or enter a user-reported official total without overwriting it." />
        </label>
        <select
          id="gmat-mode"
          className={selectClass}
          value={input.mode}
          onChange={(e) => set({ mode: e.target.value as ScoreMode })}
        >
          <option value="estimate">Estimate from section scores</option>
          <option value="official">I already know my official GMAT score</option>
        </select>
      </div>

      {input.mode === 'official' ? (
        <div>
          <label className={labelClass} htmlFor="gmat-official">
            Official GMAT total (user-reported)
          </label>
          <FieldShell error={errors.officialTotal}>
            <input
              id="gmat-official"
              className={inputClass}
              inputMode="numeric"
              value={input.officialTotal}
              placeholder="e.g. 655"
              onChange={(e) => set({ officialTotal: e.target.value })}
              aria-invalid={Boolean(errors.officialTotal)}
            />
          </FieldShell>
          {errors.officialTotal ? (
            <p className="mt-1 text-xs text-rose-600" role="alert">
              {errors.officialTotal}
            </p>
          ) : (
            <p className="mt-1 text-xs text-muted-foreground">
              Not authenticated with GMAC. Valid totals: 205–805 ending in 5.
            </p>
          )}
        </div>
      ) : null}

      <div className={sectionClass}>
        <p className="mb-3 text-sm font-semibold text-accent">Section scores</p>
        <div className="grid gap-3 sm:grid-cols-3">
          {(
            [
              ['quant', 'Quantitative Reasoning', input.quant, 'quant'],
              ['verbal', 'Verbal Reasoning', input.verbal, 'verbal'],
              [
                'dataInsights',
                'Data Insights',
                input.dataInsights,
                'dataInsights',
              ],
            ] as const
          ).map(([id, label, value, key]) => (
            <div key={id}>
              <label className={labelClass} htmlFor={`gmat-${id}`}>
                {label}
                <InfoTooltip
                  content={
                    id === 'quant'
                      ? 'Mathematical reasoning and problem-solving (60–90).'
                      : id === 'verbal'
                        ? 'Reading comprehension and critical reasoning (60–90).'
                        : 'Multi-source data analysis and interpretation (60–90).'
                  }
                />
              </label>
              <FieldShell error={errors[key]}>
                <input
                  id={`gmat-${id}`}
                  className={inputClass}
                  inputMode="numeric"
                  value={value}
                  placeholder="60–90"
                  onChange={(e) => set({ [key]: e.target.value })}
                  aria-invalid={Boolean(errors[key])}
                />
              </FieldShell>
              {errors[key] ? (
                <p className="mt-1 text-xs text-rose-600" role="alert">
                  {errors[key]}
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className={checkClass}
          checked={input.showTarget}
          onChange={(e) => set({ showTarget: e.target.checked })}
        />
        Target score planner
      </label>
      {input.showTarget ? (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="gmat-target">
            Target GMAT total
          </label>
          <select
            id="gmat-target"
            className={selectClass}
            value={input.targetTotal}
            onChange={(e) => set({ targetTotal: e.target.value })}
          >
            {TOTALS.map((t) => (
              <option key={t} value={String(t)}>
                {t}
              </option>
            ))}
          </select>
          {errors.targetTotal ? (
            <p className="mt-1 text-xs text-rose-600" role="alert">
              {errors.targetTotal}
            </p>
          ) : null}
        </div>
      ) : null}

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className={checkClass}
          checked={input.showSimulator}
          onChange={(e) => set({ showSimulator: e.target.checked })}
        />
        Section improvement simulator
      </label>
      {input.showSimulator ? (
        <div className={`${sectionClass} grid gap-3 sm:grid-cols-3`}>
          {(
            [
              ['simQuant', 'Sim Quant', input.simQuant],
              ['simVerbal', 'Sim Verbal', input.simVerbal],
              ['simDataInsights', 'Sim Data Insights', input.simDataInsights],
            ] as const
          ).map(([key, label, value]) => (
            <div key={key}>
              <label className={labelClass} htmlFor={`gmat-${key}`}>
                {label}
              </label>
              <FieldShell error={errors[key]}>
                <input
                  id={`gmat-${key}`}
                  className={inputClass}
                  inputMode="numeric"
                  value={value}
                  onChange={(e) => set({ [key]: e.target.value })}
                />
              </FieldShell>
              {errors[key] ? (
                <p className="mt-1 text-xs text-rose-600" role="alert">
                  {errors[key]}
                </p>
              ) : null}
            </div>
          ))}
        </div>
      ) : null}

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className={checkClass}
          checked={input.showCombinations}
          onChange={(e) => set({ showCombinations: e.target.checked })}
        />
        Find section score combinations
      </label>
      {input.showCombinations ? (
        <div className={`${sectionClass} grid gap-3 sm:grid-cols-2`}>
          <div>
            <label className={labelClass} htmlFor="gmat-combo-target">
              Target total
            </label>
            <select
              id="gmat-combo-target"
              className={selectClass}
              value={input.comboTarget}
              onChange={(e) => set({ comboTarget: e.target.value })}
            >
              {TOTALS.map((t) => (
                <option key={t} value={String(t)}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          {(
            [
              ['comboMinQuant', 'Min Quant', input.comboMinQuant],
              ['comboMinVerbal', 'Min Verbal', input.comboMinVerbal],
              ['comboMinData', 'Min Data Insights', input.comboMinData],
            ] as const
          ).map(([key, label, value]) => (
            <div key={key}>
              <label className={labelClass} htmlFor={`gmat-${key}`}>
                {label}
              </label>
              <FieldShell error={errors[key]}>
                <input
                  id={`gmat-${key}`}
                  className={inputClass}
                  inputMode="numeric"
                  value={value}
                  onChange={(e) => set({ [key]: e.target.value })}
                />
              </FieldShell>
              {errors[key] ? (
                <p className="mt-1 text-xs text-rose-600" role="alert">
                  {errors[key]}
                </p>
              ) : null}
            </div>
          ))}
        </div>
      ) : null}

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className={checkClass}
          checked={input.showCompare}
          onChange={(e) => set({ showCompare: e.target.checked })}
        />
        Compare two practice attempts
      </label>
      {input.showCompare ? (
        <div className={sectionClass}>
          <p className="mb-2 text-xs font-medium text-muted-foreground">
            Attempt A · {SECTION_LABELS.quant} / {SECTION_LABELS.verbal} /{' '}
            {SECTION_LABELS.dataInsights}
          </p>
          <div className="mb-3 grid gap-2 sm:grid-cols-3">
            {(
              [
                ['attemptAQuant', input.attemptAQuant],
                ['attemptAVerbal', input.attemptAVerbal],
                ['attemptAData', input.attemptAData],
              ] as const
            ).map(([key, value]) => (
              <FieldShell key={key} error={errors[key]}>
                <input
                  className={inputClass}
                  inputMode="numeric"
                  value={value}
                  aria-label={key}
                  onChange={(e) => set({ [key]: e.target.value })}
                />
              </FieldShell>
            ))}
          </div>
          <p className="mb-2 text-xs font-medium text-muted-foreground">
            Attempt B
          </p>
          <div className="grid gap-2 sm:grid-cols-3">
            {(
              [
                ['attemptBQuant', input.attemptBQuant],
                ['attemptBVerbal', input.attemptBVerbal],
                ['attemptBData', input.attemptBData],
              ] as const
            ).map(([key, value]) => (
              <FieldShell key={key} error={errors[key]}>
                <input
                  className={inputClass}
                  inputMode="numeric"
                  value={value}
                  aria-label={key}
                  onChange={(e) => set({ [key]: e.target.value })}
                />
              </FieldShell>
            ))}
          </div>
        </div>
      ) : null}

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className={checkClass}
          checked={input.showStudy}
          onChange={(e) => set({ showStudy: e.target.checked })}
        />
        Study-time planner
      </label>
      {input.showStudy ? (
        <div className={`${sectionClass} grid gap-3 sm:grid-cols-2`}>
          <div>
            <label className={labelClass} htmlFor="gmat-exam">
              Planned exam date
            </label>
            <FieldShell error={errors.examDate}>
              <input
                id="gmat-exam"
                type="date"
                className={inputClass}
                value={input.examDate}
                onChange={(e) => set({ examDate: e.target.value })}
              />
            </FieldShell>
            {errors.examDate ? (
              <p className="mt-1 text-xs text-rose-600" role="alert">
                {errors.examDate}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="gmat-hours">
              Study hours per week
            </label>
            <FieldShell error={errors.studyHoursPerWeek}>
              <input
                id="gmat-hours"
                className={inputClass}
                inputMode="decimal"
                value={input.studyHoursPerWeek}
                onChange={(e) => set({ studyHoursPerWeek: e.target.value })}
              />
            </FieldShell>
            {errors.studyHoursPerWeek ? (
              <p className="mt-1 text-xs text-rose-600" role="alert">
                {errors.studyHoursPerWeek}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
