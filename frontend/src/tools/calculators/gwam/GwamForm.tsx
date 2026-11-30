'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { convertTimeUnitValue } from './validation';
import {
  TIME_UNIT_LABELS,
  WORD_MODE_LABELS,
  createEmptyProgressSession,
  type GwamFieldErrors,
  type GwamInput,
  type TimeUnit,
  type WordMode,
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
  trailing,
}: {
  error?: string;
  children: ReactNode;
  trailing?: ReactNode;
}) {
  return (
    <div
      className={`relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
        error ? 'border-rose-400' : ''
      }`}
    >
      {children}
      {trailing}
    </div>
  );
}

interface Props {
  input: GwamInput;
  errors: GwamFieldErrors;
  onChange: (next: GwamInput) => void;
}

export function GwamForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<GwamInput>) => onChange({ ...input, ...patch });

  const changeTimeUnit = (next: TimeUnit) => {
    if (next === input.timeUnit) return;
    set({
      timeUnit: next,
      timeValue: convertTimeUnitValue(
        input.timeValue,
        input.timeUnit,
        next
      ),
    });
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Calculate your gross typing speed in words per minute. GWAM counts
        words before error adjustment.
      </p>

      <div>
        <label className={labelClass} htmlFor="gwam-mode">
          Word counting method
          <InfoTooltip content="Actual words typed, or standardized words = characters ÷ 5." />
        </label>
        <select
          id="gwam-mode"
          className={selectClass}
          value={input.wordMode}
          onChange={(e) => set({ wordMode: e.target.value as WordMode })}
        >
          {(Object.keys(WORD_MODE_LABELS) as WordMode[]).map((k) => (
            <option key={k} value={k}>
              {WORD_MODE_LABELS[k]}
            </option>
          ))}
        </select>
      </div>

      {input.wordMode === 'actual' ? (
        <div>
          <label className={labelClass} htmlFor="gwam-words">
            Total Number of Words Typed
            <InfoTooltip content="Enter the total number of words typed during your typing session." />
          </label>
          <FieldShell
            error={errors.totalWords}
            trailing={
              <span className="pr-3 text-xs text-muted-foreground">words</span>
            }
          >
            <input
              id="gwam-words"
              className={inputClass}
              inputMode="numeric"
              value={input.totalWords}
              placeholder="e.g. 200"
              onChange={(e) => set({ totalWords: e.target.value })}
              aria-invalid={Boolean(errors.totalWords)}
            />
          </FieldShell>
          {errors.totalWords ? (
            <p className="mt-1 text-xs text-rose-600" role="alert">
              {errors.totalWords}
            </p>
          ) : (
            <p className="mt-1 text-xs text-muted-foreground">
              Enter the total number of words typed during your typing session.
            </p>
          )}
        </div>
      ) : (
        <div>
          <label className={labelClass} htmlFor="gwam-chars">
            Characters Typed
            <InfoTooltip content="Standardized words = characters ÷ 5." />
          </label>
          <FieldShell
            error={errors.totalCharacters}
            trailing={
              <span className="pr-3 text-xs text-muted-foreground">chars</span>
            }
          >
            <input
              id="gwam-chars"
              className={inputClass}
              inputMode="numeric"
              value={input.totalCharacters}
              placeholder="e.g. 500"
              onChange={(e) => set({ totalCharacters: e.target.value })}
            />
          </FieldShell>
          {errors.totalCharacters ? (
            <p className="mt-1 text-xs text-rose-600" role="alert">
              {errors.totalCharacters}
            </p>
          ) : null}
        </div>
      )}

      <div>
        <label className={labelClass} htmlFor="gwam-time">
          Typing Time
        </label>
        <div className="flex gap-2">
          <FieldShell error={errors.timeValue}>
            <input
              id="gwam-time"
              className={inputClass}
              inputMode="decimal"
              value={input.timeValue}
              placeholder="e.g. 90"
              onChange={(e) => set({ timeValue: e.target.value })}
              aria-invalid={Boolean(errors.timeValue)}
            />
          </FieldShell>
          <select
            className={`${selectClass} w-[9.5rem] shrink-0`}
            value={input.timeUnit}
            onChange={(e) => changeTimeUnit(e.target.value as TimeUnit)}
            aria-label="Time unit"
          >
            {(Object.keys(TIME_UNIT_LABELS) as TimeUnit[]).map((u) => (
              <option key={u} value={u}>
                {TIME_UNIT_LABELS[u]}
              </option>
            ))}
          </select>
        </div>
        {errors.timeValue ? (
          <p className="mt-1 text-xs text-rose-600" role="alert">
            {errors.timeValue}
          </p>
        ) : (
          <p className="mt-1 text-xs text-muted-foreground">
            Changing the unit preserves the underlying duration.
          </p>
        )}
      </div>

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className={checkClass}
          checked={input.showAccuracy}
          onChange={(e) => set({ showAccuracy: e.target.checked })}
        />
        Typing accuracy &amp; Net WPM (word-error model)
      </label>
      {input.showAccuracy ? (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="gwam-errors">
            Uncorrected Typing Errors (word-level)
          </label>
          <FieldShell error={errors.errors}>
            <input
              id="gwam-errors"
              className={inputClass}
              inputMode="numeric"
              value={input.errors}
              onChange={(e) => set({ errors: e.target.value })}
            />
          </FieldShell>
          {errors.errors ? (
            <p className="mt-1 text-xs text-rose-600" role="alert">
              {errors.errors}
            </p>
          ) : (
            <p className="mt-1 text-xs text-muted-foreground">
              Net WPM = (words − errors) ÷ minutes. Not character-level scoring.
            </p>
          )}
        </div>
      ) : null}

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className={checkClass}
          checked={input.showTarget}
          onChange={(e) => set({ showTarget: e.target.checked })}
        />
        Target GWAM planner
      </label>
      {input.showTarget ? (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="gwam-target">
            Target GWAM
          </label>
          <FieldShell error={errors.targetGwam}>
            <input
              id="gwam-target"
              className={inputClass}
              inputMode="decimal"
              value={input.targetGwam}
              onChange={(e) => set({ targetGwam: e.target.value })}
            />
          </FieldShell>
          {errors.targetGwam ? (
            <p className="mt-1 text-xs text-rose-600" role="alert">
              {errors.targetGwam}
            </p>
          ) : null}
        </div>
      ) : null}

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className={checkClass}
          checked={input.showEstimator}
          onChange={(e) => set({ showEstimator: e.target.checked })}
        />
        How long will it take to type?
      </label>
      {input.showEstimator ? (
        <div className={`${sectionClass} grid gap-3 sm:grid-cols-2`}>
          <div>
            <label className={labelClass} htmlFor="gwam-est-words">
              Words to type
            </label>
            <FieldShell error={errors.estimateWords}>
              <input
                id="gwam-est-words"
                className={inputClass}
                inputMode="numeric"
                value={input.estimateWords}
                onChange={(e) => set({ estimateWords: e.target.value })}
              />
            </FieldShell>
          </div>
          <div>
            <label className={labelClass} htmlFor="gwam-est-speed">
              Typing speed (GWAM)
            </label>
            <FieldShell error={errors.estimateGwam}>
              <input
                id="gwam-est-speed"
                className={inputClass}
                inputMode="decimal"
                value={input.estimateGwam}
                onChange={(e) => set({ estimateGwam: e.target.value })}
              />
            </FieldShell>
          </div>
        </div>
      ) : null}

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className={checkClass}
          checked={input.showCompare}
          onChange={(e) => set({ showCompare: e.target.checked })}
        />
        Compare two typing sessions
      </label>
      {input.showCompare ? (
        <div className={sectionClass}>
          <p className="mb-2 text-xs font-medium text-muted-foreground">
            Session A — words / time / errors
          </p>
          <div className="mb-3 grid gap-2 sm:grid-cols-3">
            <FieldShell error={errors.sessionAWords}>
              <input
                className={inputClass}
                inputMode="numeric"
                value={input.sessionAWords}
                aria-label="Session A words"
                onChange={(e) => set({ sessionAWords: e.target.value })}
              />
            </FieldShell>
            <div className="flex gap-1">
              <FieldShell error={errors.sessionATime}>
                <input
                  className={inputClass}
                  inputMode="decimal"
                  value={input.sessionATime}
                  aria-label="Session A time"
                  onChange={(e) => set({ sessionATime: e.target.value })}
                />
              </FieldShell>
              <select
                className={`${selectClass} w-24 shrink-0`}
                value={input.sessionAUnit}
                onChange={(e) =>
                  set({ sessionAUnit: e.target.value as TimeUnit })
                }
              >
                {(Object.keys(TIME_UNIT_LABELS) as TimeUnit[]).map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>
            <FieldShell error={errors.sessionAErrors}>
              <input
                className={inputClass}
                inputMode="numeric"
                value={input.sessionAErrors}
                aria-label="Session A errors"
                onChange={(e) => set({ sessionAErrors: e.target.value })}
              />
            </FieldShell>
          </div>
          <p className="mb-2 text-xs font-medium text-muted-foreground">
            Session B
          </p>
          <div className="grid gap-2 sm:grid-cols-3">
            <FieldShell error={errors.sessionBWords}>
              <input
                className={inputClass}
                inputMode="numeric"
                value={input.sessionBWords}
                aria-label="Session B words"
                onChange={(e) => set({ sessionBWords: e.target.value })}
              />
            </FieldShell>
            <div className="flex gap-1">
              <FieldShell error={errors.sessionBTime}>
                <input
                  className={inputClass}
                  inputMode="decimal"
                  value={input.sessionBTime}
                  aria-label="Session B time"
                  onChange={(e) => set({ sessionBTime: e.target.value })}
                />
              </FieldShell>
              <select
                className={`${selectClass} w-24 shrink-0`}
                value={input.sessionBUnit}
                onChange={(e) =>
                  set({ sessionBUnit: e.target.value as TimeUnit })
                }
              >
                {(Object.keys(TIME_UNIT_LABELS) as TimeUnit[]).map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>
            <FieldShell error={errors.sessionBErrors}>
              <input
                className={inputClass}
                inputMode="numeric"
                value={input.sessionBErrors}
                aria-label="Session B errors"
                onChange={(e) => set({ sessionBErrors: e.target.value })}
              />
            </FieldShell>
          </div>
        </div>
      ) : null}

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className={checkClass}
          checked={input.showProgress}
          onChange={(e) => set({ showProgress: e.target.checked })}
        />
        Practice progress chart (manual sessions)
      </label>
      {input.showProgress ? (
        <div className={`${sectionClass} space-y-3`}>
          {input.progressSessions.map((s, idx) => (
            <div key={s.id} className="grid gap-2 sm:grid-cols-4">
              <input
                className="h-11 rounded-lg border border-border px-3 text-sm"
                value={s.label}
                aria-label={`Session ${idx + 1} label`}
                onChange={(e) => {
                  const next = [...input.progressSessions];
                  next[idx] = { ...s, label: e.target.value };
                  set({ progressSessions: next });
                }}
              />
              <input
                className="h-11 rounded-lg border border-border px-3 text-sm tabular-nums"
                inputMode="numeric"
                placeholder="Words"
                value={s.words}
                onChange={(e) => {
                  const next = [...input.progressSessions];
                  next[idx] = { ...s, words: e.target.value };
                  set({ progressSessions: next });
                }}
              />
              <div className="flex gap-1">
                <input
                  className="h-11 w-full rounded-lg border border-border px-3 text-sm tabular-nums"
                  inputMode="decimal"
                  placeholder="Time"
                  value={s.timeValue}
                  onChange={(e) => {
                    const next = [...input.progressSessions];
                    next[idx] = { ...s, timeValue: e.target.value };
                    set({ progressSessions: next });
                  }}
                />
                <select
                  className="h-11 w-20 rounded-lg border border-border text-xs"
                  value={s.timeUnit}
                  onChange={(e) => {
                    const next = [...input.progressSessions];
                    next[idx] = {
                      ...s,
                      timeUnit: e.target.value as TimeUnit,
                    };
                    set({ progressSessions: next });
                  }}
                >
                  {(Object.keys(TIME_UNIT_LABELS) as TimeUnit[]).map((u) => (
                    <option key={u} value={u}>
                      {u.slice(0, 3)}
                    </option>
                  ))}
                </select>
              </div>
              <input
                className="h-11 rounded-lg border border-border px-3 text-sm tabular-nums"
                inputMode="numeric"
                placeholder="Errors"
                value={s.errors}
                onChange={(e) => {
                  const next = [...input.progressSessions];
                  next[idx] = { ...s, errors: e.target.value };
                  set({ progressSessions: next });
                }}
              />
            </div>
          ))}
          <button
            type="button"
            className="text-xs font-semibold text-accent underline"
            onClick={() =>
              set({
                progressSessions: [
                  ...input.progressSessions,
                  createEmptyProgressSession(
                    input.progressSessions.length + 1
                  ),
                ],
              })
            }
          >
            Add session
          </button>
        </div>
      ) : null}
    </div>
  );
}
