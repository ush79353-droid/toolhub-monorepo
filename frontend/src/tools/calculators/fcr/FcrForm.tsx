'use client';

import type {
  FcrFieldErrors,
  FcrInput,
  FcrProductType,
  FcrResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';
const radioRowClass = 'flex flex-wrap gap-3 text-sm text-accent';

interface Props {
  input: FcrInput;
  errors: FcrFieldErrors;
  result: FcrResult | null;
  onChange: (input: FcrInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function KgField({
  id,
  label,
  value,
  onChange,
  error,
  unit = 'kg',
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  unit?: string;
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
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
        <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
          {unit}
        </span>
      </div>
      <FieldError message={error} />
    </div>
  );
}

export function FcrForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<FcrInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <p className="text-[13px] font-semibold text-accent">
          Feed conversion ratio (FCR)
        </p>
        <KgField
          id="fcr-feed"
          label="Total feed consumed"
          value={input.totalFeedKg}
          onChange={(totalFeedKg) => set({ totalFeedKg })}
          error={errors.totalFeedKg}
        />
        <fieldset>
          <legend className={labelClass}>Product type</legend>
          <div className={radioRowClass}>
            {(
              [
                ['meat', 'Meat'],
                ['egg', 'Egg'],
                ['milk', 'Milk'],
              ] as const
            ).map(([value, label]) => (
              <label key={value} className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="fcr-product"
                  checked={input.productType === value}
                  onChange={() =>
                    set({ productType: value as FcrProductType })
                  }
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        {input.productType === 'meat' ? (
          <>
            <KgField
              id="fcr-start"
              label="Initial animal(s) weight"
              value={input.startingWeightKg}
              onChange={(startingWeightKg) => set({ startingWeightKg })}
            />
            <KgField
              id="fcr-final"
              label="Final animal(s) weight"
              value={input.finalWeightKg}
              onChange={(finalWeightKg) => set({ finalWeightKg })}
            />
            <div>
              <p className={labelClass}>Total weight gain by animal(s)</p>
              <div className={readClass}>
                {result?.totalProductKg != null
                  ? `${result.totalProductKg.toFixed(2)} kg`
                  : '—'}
              </div>
            </div>
          </>
        ) : null}

        {input.productType === 'milk' ? (
          <KgField
            id="fcr-milk"
            label="Milk weight"
            value={input.milkWeightKg}
            onChange={(milkWeightKg) => set({ milkWeightKg })}
          />
        ) : null}

        {input.productType === 'egg' ? (
          <>
            <KgField
              id="fcr-eggs-w"
              label="Eggs weight (optional)"
              value={input.eggsWeightKg}
              onChange={(eggsWeightKg) => set({ eggsWeightKg })}
            />
            <KgField
              id="fcr-eggs-n"
              label="Number of eggs (optional)"
              value={input.numEggs}
              onChange={(numEggs) => set({ numEggs })}
              unit="eggs"
            />
          </>
        ) : null}

        <div>
          <p className={labelClass}>{result?.fcrLabel ?? 'FCR'}</p>
          <div className={readClass}>
            {result ? result.fcr.toFixed(3) : '—'}
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-semibold text-accent">Feed cost</p>
        <KgField
          id="fcr-bought"
          label="Weight of feed bought"
          value={input.weightBoughtKg}
          onChange={(weightBoughtKg) => set({ weightBoughtKg })}
        />
        <KgField
          id="fcr-cost"
          label="Cost of feed per unit weight"
          value={input.costPerKg}
          onChange={(costPerKg) => set({ costPerKg })}
          unit="$/kg"
        />
        <div>
          <p className={labelClass}>Total cost of feed</p>
          <div className={readClass}>
            {result?.totalCostFeed != null
              ? `$${result.totalCostFeed.toFixed(2)}`
              : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Expected return</p>
          <div className={readClass}>
            {result?.expectedReturnKg != null
              ? `${result.expectedReturnKg.toFixed(2)} kg`
              : '—'}
          </div>
        </div>
      </div>

      <details className={sectionClass}>
        <summary className="cursor-pointer text-[13px] font-semibold text-accent">
          Economic FCR
        </summary>
        <div className="mt-3 space-y-3">
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.showEconomic}
              onChange={(e) => set({ showEconomic: e.target.checked })}
            />
            Calculate economic FCR
          </label>
          {input.showEconomic ? (
            <>
              <KgField
                id="fcr-econ-feed"
                label="Total feed (economic)"
                value={input.totalFeedEconomicKg}
                onChange={(totalFeedEconomicKg) =>
                  set({ totalFeedEconomicKg })
                }
              />
              <KgField
                id="fcr-econ-animals"
                label="Total weight of animals"
                value={input.totalAnimalsWeightKg}
                onChange={(totalAnimalsWeightKg) =>
                  set({ totalAnimalsWeightKg })
                }
              />
              <KgField
                id="fcr-econ-by"
                label="By-products weight"
                value={input.byProductsWeightKg}
                onChange={(byProductsWeightKg) =>
                  set({ byProductsWeightKg })
                }
              />
              <div>
                <p className={labelClass}>Economic FCR</p>
                <div className={readClass}>
                  {result?.economicFcr != null
                    ? result.economicFcr.toFixed(3)
                    : '—'}
                </div>
              </div>
            </>
          ) : null}
        </div>
      </details>

      <details className={sectionClass}>
        <summary className="cursor-pointer text-[13px] font-semibold text-accent">
          Technical FCR
        </summary>
        <div className="mt-3 space-y-3">
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.showTechnical}
              onChange={(e) => set({ showTechnical: e.target.checked })}
            />
            Calculate technical FCR
          </label>
          {input.showTechnical ? (
            <>
              <KgField
                id="fcr-tech-feed"
                label="Total feed (technical)"
                value={input.totalFeedTechnicalKg}
                onChange={(totalFeedTechnicalKg) =>
                  set({ totalFeedTechnicalKg })
                }
              />
              <KgField
                id="fcr-tech-n"
                label="Number of animals"
                value={input.numAnimals}
                onChange={(numAnimals) => set({ numAnimals })}
                unit="animals"
              />
              <div>
                <p className={labelClass}>Technical FCR</p>
                <div className={readClass}>
                  {result?.technicalFcr != null
                    ? result.technicalFcr.toFixed(3)
                    : '—'}
                </div>
              </div>
            </>
          ) : null}
        </div>
      </details>
    </div>
  );
}
