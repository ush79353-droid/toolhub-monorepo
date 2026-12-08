'use client';

import type {
  PlasticFootprintFieldErrors,
  PlasticFootprintInput,
  PlasticFootprintResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center justify-between gap-2 rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: PlasticFootprintInput;
  errors: PlasticFootprintFieldErrors;
  result: PlasticFootprintResult | null;
  onChange: (input: PlasticFootprintInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function Num({
  id,
  label,
  value,
  unit,
  error,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  unit: string;
  error?: string;
  onChange: (v: string) => void;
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
        />
        <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
          {unit}
        </span>
      </div>
      <FieldError message={error} />
    </div>
  );
}

export function PlasticFootprintForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<PlasticFootprintInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">Food &amp; kitchen</p>
        <Num
          id="pf-pet"
          label="PET bottles"
          value={input.petBottlesPerWeek}
          unit="/week"
          error={errors.petBottlesPerWeek}
          onChange={(petBottlesPerWeek) => set({ petBottlesPerWeek })}
        />
        <Num
          id="pf-bags"
          label="Plastic bags"
          value={input.bagsPerWeek}
          unit="/week"
          error={errors.bagsPerWeek}
          onChange={(bagsPerWeek) => set({ bagsPerWeek })}
        />
        <Num
          id="pf-wrap"
          label="Food wrappers"
          value={input.foodWrappersPerWeek}
          unit="/week"
          error={errors.foodWrappersPerWeek}
          onChange={(foodWrappersPerWeek) => set({ foodWrappersPerWeek })}
        />
        <Num
          id="pf-yog"
          label="Yogurt containers"
          value={input.yogurtPerWeek}
          unit="/week"
          error={errors.yogurtPerWeek}
          onChange={(yogurtPerWeek) => set({ yogurtPerWeek })}
        />
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">
          Bathroom &amp; laundry
        </p>
        <Num
          id="pf-swab"
          label="Cotton swabs"
          value={input.cottonSwabsPerWeek}
          unit="/week"
          error={errors.cottonSwabsPerWeek}
          onChange={(cottonSwabsPerWeek) => set({ cottonSwabsPerWeek })}
        />
        <Num
          id="pf-det"
          label="Detergent / cleaning bottles"
          value={input.detergentPerHalfYear}
          unit="/half-year"
          error={errors.detergentPerHalfYear}
          onChange={(detergentPerHalfYear) => set({ detergentPerHalfYear })}
        />
        <Num
          id="pf-bath"
          label="Shampoo / cosmetics bottles"
          value={input.bathBottlesPerHalfYear}
          unit="/half-year"
          error={errors.bathBottlesPerHalfYear}
          onChange={(bathBottlesPerHalfYear) =>
            set({ bathBottlesPerHalfYear })
          }
        />
        <Num
          id="pf-refill"
          label="Refill packets"
          value={input.refillPerHalfYear}
          unit="/half-year"
          error={errors.refillPerHalfYear}
          onChange={(refillPerHalfYear) => set({ refillPerHalfYear })}
        />
        <Num
          id="pf-brush"
          label="Toothbrushes"
          value={input.toothbrushesPerYear}
          unit="/year"
          error={errors.toothbrushesPerYear}
          onChange={(toothbrushesPerYear) => set({ toothbrushesPerYear })}
        />
        <Num
          id="pf-paste"
          label="Toothpastes"
          value={input.toothpastePerYear}
          unit="/year"
          error={errors.toothpastePerYear}
          onChange={(toothpastePerYear) => set({ toothpastePerYear })}
        />
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">
          Disposable containers &amp; packaging
        </p>
        <Num
          id="pf-box"
          label="Take-away plastic box"
          value={input.takeAwayBoxPerWeek}
          unit="/week"
          error={errors.takeAwayBoxPerWeek}
          onChange={(takeAwayBoxPerWeek) => set({ takeAwayBoxPerWeek })}
        />
        <Num
          id="pf-cup"
          label="Take-away plastic cup"
          value={input.takeAwayCupPerWeek}
          unit="/week"
          error={errors.takeAwayCupPerWeek}
          onChange={(takeAwayCupPerWeek) => set({ takeAwayCupPerWeek })}
        />
        <Num
          id="pf-straw"
          label="Straws"
          value={input.strawsPerMonth}
          unit="/month"
          error={errors.strawsPerMonth}
          onChange={(strawsPerMonth) => set({ strawsPerMonth })}
        />
        <Num
          id="pf-cut"
          label="Disposable cutlery"
          value={input.cutleryPerMonth}
          unit="/month"
          error={errors.cutleryPerMonth}
          onChange={(cutleryPerMonth) => set({ cutleryPerMonth })}
        />
        <Num
          id="pf-plate"
          label="Plastic plates"
          value={input.platesPerMonth}
          unit="/month"
          error={errors.platesPerMonth}
          onChange={(platesPerMonth) => set({ platesPerMonth })}
        />
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">Other</p>
        <Num
          id="pf-other"
          label="Toys, furniture, etc."
          value={input.otherKgPerYear}
          unit="kg/year"
          error={errors.otherKgPerYear}
          onChange={(otherKgPerYear) => set({ otherKgPerYear })}
        />
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">Plastic footprint</p>
        <div>
          <p className={labelClass}>Total</p>
          <div className={readClass}>
            <span>{result ? String(result.kgPerYear) : '—'}</span>
            <span className="text-xs text-muted-foreground">kg/year</span>
          </div>
        </div>
        <div>
          <p className={labelClass}>Which is…</p>
          <div className={readClass}>
            <span>{result ? String(result.lifetimeKg) : '—'}</span>
            <span className="text-xs text-muted-foreground">
              kg / your lifetime
            </span>
          </div>
        </div>
        {result ? (
          <p className="text-sm text-accent">{result.interpretation}</p>
        ) : null}
        <p className="text-xs text-muted-foreground">
          {result?.disclaimer ??
            'Only common plastic items are counted — your actual footprint may be higher.'}
        </p>
      </div>
    </div>
  );
}
