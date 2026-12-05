'use client';

import { formatDpmo, formatRate } from './calculation';
import {
  GUIDANCE_NOTE,
  type DpmoFieldErrors,
  type DpmoInput,
  type DpmoResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';

interface Props {
  input: DpmoInput;
  errors: DpmoFieldErrors;
  result: DpmoResult | null;
  onChange: (next: DpmoInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-border/50 py-1.5 text-sm last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="tabular-nums font-medium text-accent">{value}</span>
    </div>
  );
}

export function DpmoForm({ input, errors, result, onChange }: Props) {
  const patch = (partial: Partial<DpmoInput>) =>
    onChange({ ...input, ...partial });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Defect data</h3>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass} htmlFor="dpmo-def">
              Number of defects
            </label>
            <input
              id="dpmo-def"
              className={inputClass}
              value={input.defects}
              onChange={(e) => patch({ defects: e.target.value })}
              inputMode="numeric"
            />
            <p className="mt-1 text-xs text-muted-foreground">
              Total defects found (not the same as defective units).
            </p>
            <FieldError message={errors.defects} />
          </div>
          <div>
            <label className={labelClass} htmlFor="dpmo-units">
              Number of units
            </label>
            <input
              id="dpmo-units"
              className={inputClass}
              value={input.units}
              onChange={(e) => patch({ units: e.target.value })}
              inputMode="numeric"
            />
            <p className="mt-1 text-xs text-muted-foreground">
              Units inspected, manufactured, or tested.
            </p>
            <FieldError message={errors.units} />
          </div>
          <div>
            <label className={labelClass} htmlFor="dpmo-opp">
              # Defect opportunities
            </label>
            <input
              id="dpmo-opp"
              className={inputClass}
              value={input.opportunitiesPerUnit}
              onChange={(e) =>
                patch({ opportunitiesPerUnit: e.target.value })
              }
              inputMode="decimal"
            />
            <p className="mt-1 text-xs text-muted-foreground">
              Possible defect opportunities per unit.
            </p>
            <FieldError message={errors.opportunitiesPerUnit} />
          </div>
        </div>
      </div>

      {result ? (
        <>
          <div className={outClass}>
            <h3 className="text-sm font-semibold text-accent">DPMO</h3>
            <p className="mt-2 text-3xl font-semibold tabular-nums text-accent">
              {formatDpmo(result.dpmo)}
            </p>
            <p className="text-sm text-muted-foreground">DPMO</p>
            <div className="mt-3">
              <Stat label="Defects" value={String(result.defects)} />
              <Stat label="Units" value={String(result.units)} />
              <Stat
                label="Opportunities / unit"
                value={String(result.opportunitiesPerUnit)}
              />
              <Stat
                label="Total opportunities"
                value={String(result.totalOpportunities)}
              />
              <Stat label="DPO" value={formatRate(result.dpo)} />
              <Stat label="DPU" value={formatRate(result.dpu)} />
              <Stat
                label="Defect % (of opportunities)"
                value={`${result.defectPercentage.toFixed(4)}%`}
              />
              <Stat
                label="Defect-free opportunity %"
                value={`${result.defectFreePercentage.toFixed(4)}%`}
              />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Defect-free % is opportunities without defects—not necessarily
              100% defect-free units.
            </p>
          </div>

          <div className={sectionClass}>
            <h3 className="text-sm font-semibold text-accent">
              Defects per unit and million
            </h3>
            <div className="mt-3">
              <Stat label="DPU (defects ÷ units)" value={formatRate(result.dpu)} />
              <Stat
                label="DPMO (DPO × 1,000,000)"
                value={formatDpmo(result.defectsPerMillion)}
              />
              <Stat
                label="DPO (defects ÷ opportunities)"
                value={formatRate(result.dpo)}
              />
              <Stat
                label="Total opportunities"
                value={String(result.totalOpportunities)}
              />
            </div>
          </div>

          <div className={outClass}>
            <h3 className="text-sm font-semibold text-accent">
              Estimated sigma level (1.5σ shift)
            </h3>
            <p className="mt-2 text-2xl font-semibold tabular-nums text-accent">
              {result.sigmaLevel != null
                ? result.sigmaLevel.toFixed(2)
                : '—'}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              {result.sigmaNote}
            </p>
          </div>

          <div className={sectionClass}>
            <h3 className="text-sm font-semibold text-accent">
              Quality interpretation
            </h3>
            <p className="mt-2 text-sm font-medium text-accent">
              {result.qualityLabel}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {result.qualityExplanation}
            </p>
          </div>
        </>
      ) : null}
    </div>
  );
}
