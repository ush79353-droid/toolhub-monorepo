'use client';

import type {
  MaskMaterial,
  MaskVsNoMaskFieldErrors,
  MaskVsNoMaskInput,
  MaskVsNoMaskResult,
} from './types';
import { MATERIAL_FILTRATION_PCT } from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const inputClass =
  'h-11 w-full min-w-0 rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';

interface FormProps {
  input: MaskVsNoMaskInput;
  errors: MaskVsNoMaskFieldErrors;
  result: MaskVsNoMaskResult | null;
  onChange: (input: MaskVsNoMaskInput) => void;
}

function ComparisonChart({ result }: { result: MaskVsNoMaskResult }) {
  const w = 320;
  const h = 160;
  const pad = 12;
  const maxY = Math.max(
    ...result.points.map((p) => Math.max(p.withMask, p.withoutMask)),
    1,
  );
  const maxX = 14;
  const x = (day: number) => pad + (day / maxX) * (w - 2 * pad);
  const y = (v: number) => h - pad - (v / maxY) * (h - 2 * pad);
  const path = (key: 'withMask' | 'withoutMask') =>
    result.points
      .map((p, i) => `${i === 0 ? 'M' : 'L'}${x(p.day)},${y(p[key])}`)
      .join(' ');

  return (
    <div>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="mt-2 w-full rounded-lg border border-border bg-white"
        role="img"
        aria-label="Cumulative infections with vs without masks over 14 days"
      >
        <path d={path('withoutMask')} fill="none" stroke="#ef4444" strokeWidth="2" />
        <path d={path('withMask')} fill="none" stroke="#3b82f6" strokeWidth="2" />
      </svg>
      <div className="mt-2 flex flex-wrap gap-3 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2 w-4 rounded-sm bg-sky-500" />
          Wearing a mask
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2 w-4 rounded-sm bg-red-500" />
          Not wearing a mask
        </span>
      </div>
    </div>
  );
}

export function MaskVsNoMaskForm({
  input,
  errors,
  result,
  onChange,
}: FormProps) {
  const set = (patch: Partial<MaskVsNoMaskInput>) =>
    onChange({ ...input, ...patch });

  const setMaterial = (material: MaskMaterial) => {
    if (material === 'custom') {
      set({ material });
      return;
    }
    set({
      material,
      filtrationPctRaw: String(MATERIAL_FILTRATION_PCT[material]),
    });
  };

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Historical educational model of community mask scenarios (2020-era).
        Modeled curves are not observed outbreak outcomes.
      </p>

      <section className={sectionClass} aria-label="Mask use">
        <fieldset>
          <legend className={labelClass}>Do you wear a mask correctly?</legend>
          <div className="flex flex-wrap gap-4 text-sm">
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="mask-wear"
                className="h-4 w-4 accent-primary"
                checked={input.wearsMask === 'yes'}
                onChange={() => set({ wearsMask: 'yes' })}
              />
              Yes
            </label>
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="mask-wear"
                className="h-4 w-4 accent-primary"
                checked={input.wearsMask === 'no'}
                onChange={() => set({ wearsMask: 'no' })}
              />
              No
            </label>
          </div>
        </fieldset>

        {input.wearsMask === 'yes' ? (
          <div>
            <label className={labelClass} htmlFor="mask-material">
              Mask material
            </label>
            <select
              id="mask-material"
              className={selectClass}
              value={input.material}
              onChange={(e) => setMaterial(e.target.value as MaskMaterial)}
            >
              <option value="cotton">Cotton</option>
              <option value="silk">Silk</option>
              <option value="flannel">Flannel</option>
              <option value="chiffon">Chiffon</option>
              <option value="surgical">Surgical</option>
              <option value="n95">N95</option>
              <option value="custom">Custom</option>
            </select>
            <div className="mt-2">
              <label className={labelClass} htmlFor="mask-filt">
                Filtration efficiency
              </label>
              <div className="relative">
                <input
                  id="mask-filt"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  max={100}
                  step="any"
                  className={inputClass}
                  value={input.filtrationPctRaw}
                  onChange={(e) => {
                    set({
                      filtrationPctRaw: e.target.value,
                      material: 'custom',
                    });
                  }}
                />
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
                  %
                </span>
              </div>
              {errors.filtrationPctRaw ? (
                <p className="mt-1 text-xs text-destructive">
                  {errors.filtrationPctRaw}
                </p>
              ) : (
                <p className="mt-1 text-xs text-muted-foreground">
                  Cotton masks (600 TPI, 1 layer) have a filtration efficiency of
                  about 80% (Konda et al., 2020).
                </p>
              )}
            </div>
          </div>
        ) : null}
      </section>

      <section className={sectionClass} aria-label="Epidemic parameters">
        <div>
          <label className={labelClass} htmlFor="mask-r0">
            Initial reproduction number R₀
          </label>
          <input
            id="mask-r0"
            type="number"
            inputMode="decimal"
            min={0}
            step="any"
            className={inputClass}
            value={input.r0Raw}
            onChange={(e) => set({ r0Raw: e.target.value })}
          />
          {errors.r0Raw ? (
            <p className="mt-1 text-xs text-destructive">{errors.r0Raw}</p>
          ) : (
            <p className="mt-1 text-xs text-muted-foreground">
              COVID-19 R₀ roughly 2.4–4.0 (default 2.5). Serial interval assumed
              5 days.
            </p>
          )}
        </div>
        <div>
          <label className={labelClass} htmlFor="mask-pct">
            Percentage of people that wear masks
          </label>
          <div className="relative">
            <input
              id="mask-pct"
              type="number"
              inputMode="decimal"
              min={0}
              max={100}
              step="any"
              className={inputClass}
              value={input.percentWearingRaw}
              onChange={(e) => set({ percentWearingRaw: e.target.value })}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
              %
            </span>
          </div>
          {errors.percentWearingRaw ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.percentWearingRaw}
            </p>
          ) : null}
        </div>
      </section>

      {result ? (
        <section className={sectionClass} aria-label="Results">
          <p className="text-sm leading-relaxed text-accent">
            After two weeks, your individual actions may protect up to{' '}
            <strong className="tabular-nums">
              {Math.round(result.peopleProtected)}
            </strong>{' '}
            people from an infection. That results in{' '}
            <strong className="tabular-nums">
              {Math.round(result.livesSaved)}
            </strong>{' '}
            saved life(s) (historical educational CFR 5% — not a current IFR).
          </p>
          <p className="text-sm leading-relaxed text-accent">
            Modeled effective reproduction number R<sub>e</sub>:{' '}
            <strong className="tabular-nums">{result.re.toFixed(2)}</strong>. To
            stop epidemic growth, R<sub>e</sub> needs to be less than 1.
          </p>
          <ComparisonChart result={result} />
          <p className="text-xs text-muted-foreground">
            Blue curve uses the current community mask scenario; red uses
            unmitigated R₀. Scale effects matter — this is a simplified model.
          </p>
          <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
        </section>
      ) : null}
    </form>
  );
}
