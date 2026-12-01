'use client';

import { buildChartPoints, EXCHANGE_KNOTS, PHOTO_KNOTS } from './calculation';
import type {
  AgeUnit,
  BiliUnit,
  GestationBand,
  GraphMode,
  NewbornBiliFieldErrors,
  NewbornBiliInput,
  NewbornBiliResult,
  RiskPresence,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const inputClass =
  'h-11 w-full min-w-0 rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const selectClass =
  'h-11 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const resultBox =
  'flex min-h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-2 text-sm tabular-nums text-accent';

interface FormProps {
  input: NewbornBiliInput;
  errors: NewbornBiliFieldErrors;
  result: NewbornBiliResult | null;
  unavailableReason: string | null;
  onChange: (input: NewbornBiliInput) => void;
}

function ThresholdChart({
  mode,
  ageHours,
}: {
  mode: GraphMode;
  ageHours: number;
}) {
  if (mode === 'none') return null;
  const knots =
    mode === 'phototherapy'
      ? buildChartPoints(PHOTO_KNOTS)
      : buildChartPoints(EXCHANGE_KNOTS);
  const w = 320;
  const h = 160;
  const pad = 12;
  const maxX = 168;
  const maxY = Math.max(...knots.map((p) => Math.max(p.lower, p.medium, p.higher)), 1);
  const x = (age: number) => pad + (age / maxX) * (w - 2 * pad);
  const y = (v: number) => h - pad - (v / maxY) * (h - 2 * pad);
  const path = (key: 'lower' | 'medium' | 'higher') =>
    knots.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(p.ageHours)},${y(p[key])}`).join(' ');

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="mt-2 w-full rounded-lg border border-border bg-white"
      role="img"
      aria-label={`${mode} threshold curves`}
    >
      <path d={path('lower')} fill="none" stroke="#3b82f6" strokeWidth="2" />
      <path d={path('medium')} fill="none" stroke="#ef4444" strokeWidth="2" />
      <path d={path('higher')} fill="none" stroke="#f97316" strokeWidth="2" />
      <line
        x1={x(ageHours)}
        x2={x(ageHours)}
        y1={pad}
        y2={h - pad}
        stroke="#94a3b8"
        strokeDasharray="4 3"
      />
    </svg>
  );
}

export function NewbornHyperbilirubinemiaForm({
  input,
  errors,
  result,
  unavailableReason,
  onChange,
}: FormProps) {
  const set = (patch: Partial<NewbornBiliInput>) =>
    onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Historical AAP 2004 thresholds (Biligram digitization). Not AAP 2022 —
        do not mix editions.
      </p>

      <section className={sectionClass} aria-label="Assessment">
        <div>
          <label className={labelClass} htmlFor="bili-age">
            Infant age
          </label>
          <div className="flex gap-2">
            <input
              id="bili-age"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className={inputClass}
              value={input.ageRaw}
              onChange={(e) => set({ ageRaw: e.target.value })}
            />
            <select
              aria-label="Age unit"
              className={selectClass}
              value={input.ageUnit}
              onChange={(e) => set({ ageUnit: e.target.value as AgeUnit })}
            >
              <option value="hrs">hrs</option>
              <option value="days">days</option>
            </select>
          </div>
          {errors.ageRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.ageRaw}</p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="bili-tsb">
            Total serum bilirubin (TSB)
          </label>
          <div className="flex gap-2">
            <input
              id="bili-tsb"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className={inputClass}
              value={input.tsbRaw}
              onChange={(e) => set({ tsbRaw: e.target.value })}
            />
            <select
              aria-label="Bilirubin unit"
              className={selectClass}
              value={input.biliUnit}
              onChange={(e) => set({ biliUnit: e.target.value as BiliUnit })}
            >
              <option value="mg/dL">mg/dL</option>
              <option value="umol/L">µmol/L</option>
            </select>
          </div>
          {errors.tsbRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.tsbRaw}</p>
          ) : null}
        </div>
      </section>

      <section className={sectionClass} aria-label="Treatment thresholds">
        <fieldset>
          <legend className={labelClass}>Weeks of gestation</legend>
          <div className="space-y-2 text-sm">
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="bili-ga"
                className="h-4 w-4 accent-primary"
                checked={input.gestation === 'nearTerm'}
                onChange={() => set({ gestation: 'nearTerm' as GestationBand })}
              />
              35 – 37 6/7 (near term)
            </label>
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="bili-ga"
                className="h-4 w-4 accent-primary"
                checked={input.gestation === 'fullTerm'}
                onChange={() => set({ gestation: 'fullTerm' })}
              />
              38 or more (full term)
            </label>
          </div>
        </fieldset>

        <fieldset>
          <legend className={labelClass}>Risk factors</legend>
          <div className="flex flex-wrap gap-4 text-sm">
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="bili-risk"
                className="h-4 w-4 accent-primary"
                checked={input.riskFactors === 'present'}
                onChange={() => set({ riskFactors: 'present' as RiskPresence })}
              />
              Present
            </label>
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="bili-risk"
                className="h-4 w-4 accent-primary"
                checked={input.riskFactors === 'absent'}
                onChange={() => set({ riskFactors: 'absent' })}
              />
              Absent
            </label>
          </div>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-muted-foreground">
            <li>Isoimmune hemolytic disease or G6PD deficiency</li>
            <li>Asphyxia or marked lethargy</li>
            <li>Temperature instability, sepsis, or acidosis</li>
            <li>Albumin &lt; 3.0 g/dL (if measured)</li>
          </ul>
        </fieldset>

        <div>
          <p className={labelClass}>Phototherapy threshold</p>
          <div className={resultBox} aria-live="polite">
            {unavailableReason
              ? '—'
              : result
                ? `${result.phototherapyMgDl} mg/dL`
                : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Exchange transfusion threshold</p>
          <div className={resultBox} aria-live="polite">
            {unavailableReason
              ? '—'
              : result
                ? `${result.exchangeMgDl} mg/dL`
                : '—'}
          </div>
        </div>

        {result?.photoComparison ? (
          <p className="text-xs text-muted-foreground">{result.photoComparison}</p>
        ) : null}
        {result?.exchangeComparison ? (
          <p className="text-xs text-muted-foreground">
            {result.exchangeComparison}
          </p>
        ) : null}
        {unavailableReason ? (
          <p className="text-xs text-destructive">{unavailableReason}</p>
        ) : null}

        <fieldset>
          <legend className={labelClass}>Show</legend>
          <div className="flex flex-wrap gap-3 text-sm">
            {(
              [
                ['none', 'None'],
                ['phototherapy', 'Phototherapy thresholds'],
                ['exchange', 'Exchange transfusion thresholds'],
              ] as const
            ).map(([value, label]) => (
              <label
                key={value}
                className="inline-flex cursor-pointer items-center gap-2"
              >
                <input
                  type="radio"
                  name="bili-graph"
                  className="h-4 w-4 accent-primary"
                  checked={input.graphMode === value}
                  onChange={() => set({ graphMode: value as GraphMode })}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        {result ? (
          <ThresholdChart mode={input.graphMode} ageHours={result.ageHours} />
        ) : null}

        {result ? (
          <>
            <p className="text-xs text-muted-foreground">
              Risk tier: {result.riskTier} · {result.editionNote}
            </p>
            <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
          </>
        ) : null}
      </section>
    </form>
  );
}
