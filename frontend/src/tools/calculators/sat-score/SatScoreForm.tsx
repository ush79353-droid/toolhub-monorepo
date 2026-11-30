'use client';

import {
  EXAMPLE_PRESETS,
  ROUTE_LABELS,
  type AdaptiveRoute,
  type CalculatorMode,
  type SatScoreFieldErrors,
  type SatScoreInput,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';

interface Props {
  input: SatScoreInput;
  errors: SatScoreFieldErrors;
  onChange: (next: SatScoreInput) => void;
}

export function SatScoreForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<SatScoreInput>) =>
    onChange({ ...input, ...patch });

  const setMode = (mode: CalculatorMode) => set({ mode });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Independent practice helper — not affiliated with or endorsed by College
        Board. SAT® is a trademark of College Board.
      </p>

      <div>
        <p className="mb-2 text-xs font-medium text-muted-foreground">
          Examples
        </p>
        <div className="flex flex-wrap gap-2">
          {EXAMPLE_PRESETS.map((ex) => (
            <button
              key={ex.id}
              type="button"
              className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-accent hover:bg-muted/20"
              onClick={() =>
                set({
                  mode: ex.mode,
                  rwModule1: ex.rwModule1,
                  rwModule2: ex.rwModule2,
                  mathModule1: ex.mathModule1,
                  mathModule2: ex.mathModule2,
                  officialRw: ex.officialRw,
                  officialMath: ex.officialMath,
                  rwRoute: 'unknown',
                  mathRoute: 'unknown',
                })
              }
            >
              {ex.label}
            </button>
          ))}
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Calculation mode"
        className="grid grid-cols-2 gap-2"
      >
        {(
          [
            ['practice', 'Practice score estimate'],
            ['official', 'Official score total'],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={input.mode === value}
            className={`h-11 rounded-lg border text-sm font-medium ${
              input.mode === value
                ? 'border-accent bg-accent text-white'
                : 'border-border bg-white text-accent hover:bg-muted/20'
            }`}
            onClick={() => setMode(value)}
          >
            {label}
          </button>
        ))}
      </div>

      {input.mode === 'practice' ? (
        <>
          <div className={sectionClass}>
            <h3 className="text-sm font-semibold text-accent">
              Reading and Writing
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Two modules × 27 questions (54 total). Enter correct counts only.
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="sat-rw1">
                  Module 1 (0–27)
                </label>
                <input
                  id="sat-rw1"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={27}
                  step={1}
                  className={`${inputClass} ${errors.rwModule1 ? 'border-rose-400' : ''}`}
                  value={input.rwModule1}
                  onChange={(e) => set({ rwModule1: e.target.value })}
                />
                {errors.rwModule1 ? (
                  <p className="mt-1 text-xs text-rose-600" role="alert">
                    {errors.rwModule1}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="sat-rw2">
                  Module 2 (0–27)
                </label>
                <input
                  id="sat-rw2"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={27}
                  step={1}
                  className={`${inputClass} ${errors.rwModule2 ? 'border-rose-400' : ''}`}
                  value={input.rwModule2}
                  onChange={(e) => set({ rwModule2: e.target.value })}
                />
                {errors.rwModule2 ? (
                  <p className="mt-1 text-xs text-rose-600" role="alert">
                    {errors.rwModule2}
                  </p>
                ) : null}
              </div>
            </div>
          </div>

          <div className={sectionClass}>
            <h3 className="text-sm font-semibold text-accent">Math</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Two modules × 22 questions (44 total). Enter correct counts only.
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="sat-m1">
                  Module 1 (0–22)
                </label>
                <input
                  id="sat-m1"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={22}
                  step={1}
                  className={`${inputClass} ${errors.mathModule1 ? 'border-rose-400' : ''}`}
                  value={input.mathModule1}
                  onChange={(e) => set({ mathModule1: e.target.value })}
                />
                {errors.mathModule1 ? (
                  <p className="mt-1 text-xs text-rose-600" role="alert">
                    {errors.mathModule1}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="sat-m2">
                  Module 2 (0–22)
                </label>
                <input
                  id="sat-m2"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={22}
                  step={1}
                  className={`${inputClass} ${errors.mathModule2 ? 'border-rose-400' : ''}`}
                  value={input.mathModule2}
                  onChange={(e) => set({ mathModule2: e.target.value })}
                />
                {errors.mathModule2 ? (
                  <p className="mt-1 text-xs text-rose-600" role="alert">
                    {errors.mathModule2}
                  </p>
                ) : null}
              </div>
            </div>
          </div>

          <details className={sectionClass}>
            <summary className="cursor-pointer text-sm font-semibold text-accent">
              Digital SAT adaptive scoring (optional)
            </summary>
            <p className="mt-2 text-xs text-muted-foreground">
              Module 2 difficulty depends on Module 1 performance. We do not
              invent routing thresholds. Route choice does not produce a scaled
              estimate here—raw stats stay the source of truth.
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="sat-rw-route">
                  Reading & Writing Module 2 route
                </label>
                <select
                  id="sat-rw-route"
                  className={inputClass}
                  value={input.rwRoute}
                  onChange={(e) =>
                    set({ rwRoute: e.target.value as AdaptiveRoute })
                  }
                >
                  {(Object.keys(ROUTE_LABELS) as AdaptiveRoute[]).map((k) => (
                    <option key={k} value={k}>
                      {ROUTE_LABELS[k]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClass} htmlFor="sat-math-route">
                  Math Module 2 route
                </label>
                <select
                  id="sat-math-route"
                  className={inputClass}
                  value={input.mathRoute}
                  onChange={(e) =>
                    set({ mathRoute: e.target.value as AdaptiveRoute })
                  }
                >
                  {(Object.keys(ROUTE_LABELS) as AdaptiveRoute[]).map((k) => (
                    <option key={k} value={k}>
                      {ROUTE_LABELS[k]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </details>
        </>
      ) : (
        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">
            Official section scores
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Enter scores from your College Board report (200–800, steps of 10).
            Total is the exact sum.
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="sat-off-rw">
                Reading and Writing (200–800)
              </label>
              <input
                id="sat-off-rw"
                type="number"
                inputMode="numeric"
                min={200}
                max={800}
                step={10}
                className={`${inputClass} ${errors.officialRw ? 'border-rose-400' : ''}`}
                value={input.officialRw}
                onChange={(e) => set({ officialRw: e.target.value })}
              />
              {errors.officialRw ? (
                <p className="mt-1 text-xs text-rose-600" role="alert">
                  {errors.officialRw}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="sat-off-math">
                Math (200–800)
              </label>
              <input
                id="sat-off-math"
                type="number"
                inputMode="numeric"
                min={200}
                max={800}
                step={10}
                className={`${inputClass} ${errors.officialMath ? 'border-rose-400' : ''}`}
                value={input.officialMath}
                onChange={(e) => set({ officialMath: e.target.value })}
              />
              {errors.officialMath ? (
                <p className="mt-1 text-xs text-rose-600" role="alert">
                  {errors.officialMath}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      )}

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
