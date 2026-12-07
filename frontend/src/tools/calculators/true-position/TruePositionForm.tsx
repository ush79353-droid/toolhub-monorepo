'use client';

import type {
  FeatureType,
  MaterialCondition,
  TruePositionFieldErrors,
  TruePositionInput,
  TruePositionResult,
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
  input: TruePositionInput;
  errors: TruePositionFieldErrors;
  result: TruePositionResult | null;
  onChange: (input: TruePositionInput) => void;
}

function Field({
  id,
  label,
  value,
  error,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={`tp-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`tp-${id}`}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="off"
        />
        <span className={unitClass}>mm</span>
      </div>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

function Read({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className={labelClass}>{label}</p>
      <div className={readClass}>
        <span>{value}</span>
        <span className="text-xs text-muted-foreground">mm</span>
      </div>
    </div>
  );
}

export function TruePositionForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<TruePositionInput>) =>
    onChange({ ...input, ...patch });
  const needsSize = input.materialCondition !== 'RFS';

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <p className="text-[13px] font-semibold text-accent">
          Feature control frame
        </p>
        <Field
          id="pt"
          label="Position tolerance (diametrical)"
          value={input.positionToleranceMm}
          error={errors.positionToleranceMm}
          onChange={(positionToleranceMm) => set({ positionToleranceMm })}
        />
        <fieldset>
          <legend className={labelClass}>Material condition</legend>
          <div className="flex flex-wrap gap-3 text-sm text-accent">
            {(['RFS', 'MMC', 'LMC'] as const).map((m) => (
              <label key={m} className="flex items-center gap-1.5">
                <input
                  type="radio"
                  name="mat"
                  checked={input.materialCondition === m}
                  onChange={() =>
                    set({ materialCondition: m as MaterialCondition })
                  }
                />
                {m}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      {needsSize ? (
        <div className={sectionClass}>
          <p className="text-[13px] font-semibold text-accent">Feature size</p>
          <fieldset>
            <legend className={labelClass}>Feature type</legend>
            <div className="flex flex-wrap gap-3 text-sm text-accent">
              {([
                ['bore', 'Bore'],
                ['shaft', 'Shaft'],
              ] as const).map(([v, label]) => (
                <label key={v} className="flex items-center gap-1.5">
                  <input
                    type="radio"
                    name="feat"
                    checked={input.featureType === v}
                    onChange={() => set({ featureType: v as FeatureType })}
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
          <Field
            id="fd"
            label={
              input.featureType === 'bore' ? 'Bore diameter' : 'Shaft diameter'
            }
            value={input.featureDiameterMm}
            error={errors.featureDiameterMm}
            onChange={(featureDiameterMm) => set({ featureDiameterMm })}
          />
          <Field
            id="tp"
            label="Tolerance (+)"
            value={input.tolPlusMm}
            error={errors.tolPlusMm}
            onChange={(tolPlusMm) => set({ tolPlusMm })}
          />
          <Field
            id="tm"
            label="Tolerance (−)"
            value={input.tolMinusMm}
            error={errors.tolMinusMm}
            onChange={(tolMinusMm) => set({ tolMinusMm })}
          />
        </div>
      ) : null}

      <div className={sectionClass}>
        <p className="text-[13px] font-semibold text-accent">True position</p>
        <p className="text-xs text-muted-foreground">
          Basic dimensions from secondary datum B and tertiary datum C.
        </p>
        <Field
          id="tb"
          label="Distance from datum B"
          value={input.trueBMm}
          error={errors.trueBMm}
          onChange={(trueBMm) => set({ trueBMm })}
        />
        <Field
          id="tc"
          label="Distance from datum C"
          value={input.trueCMm}
          error={errors.trueCMm}
          onChange={(trueCMm) => set({ trueCMm })}
        />
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-semibold text-accent">
          Measured dimensions
        </p>
        <Field
          id="mb"
          label="Distance from datum B"
          value={input.measuredBMm}
          error={errors.measuredBMm}
          onChange={(measuredBMm) => set({ measuredBMm })}
        />
        <Field
          id="mc"
          label="Distance from datum C"
          value={input.measuredCMm}
          error={errors.measuredCMm}
          onChange={(measuredCMm) => set({ measuredCMm })}
        />
        {needsSize ? (
          <Field
            id="mf"
            label={
              input.featureType === 'bore'
                ? 'Measured bore diameter'
                : 'Measured shaft diameter'
            }
            value={input.measuredFeatureMm}
            error={errors.measuredFeatureMm}
            onChange={(measuredFeatureMm) => set({ measuredFeatureMm })}
          />
        ) : null}
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-semibold text-accent">
          Position offset summary
        </p>
        <Read
          label="Offset from datum B"
          value={result ? result.offsetBMm.toFixed(4) : '—'}
        />
        <Read
          label="Offset from datum C"
          value={result ? result.offsetCMm.toFixed(4) : '—'}
        />
        <Read
          label="Position variation"
          value={result ? result.positionVariationMm.toFixed(4) : '—'}
        />
        <Read
          label="Drawing position tolerance"
          value={result ? result.drawingToleranceMm.toFixed(4) : '—'}
        />
        <Read
          label="Bonus tolerance due to MMC/LMC"
          value={result ? result.bonusToleranceMm.toFixed(4) : '—'}
        />
        <Read
          label="Total tolerance"
          value={result ? result.totalToleranceMm.toFixed(4) : '—'}
        />
        <Read
          label="Tolerance excess"
          value={result ? result.toleranceExcessMm.toFixed(4) : '—'}
        />
      </div>

      {result ? (
        <p
          className={`text-xs ${result.passes ? 'text-emerald-700' : 'text-rose-600'}`}
        >
          {result.interpretation}
        </p>
      ) : null}
      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
