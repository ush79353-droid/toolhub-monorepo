'use client';

import type {
  BeamDeflectionFieldErrors,
  BeamDeflectionInput,
  BeamDeflectionResult,
  CantileverLoad,
  SimplyLoad,
  SupportType,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';

interface Props {
  input: BeamDeflectionInput;
  errors: BeamDeflectionFieldErrors;
  result: BeamDeflectionResult | null;
  onChange: (input: BeamDeflectionInput) => void;
}

export function BeamDeflectionForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<BeamDeflectionInput>) =>
    onChange({ ...input, ...patch });

  const needsPoint =
    (input.support === 'simply-supported' &&
      (input.simplyLoad === 'midspan' || input.simplyLoad === 'off-center')) ||
    (input.support === 'cantilever' && input.cantileverLoad === 'end-point');
  const needsA =
    input.support === 'simply-supported' && input.simplyLoad === 'off-center';
  const needsDist =
    (input.support === 'simply-supported' &&
      (input.simplyLoad === 'uniform' || input.simplyLoad === 'triangular')) ||
    (input.support === 'cantilever' && input.cantileverLoad === 'uniform');
  const needsMoment =
    (input.support === 'simply-supported' && input.simplyLoad === 'moment') ||
    (input.support === 'cantilever' && input.cantileverLoad === 'end-moment');

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Maximum elastic deflection for simply-supported or cantilever beams.
        Provide E and Ix, or EI alone.
      </p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="bd-support">
            Beam type
          </label>
          <select
            id="bd-support"
            className={selectClass}
            value={input.support}
            onChange={(e) =>
              set({ support: e.target.value as SupportType })
            }
          >
            <option value="simply-supported">Simply supported</option>
            <option value="cantilever">Cantilever</option>
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="bd-load">
            Load type
          </label>
          {input.support === 'simply-supported' ? (
            <select
              id="bd-load"
              className={selectClass}
              value={input.simplyLoad}
              onChange={(e) =>
                set({ simplyLoad: e.target.value as SimplyLoad })
              }
            >
              <option value="midspan">Midspan load</option>
              <option value="off-center">Off-center point load</option>
              <option value="uniform">Uniform load</option>
              <option value="triangular">Triangular load</option>
              <option value="moment">End moment</option>
            </select>
          ) : (
            <select
              id="bd-load"
              className={selectClass}
              value={input.cantileverLoad}
              onChange={(e) =>
                set({ cantileverLoad: e.target.value as CantileverLoad })
              }
            >
              <option value="end-point">End point load</option>
              <option value="uniform">Uniform load</option>
              <option value="end-moment">End moment</option>
            </select>
          )}
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="bd-span">
          Span length L (m)
        </label>
        <div className={shellClass}>
          <input
            id="bd-span"
            className={inputClass}
            inputMode="decimal"
            value={input.span}
            onChange={(e) => set({ span: e.target.value })}
            aria-invalid={Boolean(errors.span)}
            autoComplete="off"
          />
        </div>
        {errors.span ? (
          <p className="mt-1 text-xs text-rose-600">{errors.span}</p>
        ) : null}
      </div>

      {needsPoint ? (
        <div>
          <label className={labelClass} htmlFor="bd-p">
            Point load P (kN)
          </label>
          <div className={shellClass}>
            <input
              id="bd-p"
              className={inputClass}
              inputMode="decimal"
              value={input.pointLoad}
              onChange={(e) => set({ pointLoad: e.target.value })}
              aria-invalid={Boolean(errors.pointLoad)}
              autoComplete="off"
            />
          </div>
          {errors.pointLoad ? (
            <p className="mt-1 text-xs text-rose-600">{errors.pointLoad}</p>
          ) : null}
        </div>
      ) : null}

      {needsA ? (
        <div>
          <label className={labelClass} htmlFor="bd-a">
            Load distance a (m)
          </label>
          <div className={shellClass}>
            <input
              id="bd-a"
              className={inputClass}
              inputMode="decimal"
              value={input.loadDistance}
              onChange={(e) => set({ loadDistance: e.target.value })}
              aria-invalid={Boolean(errors.loadDistance)}
              autoComplete="off"
            />
          </div>
          {errors.loadDistance ? (
            <p className="mt-1 text-xs text-rose-600">{errors.loadDistance}</p>
          ) : null}
        </div>
      ) : null}

      {needsDist ? (
        <div>
          <label className={labelClass} htmlFor="bd-w">
            Distributed load w (kN/m)
          </label>
          <div className={shellClass}>
            <input
              id="bd-w"
              className={inputClass}
              inputMode="decimal"
              value={input.distributedLoad}
              onChange={(e) => set({ distributedLoad: e.target.value })}
              aria-invalid={Boolean(errors.distributedLoad)}
              autoComplete="off"
            />
          </div>
          {errors.distributedLoad ? (
            <p className="mt-1 text-xs text-rose-600">{errors.distributedLoad}</p>
          ) : null}
        </div>
      ) : null}

      {needsMoment ? (
        <div>
          <label className={labelClass} htmlFor="bd-m">
            Moment M (kN·m)
          </label>
          <div className={shellClass}>
            <input
              id="bd-m"
              className={inputClass}
              inputMode="decimal"
              value={input.moment}
              onChange={(e) => set({ moment: e.target.value })}
              aria-invalid={Boolean(errors.moment)}
              autoComplete="off"
            />
          </div>
          {errors.moment ? (
            <p className="mt-1 text-xs text-rose-600">{errors.moment}</p>
          ) : null}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="bd-e">
            Modulus E (MPa)
          </label>
          <div className={shellClass}>
            <input
              id="bd-e"
              className={inputClass}
              inputMode="decimal"
              value={input.modulusE}
              onChange={(e) => set({ modulusE: e.target.value })}
              aria-invalid={Boolean(errors.modulusE)}
              autoComplete="off"
            />
          </div>
          {errors.modulusE ? (
            <p className="mt-1 text-xs text-rose-600">{errors.modulusE}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="bd-i">
            Area moment Ix (m⁴)
          </label>
          <div className={shellClass}>
            <input
              id="bd-i"
              className={inputClass}
              inputMode="decimal"
              value={input.inertiaI}
              onChange={(e) => set({ inertiaI: e.target.value })}
              aria-invalid={Boolean(errors.inertiaI)}
              autoComplete="off"
            />
          </div>
          {errors.inertiaI ? (
            <p className="mt-1 text-xs text-rose-600">{errors.inertiaI}</p>
          ) : null}
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="bd-ei">
          Flexural rigidity EI (MN·m²) — optional alternate
        </label>
        <div className={shellClass}>
          <input
            id="bd-ei"
            className={inputClass}
            inputMode="decimal"
            value={input.flexuralEI}
            onChange={(e) => set({ flexuralEI: e.target.value })}
            aria-invalid={Boolean(errors.flexuralEI)}
            autoComplete="off"
          />
        </div>
        {errors.flexuralEI ? (
          <p className="mt-1 text-xs text-rose-600">{errors.flexuralEI}</p>
        ) : null}
      </div>

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">
            Maximum deflection δ_max
          </span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? `${result.deltaMaxMm} mm` : '—'}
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
