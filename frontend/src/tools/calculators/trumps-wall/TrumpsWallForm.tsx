'use client';

import type { TrumpsWallResult } from './calculation';
import type { TrumpsWallFieldErrors, TrumpsWallInput } from './types';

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
  'flex h-11 items-center justify-between gap-2 rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: TrumpsWallInput;
  errors: TrumpsWallFieldErrors;
  result: TrumpsWallResult | null;
  onChange: (input: TrumpsWallInput) => void;
}

function Field({
  id,
  label,
  unit,
  value,
  error,
  onChange,
}: {
  id: string;
  label: string;
  unit: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={`tw-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`tw-${id}`}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="off"
        />
        <span className={unitClass}>{unit}</span>
      </div>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

function money(n: number | undefined): string {
  if (n == null || !Number.isFinite(n)) return '—';
  return n.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  });
}

function Read({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className={labelClass}>{label}</p>
      <div className={readClass}>
        <span className="truncate">{value}</span>
      </div>
    </div>
  );
}

const ALT_LABELS: { key: keyof TrumpsWallResult['alternatives']; label: string }[] =
  [
    { key: 'mealsHomeless', label: 'Meals for homeless' },
    { key: 'schoolsAngola', label: 'Schools in Angola' },
    { key: 'cleanWaterPerson', label: 'Clean drinking water (people)' },
    { key: 'hivPatients', label: 'HIV patients treated' },
    { key: 'kidsAfricaSchool', label: 'Kids sent to schools in Africa' },
    { key: 'collegeTuition', label: 'College tuition fees paid' },
    { key: 'kidsRaisedUs', label: 'Kids raised in the US' },
    { key: 'peopleInsuredUs', label: 'People insured in the US' },
    { key: 'treesPlanted', label: 'Trees planted' },
    { key: 'chromebooks', label: 'Chromebooks for schools' },
    { key: 'hospitalBedsUs', label: 'Hospital beds in the US' },
    { key: 'hospitalBedsIndia', label: 'Hospital beds in India' },
    { key: 'summerOlympics', label: 'Summer Olympics' },
    { key: 'veteransCared', label: 'Veterans cared for' },
    { key: 'waffleIrons', label: 'Palmer waffle irons' },
    { key: 'marsRovers', label: 'Mars Curiosity rover missions' },
    { key: 'legoBricks', label: 'Lego bricks' },
  ];

export function TrumpsWallForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<TrumpsWallInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Historical illustrative Omni model (USD). Not current verified pricing.
      </p>

      <div className={sectionClass}>
        <Field
          id="L"
          label="Length"
          unit="mi"
          value={input.lengthMi}
          error={errors.lengthMi}
          onChange={(lengthMi) => set({ lengthMi })}
        />
        <Field
          id="H"
          label="Height"
          unit="ft"
          value={input.heightFt}
          error={errors.heightFt}
          onChange={(heightFt) => set({ heightFt })}
        />
        <Read
          label="Total project cost"
          value={money(result?.totalProjectCostUsd)}
        />
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-border"
            checked={input.showDetails}
            onChange={(e) => set({ showDetails: e.target.checked })}
          />
          Show design details and cost breakdowns
        </label>
      </div>

      {input.showDetails ? (
        <>
          <div className={sectionClass}>
            <p className="text-[13px] font-semibold text-accent">Manufacturing</p>
            <Field
              id="price"
              label="Price of pre-cast reinforced concrete"
              unit="USD/yd³"
              value={input.concretePricePerYd3}
              error={errors.concretePricePerYd3}
              onChange={(concretePricePerYd3) => set({ concretePricePerYd3 })}
            />
            <Read
              label="Total concrete"
              value={
                result
                  ? `${result.totalConcreteYd3.toLocaleString('en-US')} cu yd`
                  : '—'
              }
            />
            <Read
              label="Manufacturing cost"
              value={money(result?.manufacturingCostUsd)}
            />
          </div>
          <div className={sectionClass}>
            <p className="text-[13px] font-semibold text-accent">Transportation</p>
            <Field
              id="dist"
              label="Average distance"
              unit="mi"
              value={input.avgDistanceMi}
              error={errors.avgDistanceMi}
              onChange={(avgDistanceMi) => set({ avgDistanceMi })}
            />
            <Field
              id="fp"
              label="Freight price"
              unit="USD/mi"
              value={input.freightPricePerMi}
              error={errors.freightPricePerMi}
              onChange={(freightPricePerMi) => set({ freightPricePerMi })}
            />
            <Read
              label="Transportation cost"
              value={money(result?.transportationCostUsd)}
            />
          </div>
          <div className={sectionClass}>
            <p className="text-[13px] font-semibold text-accent">Assembly</p>
            <Field
              id="asm"
              label="Assembly cost per element"
              unit="USD"
              value={input.assemblyPerElementUsd}
              error={errors.assemblyPerElementUsd}
              onChange={(assemblyPerElementUsd) =>
                set({ assemblyPerElementUsd })
              }
            />
            <Read
              label="Total assembly cost"
              value={money(result?.totalAssemblyCostUsd)}
            />
          </div>
        </>
      ) : null}

      <div className={sectionClass}>
        <p className="text-[13px] font-semibold text-accent">Running costs</p>
        <Field
          id="life"
          label="Project lifetime"
          unit="years"
          value={input.projectLifetimeYears}
          error={errors.projectLifetimeYears}
          onChange={(projectLifetimeYears) => set({ projectLifetimeYears })}
        />
        <Field
          id="guards"
          label="Placement of guards"
          unit="/mi"
          value={input.guardsPerMile}
          error={errors.guardsPerMile}
          onChange={(guardsPerMile) => set({ guardsPerMile })}
        />
        {input.showDetails ? (
          <Field
            id="maint"
            label="Annual maintenance rate"
            unit="% of construction"
            value={input.maintenanceRatePercent}
            error={errors.maintenanceRatePercent}
            onChange={(maintenanceRatePercent) =>
              set({ maintenanceRatePercent })
            }
          />
        ) : null}
        <Read
          label="Total cost of guards"
          value={money(result?.totalGuardsCostUsd)}
        />
        <Read
          label="Total maintenance cost"
          value={money(result?.totalMaintenanceCostUsd)}
        />
      </div>

      {result ? (
        <div className={sectionClass}>
          <p className="text-[13px] font-semibold text-accent">
            How we could use the money instead
          </p>
          {ALT_LABELS.map(({ key, label }) => (
            <Read
              key={key}
              label={label}
              value={Math.round(result.alternatives[key]).toLocaleString('en-US')}
            />
          ))}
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
