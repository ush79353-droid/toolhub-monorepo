'use client';

import {
  EXTERNAL_MAJOR_GRADES,
  EXTERNAL_PITCH_GRADES,
  INTERNAL_MINOR_GRADES,
  INTERNAL_PITCH_GRADES,
  PITCH_OPTIONS_MM,
  type ExternalPosition,
  type InternalPosition,
  type ThreadFieldErrors,
  type ThreadInput,
  type ThreadMode,
  type ThreadResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center justify-between rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: ThreadInput;
  errors: ThreadFieldErrors;
  result: ThreadResult | null;
  onChange: (input: ThreadInput) => void;
}

function Read({
  label,
  value,
  unit = 'mm',
}: {
  label: string;
  value: string;
  unit?: string;
}) {
  return (
    <div>
      <p className={labelClass}>{label}</p>
      <div className={readClass}>
        <span>{value}</span>
        <span className="text-xs text-muted-foreground">{unit}</span>
      </div>
    </div>
  );
}

function fmt(n: number | null | undefined): string {
  if (n == null || !Number.isFinite(n)) return '—';
  return n.toFixed(4);
}

export function ThreadForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<ThreadInput>) =>
    onChange({ ...input, ...patch });
  const needExt = input.mode === 'external' || input.mode === 'both';
  const needInt = input.mode === 'internal' || input.mode === 'both';

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <label className={labelClass} htmlFor="th-mode">
          Dimensions to calculate
        </label>
        <div className={shellClass}>
          <select
            id="th-mode"
            className={`${inputClass} appearance-none`}
            value={input.mode}
            onChange={(e) => set({ mode: e.target.value as ThreadMode })}
          >
            <option value="external">External thread dimensions</option>
            <option value="internal">Internal thread dimensions</option>
            <option value="both">External &amp; internal thread dimensions</option>
          </select>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-semibold text-accent">Basic dimensions</p>
        <div>
          <label className={labelClass} htmlFor="th-pitch">
            Thread pitch
          </label>
          <div className={shellClass}>
            <select
              id="th-pitch"
              className={`${inputClass} appearance-none`}
              value={input.pitchMm}
              onChange={(e) => set({ pitchMm: e.target.value })}
            >
              {PITCH_OPTIONS_MM.map((p) => (
                <option key={p} value={String(p)}>
                  {p.toFixed(2).replace(/\.?0+$/, '') === String(p)
                    ? p
                    : p}{' '}
                  mm
                </option>
              ))}
            </select>
          </div>
          {errors.pitchMm ? (
            <p className="mt-1 text-xs text-rose-600">{errors.pitchMm}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="th-d">
            Basic major diameter
          </label>
          <div className={shellClass}>
            <input
              id="th-d"
              className={inputClass}
              inputMode="decimal"
              value={input.majorDiameterMm}
              onChange={(e) => set({ majorDiameterMm: e.target.value })}
              autoComplete="off"
            />
            <span className={unitClass}>mm</span>
          </div>
          {errors.majorDiameterMm ? (
            <p className="mt-1 text-xs text-rose-600">{errors.majorDiameterMm}</p>
          ) : null}
        </div>
        <Read label="Basic pitch diameter" value={fmt(result?.d2)} />
        <Read label="Basic minor diameter" value={fmt(result?.d1)} />
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-semibold text-accent">
          Tolerance class details
        </p>
        {needExt ? (
          <>
            <div>
              <label className={labelClass} htmlFor="th-epg">
                External pitch diameter tolerance grade
              </label>
              <div className={shellClass}>
                <select
                  id="th-epg"
                  className={`${inputClass} appearance-none`}
                  value={input.extPitchGrade}
                  onChange={(e) => set({ extPitchGrade: e.target.value })}
                >
                  {EXTERNAL_PITCH_GRADES.map((g) => (
                    <option key={g} value={String(g)}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
              {errors.extPitchGrade ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.extPitchGrade}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="th-emg">
                External major diameter tolerance grade
              </label>
              <div className={shellClass}>
                <select
                  id="th-emg"
                  className={`${inputClass} appearance-none`}
                  value={input.extMajorGrade}
                  onChange={(e) => set({ extMajorGrade: e.target.value })}
                >
                  {EXTERNAL_MAJOR_GRADES.map((g) => (
                    <option key={g} value={String(g)}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
              {errors.extMajorGrade ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.extMajorGrade}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="th-epos">
                External tolerance position
              </label>
              <div className={shellClass}>
                <select
                  id="th-epos"
                  className={`${inputClass} appearance-none`}
                  value={input.extPosition}
                  onChange={(e) =>
                    set({ extPosition: e.target.value as ExternalPosition })
                  }
                >
                  {(['e', 'f', 'g', 'h'] as const).map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </>
        ) : null}
        {needInt ? (
          <>
            <div>
              <label className={labelClass} htmlFor="th-ipg">
                Internal pitch diameter tolerance grade
              </label>
              <div className={shellClass}>
                <select
                  id="th-ipg"
                  className={`${inputClass} appearance-none`}
                  value={input.intPitchGrade}
                  onChange={(e) => set({ intPitchGrade: e.target.value })}
                >
                  {INTERNAL_PITCH_GRADES.map((g) => (
                    <option key={g} value={String(g)}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
              {errors.intPitchGrade ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.intPitchGrade}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="th-img">
                Internal minor diameter tolerance grade
              </label>
              <div className={shellClass}>
                <select
                  id="th-img"
                  className={`${inputClass} appearance-none`}
                  value={input.intMinorGrade}
                  onChange={(e) => set({ intMinorGrade: e.target.value })}
                >
                  {INTERNAL_MINOR_GRADES.map((g) => (
                    <option key={g} value={String(g)}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
              {errors.intMinorGrade ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.intMinorGrade}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="th-ipos">
                Internal tolerance position
              </label>
              <div className={shellClass}>
                <select
                  id="th-ipos"
                  className={`${inputClass} appearance-none`}
                  value={input.intPosition}
                  onChange={(e) =>
                    set({ intPosition: e.target.value as InternalPosition })
                  }
                >
                  {(['G', 'H'] as const).map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </>
        ) : null}
      </div>

      <div className={sectionClass}>
        <button
          type="button"
          className="text-sm font-medium text-accent underline-offset-2 hover:underline"
          onClick={() => set({ showOther: !input.showOther })}
        >
          {input.showOther ? 'Hide' : 'Show'} other measurements
        </button>
        {input.showOther && result ? (
          <div className="space-y-2 pt-2">
            <Read label="Fundamental triangle height H" value={fmt(result.H)} />
            <Read label="Root radius Rₘᵢₙ" value={fmt(result.Rmin)} />
          </div>
        ) : null}
        <button
          type="button"
          className="text-sm font-medium text-accent underline-offset-2 hover:underline"
          onClick={() => set({ showTolerance: !input.showTolerance })}
        >
          {input.showTolerance ? 'Hide' : 'Show'} tolerance measurements
        </button>
        {input.showTolerance && result ? (
          <div className="space-y-2 pt-2">
            {result.es != null ? (
              <Read label="External es" value={fmt(result.es)} />
            ) : null}
            {result.EI != null ? (
              <Read label="Internal EI" value={fmt(result.EI)} />
            ) : null}
            {result.Td != null ? (
              <Read label="T_d" value={fmt(result.Td)} />
            ) : null}
            {result.Td2 != null ? (
              <Read label="T_d2" value={fmt(result.Td2)} />
            ) : null}
            {result.TD1 != null ? (
              <Read label="T_D1" value={fmt(result.TD1)} />
            ) : null}
            {result.TD2 != null ? (
              <Read label="T_D2" value={fmt(result.TD2)} />
            ) : null}
            {result.y != null ? (
              <Read label="y adjustment" value={fmt(result.y)} />
            ) : null}
            {result.z != null ? (
              <Read label="z adjustment" value={fmt(result.z)} />
            ) : null}
          </div>
        ) : null}
      </div>

      {result?.external ? (
        <div className={sectionClass}>
          <p className="text-[13px] font-semibold text-accent">
            External thread limits
          </p>
          <Read
            label="Maximum major diameter"
            value={fmt(result.external.majorMax)}
          />
          <Read
            label="Minimum major diameter"
            value={fmt(result.external.majorMin)}
          />
          <Read
            label="Maximum pitch diameter"
            value={fmt(result.external.pitchMax)}
          />
          <Read
            label="Minimum pitch diameter"
            value={fmt(result.external.pitchMin)}
          />
          <Read
            label="Maximum minor diameter"
            value={fmt(result.external.minorMax)}
          />
          <Read
            label="Minimum minor diameter"
            value={fmt(result.external.minorMin)}
          />
        </div>
      ) : null}

      {result?.internal ? (
        <div className={sectionClass}>
          <p className="text-[13px] font-semibold text-accent">
            Internal thread limits
          </p>
          <Read
            label="Minimum major diameter"
            value={fmt(result.internal.majorMin)}
          />
          <Read
            label="Maximum pitch diameter"
            value={fmt(result.internal.pitchMax)}
          />
          <Read
            label="Minimum pitch diameter"
            value={fmt(result.internal.pitchMin)}
          />
          <Read
            label="Maximum minor diameter"
            value={fmt(result.internal.minorMax)}
          />
          <Read
            label="Minimum minor diameter"
            value={fmt(result.internal.minorMin)}
          />
        </div>
      ) : null}

      {result ? (
        <p className="text-xs text-muted-foreground">{result.interpretation}</p>
      ) : null}
      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
