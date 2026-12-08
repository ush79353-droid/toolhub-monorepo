'use client';

import {
  formatLength,
  formatStairAngle,
} from './calculation';
import {
  BasicStairDiagram,
  ComprehensiveStairDiagram,
  MountDiagram,
} from './StairDiagrams';
import {
  EMPTY_RESULT_MESSAGE,
  GUIDANCE_NOTE,
  LENGTH_UNIT_LABEL,
  type HeadroomMode,
  type LengthUnit,
  type MountMode,
  type RiseMode,
  type RunMode,
  type StairFieldErrors,
  type StairInput,
  type StairPanel,
  type StairResult,
  type TreadMode,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const bannerClass =
  'rounded-lg border border-sky-200 bg-sky-50 px-3 py-2.5 text-xs leading-relaxed text-accent';
const btnPrimary =
  'inline-flex h-11 items-center justify-center rounded-lg bg-accent px-4 text-sm font-medium text-white hover:opacity-95';
const btnSecondary =
  'inline-flex h-11 items-center justify-center rounded-lg border border-border bg-white px-4 text-sm font-medium text-accent hover:bg-muted/40';
const selectInline =
  'h-11 shrink-0 border-l border-border bg-transparent px-2 text-xs text-muted-foreground outline-none';

interface Props {
  input: StairInput;
  errors: StairFieldErrors;
  result: StairResult | null;
  onChange: (next: StairInput) => void;
  onCalculate: () => void;
  onClear: () => void;
}

function LengthField({
  id,
  label,
  value,
  unit,
  error,
  onValue,
  onUnit,
  hint,
}: {
  id: string;
  label: string;
  value: string;
  unit: LengthUnit;
  error?: string;
  onValue: (v: string) => void;
  onUnit: (u: LengthUnit) => void;
  hint?: string;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={id}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onValue(e.target.value)}
          autoComplete="off"
        />
        <select
          className={selectInline}
          aria-label={`${label} unit`}
          value={unit}
          onChange={(e) => onUnit(e.target.value as LengthUnit)}
        >
          {(Object.keys(LENGTH_UNIT_LABEL) as LengthUnit[]).map((u) => (
            <option key={u} value={u}>
              {LENGTH_UNIT_LABEL[u]}
            </option>
          ))}
        </select>
      </div>
      {error ? (
        <p className="mt-1 text-xs text-destructive" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  );
}

function RadioRow<T extends string>({
  name,
  value,
  options,
  onChange,
}: {
  name: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-3" role="radiogroup" aria-label={name}>
      {options.map((opt) => (
        <label
          key={opt.value}
          className="inline-flex cursor-pointer items-center gap-2 text-sm text-accent"
        >
          <input
            type="radio"
            name={name}
            checked={value === opt.value}
            onChange={() => onChange(opt.value)}
          />
          {opt.label}
        </label>
      ))}
    </div>
  );
}

export function StairForm({
  input,
  errors,
  result,
  onChange,
  onCalculate,
  onClear,
}: Props) {
  const set = (patch: Partial<StairInput>) => onChange({ ...input, ...patch });
  const unit = result?.displayUnit ?? input.totalRiseUnit;

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>
      <div className={bannerClass} role="note">
        Tread count = risers − 1 (upper landing is the last walking surface).
        Basic mode auto-picks riser count near a ~7″ comfortable rise.
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            ['basic', 'Basic Version'],
            ['comprehensive', 'Comprehensive Version'],
          ] as const
        ).map(([panel, label]) => (
          <button
            key={panel}
            type="button"
            className={`h-10 rounded-lg border px-3 text-sm font-medium ${
              input.panel === panel
                ? 'border-accent bg-accent/10 text-accent'
                : 'border-border bg-white text-muted-foreground'
            }`}
            onClick={() => set({ panel: panel as StairPanel })}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]">
        <div className="space-y-3">
          <div className={sectionClass}>
            <h3 className="text-sm font-semibold text-accent">
              {input.panel === 'basic' ? 'Basic Version' : 'Comprehensive Version'}
            </h3>
            <div className="mt-3">
              <p className="mb-2 text-xs font-medium text-muted-foreground">
                Run mode
              </p>
              <RadioRow
                name="run-mode"
                value={input.runMode}
                options={[
                  { value: 'one-run', label: 'Use one run' },
                  { value: 'total-run', label: 'Use total run' },
                ]}
                onChange={(runMode: RunMode) => set({ runMode })}
              />
            </div>

            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {input.runMode === 'one-run' &&
              !(input.panel === 'comprehensive' && input.treadMode === 'has-tread') ? (
                <LengthField
                  id="one-run"
                  label="Run"
                  value={input.oneRun}
                  unit={input.oneRunUnit}
                  error={errors.oneRun}
                  onValue={(oneRun) => set({ oneRun })}
                  onUnit={(oneRunUnit) => set({ oneRunUnit })}
                  hint="Horizontal depth of one tread interval"
                />
              ) : null}
              {input.runMode === 'total-run' &&
              !(input.panel === 'comprehensive' && input.treadMode === 'has-tread') ? (
                <LengthField
                  id="total-run"
                  label="Total run"
                  value={input.totalRun}
                  unit={input.totalRunUnit}
                  error={errors.totalRun}
                  onValue={(totalRun) => set({ totalRun })}
                  onUnit={(totalRunUnit) => set({ totalRunUnit })}
                />
              ) : null}
              <LengthField
                id="total-rise"
                label="Total rise"
                value={input.totalRise}
                unit={input.totalRiseUnit}
                error={errors.totalRise}
                onValue={(totalRise) => set({ totalRise })}
                onUnit={(totalRiseUnit) => set({ totalRiseUnit })}
                hint="Full vertical height of the staircase"
              />
            </div>
          </div>

          {input.panel === 'comprehensive' ? (
            <>
              <div className={sectionClass}>
                <h3 className="text-sm font-semibold text-accent">Rise</h3>
                <div className="mt-2">
                  <RadioRow
                    name="rise-mode"
                    value={input.riseMode}
                    options={[
                      { value: 'fixed-rise', label: 'Fixed rise (step height)' },
                      { value: 'fixed-steps', label: 'Fixed number of steps' },
                    ]}
                    onChange={(riseMode: RiseMode) => set({ riseMode })}
                  />
                </div>
                <div className="mt-3">
                  {input.riseMode === 'fixed-rise' ? (
                    <LengthField
                      id="fixed-rise"
                      label="Rise (step height)"
                      value={input.fixedRise}
                      unit={input.fixedRiseUnit}
                      error={errors.fixedRise}
                      onValue={(fixedRise) => set({ fixedRise })}
                      onUnit={(fixedRiseUnit) => set({ fixedRiseUnit })}
                      hint="Target height; actual rise = total rise ÷ ceil(total/target)"
                    />
                  ) : (
                    <div>
                      <label className={labelClass} htmlFor="fixed-steps">
                        Number of steps (risers)
                      </label>
                      <input
                        id="fixed-steps"
                        className="h-11 w-full rounded-lg border border-border px-3 text-sm"
                        inputMode="numeric"
                        value={input.fixedSteps}
                        onChange={(e) => set({ fixedSteps: e.target.value })}
                      />
                      {errors.fixedSteps ? (
                        <p className="mt-1 text-xs text-destructive" role="alert">
                          {errors.fixedSteps}
                        </p>
                      ) : null}
                    </div>
                  )}
                </div>
              </div>

              <div className={sectionClass}>
                <h3 className="text-sm font-semibold text-accent">Tread</h3>
                <div className="mt-2">
                  <RadioRow
                    name="tread-mode"
                    value={input.treadMode}
                    options={[
                      { value: 'no-tread', label: 'No tread override' },
                      { value: 'has-tread', label: 'Has tread depth' },
                    ]}
                    onChange={(treadMode: TreadMode) => set({ treadMode })}
                  />
                </div>
                {input.treadMode === 'has-tread' ? (
                  <div className="mt-3">
                    <LengthField
                      id="tread-depth"
                      label="Tread depth"
                      value={input.treadDepth}
                      unit={input.treadDepthUnit}
                      error={errors.treadDepth}
                      onValue={(treadDepth) => set({ treadDepth })}
                      onUnit={(treadDepthUnit) => set({ treadDepthUnit })}
                      hint="Used as the horizontal run per tread interval"
                    />
                  </div>
                ) : null}
              </div>

              <div className={sectionClass}>
                <h3 className="text-sm font-semibold text-accent">Headroom</h3>
                <div className="mt-2">
                  <RadioRow
                    name="headroom-mode"
                    value={input.headroomMode}
                    options={[
                      { value: 'none', label: 'No headroom restriction' },
                      { value: 'restricted', label: 'Has headroom restriction' },
                    ]}
                    onChange={(headroomMode: HeadroomMode) =>
                      set({ headroomMode })
                    }
                  />
                </div>
                {input.headroomMode === 'restricted' ? (
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <LengthField
                      id="headroom"
                      label="Available headroom"
                      value={input.headroom}
                      unit={input.headroomUnit}
                      error={errors.headroom}
                      onValue={(headroom) => set({ headroom })}
                      onUnit={(headroomUnit) => set({ headroomUnit })}
                    />
                    <LengthField
                      id="floor-th"
                      label="Floor thickness"
                      value={input.floorThickness}
                      unit={input.floorThicknessUnit}
                      error={errors.floorThickness}
                      onValue={(floorThickness) => set({ floorThickness })}
                      onUnit={(floorThicknessUnit) =>
                        set({ floorThicknessUnit })
                      }
                      hint="Required for opening estimate"
                    />
                  </div>
                ) : null}
              </div>

              <div className={sectionClass}>
                <h3 className="text-sm font-semibold text-accent">Mount</h3>
                <div className="mt-2">
                  <RadioRow
                    name="mount-mode"
                    value={input.mountMode}
                    options={[
                      { value: 'standard', label: 'Standard stringer mount' },
                      { value: 'flush', label: 'Flush stringer mount' },
                    ]}
                    onChange={(mountMode: MountMode) => set({ mountMode })}
                  />
                </div>
                <MountDiagram mode={input.mountMode} />
              </div>
            </>
          ) : null}

          {errors.form ? (
            <p className="text-xs text-destructive" role="alert">
              {errors.form}
            </p>
          ) : null}

          <div className="flex flex-wrap gap-2">
            <button type="button" className={btnPrimary} onClick={onCalculate}>
              Calculate
            </button>
            <button type="button" className={btnSecondary} onClick={onClear}>
              Clear
            </button>
          </div>
        </div>

        <div className="space-y-3">
          <div className={sectionClass}>
            <p className="mb-2 text-[13px] font-medium text-accent">
              Stair geometry
            </p>
            {input.panel === 'basic' ? (
              <BasicStairDiagram result={result} />
            ) : (
              <ComprehensiveStairDiagram result={result} />
            )}
          </div>

          {result ? (
            <div className="space-y-3">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-4">
                <p className="text-xs font-medium uppercase tracking-wide text-emerald-900/70">
                  Stair angle · stringer
                </p>
                <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
                  {formatStairAngle(result.angleDegrees)}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Stringer {formatLength(result.stringerLengthMm, unit)}
                </p>
              </div>
              <dl className="grid grid-cols-2 gap-2 rounded-xl border border-border bg-white px-3 py-3 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-xs text-muted-foreground">Risers</dt>
                  <dd className="font-semibold tabular-nums">{result.riserCount}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Treads</dt>
                  <dd className="font-semibold tabular-nums">{result.treadCount}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Ind. rise</dt>
                  <dd className="font-semibold tabular-nums">
                    {formatLength(result.individualRiseMm, unit)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Ind. run</dt>
                  <dd className="font-semibold tabular-nums">
                    {formatLength(result.individualRunMm, unit)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Total rise</dt>
                  <dd className="font-semibold tabular-nums">
                    {formatLength(result.totalRiseMm, unit)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Total run</dt>
                  <dd className="font-semibold tabular-nums">
                    {formatLength(result.totalRunMm, unit)}
                  </dd>
                </div>
              </dl>
              {result.estimatedOpeningMm != null ? (
                <p className="text-sm text-accent">
                  Approx. stair opening:{' '}
                  <span className="font-semibold tabular-nums">
                    {formatLength(result.estimatedOpeningMm, unit)}
                  </span>
                </p>
              ) : null}
              {result.mountMode ? (
                <p className="text-xs text-muted-foreground capitalize">
                  Mount: {result.mountMode}
                </p>
              ) : null}
              <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-border bg-white px-3 py-3 font-mono text-[11px] text-accent">
                {result.formulaText}
              </pre>
              <p className="text-xs text-muted-foreground">
                {result.assumptionsNote}
              </p>
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">{EMPTY_RESULT_MESSAGE}</p>
          )}
        </div>
      </div>
    </div>
  );
}
