'use client';

import type {
  FenceType,
  LivestockFenceCostFieldErrors,
  LivestockFenceCostInput,
  LivestockFenceCostResult,
  PostMaterial,
  SpacingInches,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

const SPACING_OPTIONS: { value: SpacingInches; label: string }[] = [
  { value: 4, label: '4″ (≈ 10 cm)' },
  { value: 6, label: '6″ (≈ 15 cm)' },
  { value: 8, label: '8″ (≈ 20 cm)' },
  { value: 10, label: '10″ (≈ 25 cm)' },
  { value: 12, label: '12″ (≈ 30 cm)' },
  { value: 14, label: '14″ (≈ 35 cm)' },
  { value: 16, label: '16″ (≈ 40 cm)' },
];

interface Props {
  input: LivestockFenceCostInput;
  errors: LivestockFenceCostFieldErrors;
  result: LivestockFenceCostResult | null;
  onChange: (input: LivestockFenceCostInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function MoneyField({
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
          PKR
        </span>
      </div>
      <FieldError message={error} />
    </div>
  );
}

function Readout({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className={labelClass}>{label}</p>
      <div className={readClass}>{value}</div>
    </div>
  );
}

export function LivestockFenceCostForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<LivestockFenceCostInput>) =>
    onChange({ ...input, ...patch });

  const showWood8 =
    input.material === 'wood' &&
    (input.fenceType === 'woven' ||
      input.fenceType === 'barbed' ||
      input.fenceType === 'ht' ||
      input.fenceType === 'htElectric');
  const showWoven = input.fenceType === 'woven' || input.fenceType === 'custom';
  const showBarbed = input.fenceType === 'barbed';
  const showHt =
    input.fenceType === 'ht' || input.fenceType === 'htElectric';
  const showElectric =
    input.fenceType === 'htElectric' || input.fenceType === 'polywire';
  const showPoly = input.fenceType === 'polywire';
  const showCustom = input.fenceType === 'custom';

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Fence details</h3>
        <div>
          <label className={labelClass} htmlFor="lf-type">
            Fence type
          </label>
          <select
            id="lf-type"
            className={selectClass}
            value={input.fenceType}
            onChange={(e) => set({ fenceType: e.target.value as FenceType })}
          >
            <option value="woven">Woven wire</option>
            <option value="barbed">Barbed wire</option>
            <option value="ht">High-tensile non-electric</option>
            <option value="htElectric">High-tensile electrified</option>
            <option value="polywire">Electrified polywire</option>
            <option value="custom">Custom</option>
          </select>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="lf-len">
              Length
            </label>
            <div className={shellClass}>
              <input
                id="lf-len"
                className={inputClass}
                inputMode="decimal"
                value={input.lengthM}
                onChange={(e) => set({ lengthM: e.target.value })}
                aria-invalid={Boolean(errors.lengthM)}
                autoComplete="off"
              />
              <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                m
              </span>
            </div>
            <FieldError message={errors.lengthM} />
          </div>
          <div>
            <label className={labelClass} htmlFor="lf-ht">
              Height
            </label>
            <div className={shellClass}>
              <input
                id="lf-ht"
                className={inputClass}
                inputMode="decimal"
                value={input.heightM}
                onChange={(e) => set({ heightM: e.target.value })}
                aria-invalid={Boolean(errors.heightM)}
                autoComplete="off"
              />
              <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                m
              </span>
            </div>
            <FieldError message={errors.heightM} />
          </div>
        </div>
        <div>
          <label className={labelClass} htmlFor="lf-space">
            Desired spacing of posts
          </label>
          <div className={shellClass}>
            <input
              id="lf-space"
              className={inputClass}
              inputMode="decimal"
              value={input.postSpacingM}
              onChange={(e) => set({ postSpacingM: e.target.value })}
              aria-invalid={Boolean(errors.postSpacingM)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              m
            </span>
          </div>
          <FieldError message={errors.postSpacingM} />
        </div>
        <fieldset>
          <legend className={labelClass}>Desired fence post material</legend>
          <div className="flex flex-wrap gap-4 pt-1">
            {(['wood', 'steel'] as PostMaterial[]).map((m) => (
              <label
                key={m}
                className="flex items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="lf-material"
                  checked={input.material === m}
                  onChange={() => set({ material: m })}
                />
                {m === 'wood' ? 'Wood' : 'Steel'}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Post requirements</h3>
        {showWood8 ? (
          <>
            <Readout
              label='8″ wood end posts needed'
              value={result ? String(result.wood8Posts) : '—'}
            />
            <MoneyField
              id="lf-w8"
              label='8″ wood post unit price'
              value={input.wood8UnitPrice}
              onChange={(v) => set({ wood8UnitPrice: v })}
            />
            <Readout
              label='8″ wood posts total cost'
              value={
                result?.lineItems.find((i) => i.label.includes('8″'))?.total !=
                null
                  ? `${result.lineItems.find((i) => i.label.includes('8″'))!.total!.toFixed(2)} PKR`
                  : '—'
              }
            />
          </>
        ) : null}
        {!showPoly ? (
          <>
            <Readout
              label={
                input.material === 'wood'
                  ? '4″ wood posts needed'
                  : 'Steel posts needed'
              }
              value={result ? String(result.linePosts) : '—'}
            />
            <MoneyField
              id="lf-line"
              label={
                input.material === 'wood'
                  ? '4″ wood post unit price'
                  : 'Steel post unit price'
              }
              value={input.linePostUnitPrice}
              onChange={(v) => set({ linePostUnitPrice: v })}
            />
          </>
        ) : (
          <>
            <Readout
              label="Brace posts needed"
              value={result ? String(result.linePosts) : '—'}
            />
            <MoneyField
              id="lf-brace"
              label="Brace post unit price"
              value={input.linePostUnitPrice}
              onChange={(v) => set({ linePostUnitPrice: v })}
            />
            <Readout
              label="Fiberglass posts needed"
              value={result ? String(result.fiberglassPosts) : '—'}
            />
            <MoneyField
              id="lf-fg"
              label="Fiberglass post unit price"
              value={input.fiberglassUnitPrice}
              onChange={(v) => set({ fiberglassUnitPrice: v })}
            />
          </>
        )}
      </div>

      {showWoven ? (
        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">Wire requirements</h3>
          <div>
            <label className={labelClass} htmlFor="lf-wroll">
              Woven wire length per roll
            </label>
            <div className={shellClass}>
              <input
                id="lf-wroll"
                className={inputClass}
                inputMode="decimal"
                value={input.wovenRollLengthM}
                onChange={(e) => set({ wovenRollLengthM: e.target.value })}
                aria-invalid={Boolean(errors.wovenRollLengthM)}
                autoComplete="off"
              />
              <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                m/roll
              </span>
            </div>
            <FieldError message={errors.wovenRollLengthM} />
          </div>
          <Readout
            label="Woven wire rolls needed"
            value={result ? String(result.wovenRolls) : '—'}
          />
          <MoneyField
            id="lf-wprice"
            label="Woven wire price per roll"
            value={input.wovenUnitPrice}
            onChange={(v) => set({ wovenUnitPrice: v })}
          />
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.installAdditionalBarbed}
              onChange={(e) =>
                set({ installAdditionalBarbed: e.target.checked })
              }
            />
            Install additional barbed wires
          </label>
          {input.installAdditionalBarbed ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="lf-abruns">
                  Additional barbed runs
                </label>
                <select
                  id="lf-abruns"
                  className={selectClass}
                  value={input.additionalBarbedRuns}
                  onChange={(e) =>
                    set({ additionalBarbedRuns: e.target.value })
                  }
                >
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                </select>
              </div>
              <div>
                <label className={labelClass} htmlFor="lf-abroll">
                  Barbed wire length per roll
                </label>
                <div className={shellClass}>
                  <input
                    id="lf-abroll"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.barbedRollLengthM}
                    onChange={(e) =>
                      set({ barbedRollLengthM: e.target.value })
                    }
                    autoComplete="off"
                  />
                  <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                    m
                  </span>
                </div>
              </div>
              <MoneyField
                id="lf-abprice"
                label="Barbed wire price per roll"
                value={input.barbedUnitPrice}
                onChange={(v) => set({ barbedUnitPrice: v })}
              />
              <Readout
                label="Additional barbed rolls"
                value={result ? String(result.additionalBarbedRolls) : '—'}
              />
            </div>
          ) : null}
        </div>
      ) : null}

      {showBarbed ? (
        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">Wire requirements</h3>
          <div>
            <label className={labelClass} htmlFor="lf-bsp">
              Average barbed wire spacing
            </label>
            <select
              id="lf-bsp"
              className={selectClass}
              value={input.barbedSpacingIn}
              onChange={(e) =>
                set({
                  barbedSpacingIn: Number(e.target.value) as SpacingInches,
                })
              }
            >
              {SPACING_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="lf-broll">
              Barbed wire length per roll
            </label>
            <div className={shellClass}>
              <input
                id="lf-broll"
                className={inputClass}
                inputMode="decimal"
                value={input.barbedRollLengthM}
                onChange={(e) => set({ barbedRollLengthM: e.target.value })}
                autoComplete="off"
              />
              <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                m
              </span>
            </div>
            <FieldError message={errors.barbedRollLengthM} />
          </div>
          <Readout
            label="Barbed wire rolls needed"
            value={result ? String(result.barbedRolls) : '—'}
          />
          <MoneyField
            id="lf-bprice"
            label="Barbed wire price per roll"
            value={input.barbedUnitPrice}
            onChange={(v) => set({ barbedUnitPrice: v })}
          />
        </div>
      ) : null}

      {showHt ? (
        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">Wire requirements</h3>
          <div>
            <label className={labelClass} htmlFor="lf-htsp">
              High-tensile wire spacing
            </label>
            <select
              id="lf-htsp"
              className={selectClass}
              value={input.htSpacingIn}
              onChange={(e) =>
                set({ htSpacingIn: Number(e.target.value) as SpacingInches })
              }
            >
              {SPACING_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
          <Readout
            label="High-tensile wire length"
            value={result ? `${result.htWireLengthM} m` : '—'}
          />
          <MoneyField
            id="lf-htprice"
            label="High-tensile wire unit price (per m)"
            value={input.htUnitPrice}
            onChange={(v) => set({ htUnitPrice: v })}
          />
          <MoneyField
            id="lf-spring"
            label="Spring unit price"
            value={input.springsUnitPrice}
            onChange={(v) => set({ springsUnitPrice: v })}
          />
          <MoneyField
            id="lf-strainer"
            label="Strainer unit price"
            value={input.strainerUnitPrice}
            onChange={(v) => set({ strainerUnitPrice: v })}
          />
        </div>
      ) : null}

      {showPoly ? (
        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">Wire requirements</h3>
          <div>
            <label className={labelClass} htmlFor="lf-psp">
              Polywire spacing
            </label>
            <select
              id="lf-psp"
              className={selectClass}
              value={input.polywireSpacingIn}
              onChange={(e) =>
                set({
                  polywireSpacingIn: Number(e.target.value) as SpacingInches,
                })
              }
            >
              {SPACING_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
          <Readout
            label="Polywire length"
            value={result ? `${result.polywireLengthM} m` : '—'}
          />
          <MoneyField
            id="lf-pprice"
            label="Polywire unit price (per m)"
            value={input.polywireUnitPrice}
            onChange={(v) => set({ polywireUnitPrice: v })}
          />
        </div>
      ) : null}

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Mounting hardware requirements
        </h3>
        {!showPoly && !showBarbed ? (
          <div>
            <label className={labelClass} htmlFor="lf-ssp">
              Staples spacing options
            </label>
            <select
              id="lf-ssp"
              className={selectClass}
              value={input.stapleSpacingIn}
              onChange={(e) =>
                set({
                  stapleSpacingIn: Number(e.target.value) as SpacingInches,
                })
              }
            >
              {SPACING_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        ) : null}
        <Readout
          label="Staples / clips needed"
          value={result ? String(result.staplesOrClips) : '—'}
        />
        <MoneyField
          id="lf-sprice"
          label="Staples / clips unit price"
          value={input.stapleUnitPrice}
          onChange={(v) => set({ stapleUnitPrice: v })}
        />
      </div>

      {showElectric ? (
        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">Electric hardware</h3>
          <MoneyField
            id="lf-en"
            label="Energizer unit price"
            value={input.energizerUnitPrice}
            onChange={(v) => set({ energizerUnitPrice: v })}
          />
          <div>
            <label className={labelClass} htmlFor="lf-rods">
              Grounding rods
            </label>
            <select
              id="lf-rods"
              className={selectClass}
              value={input.rodsRequired}
              onChange={(e) => set({ rodsRequired: e.target.value })}
            >
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
            </select>
          </div>
          <MoneyField
            id="lf-rodprice"
            label="Grounding rod unit price"
            value={input.rodsUnitPrice}
            onChange={(v) => set({ rodsUnitPrice: v })}
          />
          <MoneyField
            id="lf-sw"
            label="Cutoff switch unit price"
            value={input.switchUnitPrice}
            onChange={(v) => set({ switchUnitPrice: v })}
          />
        </div>
      ) : null}

      {showCustom ? (
        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">Custom options</h3>
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.useStays}
              onChange={(e) => set({ useStays: e.target.checked })}
            />
            Use fence stays
          </label>
          {input.useStays ? (
            <>
              <div>
                <label className={labelClass} htmlFor="lf-staysp">
                  Stays spacing
                </label>
                <div className={shellClass}>
                  <input
                    id="lf-staysp"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.staysSpacingCm}
                    onChange={(e) => set({ staysSpacingCm: e.target.value })}
                    autoComplete="off"
                  />
                  <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                    cm
                  </span>
                </div>
              </div>
              <MoneyField
                id="lf-stayprice"
                label="Stay unit price"
                value={input.staysUnitPrice}
                onChange={(v) => set({ staysUnitPrice: v })}
              />
            </>
          ) : null}
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.useHingeJoint}
              onChange={(e) => set({ useHingeJoint: e.target.checked })}
            />
            Use hinge joint wires
          </label>
          {input.useHingeJoint ? (
            <>
              <div>
                <label className={labelClass} htmlFor="lf-hj">
                  Hinge-joint length per roll
                </label>
                <div className={shellClass}>
                  <input
                    id="lf-hj"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.hingeJointRollLengthM}
                    onChange={(e) =>
                      set({ hingeJointRollLengthM: e.target.value })
                    }
                    autoComplete="off"
                  />
                  <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                    m
                  </span>
                </div>
              </div>
              <MoneyField
                id="lf-hjprice"
                label="Hinge-joint price per roll"
                value={input.hingeJointUnitPrice}
                onChange={(v) => set({ hingeJointUnitPrice: v })}
              />
            </>
          ) : null}
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.addConcrete}
              onChange={(e) => set({ addConcrete: e.target.checked })}
            />
            Add concrete footing for the posts
          </label>
          {input.addConcrete ? (
            <MoneyField
              id="lf-conc"
              label="Concrete total price"
              value={input.concreteUnitPrice}
              onChange={(v) => set({ concreteUnitPrice: v })}
            />
          ) : null}
          <MoneyField
            id="lf-cstrainer"
            label="Strainer unit price"
            value={input.strainerUnitPrice}
            onChange={(v) => set({ strainerUnitPrice: v })}
          />
        </div>
      ) : null}

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Labor cost</h3>
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.includeLabor}
            onChange={(e) => set({ includeLabor: e.target.checked })}
          />
          Include labor cost
        </label>
        {input.includeLabor ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="lf-hours">
                Labor hours
              </label>
              <div className={shellClass}>
                <input
                  id="lf-hours"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.laborHours}
                  onChange={(e) => set({ laborHours: e.target.value })}
                  aria-invalid={Boolean(errors.laborHours)}
                  autoComplete="off"
                />
                <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                  h
                </span>
              </div>
              <FieldError message={errors.laborHours} />
            </div>
            <MoneyField
              id="lf-lrate"
              label="Labor cost per hour"
              value={input.laborHourlyRate}
              onChange={(v) => set({ laborHourlyRate: v })}
            />
          </div>
        ) : null}
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Construction cost</h3>
        <Readout
          label="Total cost"
          value={result ? `${result.totalCost.toFixed(2)} PKR` : '—'}
        />
        <Readout
          label="Total cost per unit length"
          value={result ? `${result.costPerMeter.toFixed(2)} PKR/m` : '—'}
        />
        {result ? (
          <p className="text-xs text-muted-foreground">{result.interpretation}</p>
        ) : null}
      </div>
    </div>
  );
}
