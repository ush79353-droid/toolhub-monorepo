'use client';

import type {
  FenceCostFieldErrors,
  FenceCostInput,
  FenceCostResult,
  PostFootingShape,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';

interface Props {
  input: FenceCostInput;
  errors: FenceCostFieldErrors;
  result: FenceCostResult | null;
  onChange: (input: FenceCostInput) => void;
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
      <label className={labelClass} htmlFor={`fc-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`fc-${id}`}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
        <span className={unitClass}>{unit}</span>
      </div>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

export function FenceCostForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<FenceCostInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate fence material quantities and PKR cost for posts, rails,
        pickets, and concrete. Educational only.
      </p>

      <Field
        id="lengthM"
        label="Fence length"
        unit="m"
        value={input.lengthM}
        error={errors.lengthM}
        onChange={(lengthM) => set({ lengthM })}
      />
      <Field
        id="postSpacingM"
        label="Post spacing"
        unit="m"
        value={input.postSpacingM}
        error={errors.postSpacingM}
        onChange={(postSpacingM) => set({ postSpacingM })}
      />
      <Field
        id="heightM"
        label="Fence height"
        unit="m"
        value={input.heightM}
        error={errors.heightM}
        onChange={(heightM) => set({ heightM })}
      />
      <Field
        id="railsPerSection"
        label="Rails per section"
        unit="—"
        value={input.railsPerSection}
        error={errors.railsPerSection}
        onChange={(railsPerSection) => set({ railsPerSection })}
      />
      <Field
        id="picketWidthCm"
        label="Picket width"
        unit="cm"
        value={input.picketWidthCm}
        error={errors.picketWidthCm}
        onChange={(picketWidthCm) => set({ picketWidthCm })}
      />
      <Field
        id="picketSpacingCm"
        label="Picket spacing"
        unit="cm"
        value={input.picketSpacingCm}
        error={errors.picketSpacingCm}
        onChange={(picketSpacingCm) => set({ picketSpacingCm })}
      />

      <div>
        <label className={labelClass} htmlFor="fc-footing">
          Post footing shape
        </label>
        <div className={shellClass}>
          <select
            id="fc-footing"
            className={`${inputClass} appearance-none`}
            value={input.footingShape}
            onChange={(e) =>
              set({ footingShape: e.target.value as PostFootingShape })
            }
          >
            <option value="cuboid">Cuboid</option>
            <option value="cylindrical">Cylindrical</option>
          </select>
        </div>
      </div>
      {input.footingShape === 'cuboid' ? (
        <>
          <Field
            id="postWidthCm"
            label="Post width"
            unit="cm"
            value={input.postWidthCm}
            error={errors.postWidthCm}
            onChange={(postWidthCm) => set({ postWidthCm })}
          />
          <Field
            id="postThicknessCm"
            label="Post thickness"
            unit="cm"
            value={input.postThicknessCm}
            error={errors.postThicknessCm}
            onChange={(postThicknessCm) => set({ postThicknessCm })}
          />
        </>
      ) : (
        <Field
          id="postDiameterCm"
          label="Post diameter"
          unit="cm"
          value={input.postDiameterCm}
          error={errors.postDiameterCm}
          onChange={(postDiameterCm) => set({ postDiameterCm })}
        />
      )}

      <p className="text-[13px] font-semibold text-accent">Material prices</p>
      <Field
        id="pricePost"
        label="Price of post"
        unit="PKR"
        value={input.pricePost}
        error={errors.pricePost}
        onChange={(pricePost) => set({ pricePost })}
      />
      <Field
        id="priceRail"
        label="Price of railing material"
        unit="PKR"
        value={input.priceRail}
        error={errors.priceRail}
        onChange={(priceRail) => set({ priceRail })}
      />
      <Field
        id="pricePicket"
        label="Price of picket"
        unit="PKR"
        value={input.pricePicket}
        error={errors.pricePicket}
        onChange={(pricePicket) => set({ pricePicket })}
      />
      <Field
        id="priceConcrete"
        label="Price of concrete per volume"
        unit="PKR/m³"
        value={input.priceConcrete}
        error={errors.priceConcrete}
        onChange={(priceConcrete) => set({ priceConcrete })}
      />

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Posts / sections</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.posts} / ${result.sections}` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Post length</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.postLengthM} m` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Rails / pickets</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.rails} / ${result.pickets}` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Concrete volume</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.concreteVolumeM3} m³` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Cost of posts</span>
          <span className="tabular-nums text-accent">
            {result?.costPosts != null ? `${result.costPosts} PKR` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Cost of rails</span>
          <span className="tabular-nums text-accent">
            {result?.costRails != null ? `${result.costRails} PKR` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Cost of pickets</span>
          <span className="tabular-nums text-accent">
            {result?.costPickets != null ? `${result.costPickets} PKR` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Cost of concrete</span>
          <span className="tabular-nums text-accent">
            {result?.costConcrete != null ? `${result.costConcrete} PKR` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm font-medium text-accent">Total cost</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result?.totalCost != null ? `${result.totalCost} PKR` : '—'}
          </span>
        </div>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}
      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
