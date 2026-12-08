'use client';

import {
  COLOR_META,
  DIGIT_COLORS,
  MULTIPLIER_COLORS,
  TEMP_COEFF_COLORS,
  TOLERANCE_COLORS,
  getMaterialConductivity,
} from './calculation';
import {
  ColorSwatch,
  ParallelCircuitDiagram,
  ResistorBodyIllustration,
  SeriesCircuitDiagram,
} from './ResistorDiagrams';
import type {
  BandCount,
  ColorCodeInput,
  ColorCodeResult,
  ConductorInput,
  ConductorMaterial,
  ConductorResult,
  DiameterUnit,
  LengthUnit,
  NetworkResult,
  ResistorColor,
  ResistorFieldErrors,
  SeriesParallelInput,
} from './types';
import { GUIDANCE_NOTE, MATERIAL_OPTIONS } from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass = `${inputClass} appearance-none`;
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const textareaClass =
  'min-h-[5.5rem] w-full rounded-lg border border-border bg-white px-3 py-2.5 font-mono text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  color: ColorCodeInput;
  parallel: SeriesParallelInput;
  series: SeriesParallelInput;
  conductor: ConductorInput;
  colorResult: ColorCodeResult | null;
  parallelResult: NetworkResult | null;
  seriesResult: NetworkResult | null;
  conductorResult: ConductorResult | null;
  errors: ResistorFieldErrors;
  onColorChange: (next: ColorCodeInput) => void;
  onParallelChange: (next: SeriesParallelInput) => void;
  onSeriesChange: (next: SeriesParallelInput) => void;
  onConductorChange: (next: ConductorInput) => void;
  onClearColor: () => void;
  onClearParallel: () => void;
  onClearSeries: () => void;
  onClearConductor: () => void;
}

export function ResistorForm(props: Props) {
  const {
    color,
    parallel,
    series,
    conductor,
    colorResult,
    parallelResult,
    seriesResult,
    conductorResult,
    errors,
    onColorChange,
    onParallelChange,
    onSeriesChange,
    onConductorChange,
    onClearColor,
    onClearParallel,
    onClearSeries,
    onClearConductor,
  } = props;

  const setColor = (patch: Partial<ColorCodeInput>) =>
    onColorChange({ ...color, ...patch });
  const setConductor = (patch: Partial<ConductorInput>) =>
    onConductorChange({ ...conductor, ...patch });

  const showBand3 = color.bandCount >= 5;
  const showTol = color.bandCount >= 4;
  const showTemp = color.bandCount === 6;

  return (
    <div className="space-y-6">
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      {/* Color code */}
      <section className="space-y-3" aria-labelledby="r-color-h">
        <div>
          <h3 id="r-color-h" className="text-sm font-semibold text-accent">
            Resistor color code calculator
          </h3>
          <p className={hintClass}>
            Find ohm value and tolerance from band colors.
          </p>
        </div>
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="r-bands">
            Number of Bands
          </label>
          <div className={shellClass}>
            <select
              id="r-bands"
              className={selectClass}
              value={color.bandCount}
              onChange={(e) =>
                setColor({ bandCount: Number(e.target.value) as BandCount })
              }
            >
              <option value={3}>3 Band</option>
              <option value={4}>4 Band</option>
              <option value={5}>5 Band</option>
              <option value={6}>6 Band</option>
            </select>
          </div>

          <div className="mt-3 flex justify-center rounded-lg border border-border bg-white px-3 py-3">
            <ResistorBodyIllustration input={color} />
          </div>

          <BandPicker
            title="1st significant digit"
            name="band1"
            colors={DIGIT_COLORS}
            value={color.band1}
            onChange={(band1) => setColor({ band1 })}
          />
          <BandPicker
            title="2nd significant digit"
            name="band2"
            colors={DIGIT_COLORS}
            value={color.band2}
            onChange={(band2) => setColor({ band2 })}
          />
          {showBand3 ? (
            <BandPicker
              title="3rd significant digit"
              name="band3"
              colors={DIGIT_COLORS}
              value={color.band3}
              onChange={(band3) => setColor({ band3 })}
            />
          ) : null}
          <BandPicker
            title="Multiplier"
            name="multiplier"
            colors={MULTIPLIER_COLORS}
            value={color.multiplier}
            onChange={(multiplier) => setColor({ multiplier })}
          />
          {showTol ? (
            <BandPicker
              title="Tolerance"
              name="tolerance"
              colors={TOLERANCE_COLORS}
              value={color.tolerance}
              onChange={(tolerance) => setColor({ tolerance })}
            />
          ) : null}
          {showTemp ? (
            <BandPicker
              title="Temperature coefficient"
              name="tempCoeff"
              colors={TEMP_COEFF_COLORS}
              value={color.tempCoeff}
              onChange={(tempCoeff) => setColor({ tempCoeff })}
            />
          ) : null}

          {errors.color ? (
            <p className="mt-2 text-xs text-destructive" role="alert">
              {errors.color}
            </p>
          ) : null}
          <button
            type="button"
            className="mt-3 h-10 rounded-lg border border-border bg-white px-3 text-xs font-medium text-accent"
            onClick={onClearColor}
          >
            Reset color bands
          </button>
        </div>
        <ResultBlock
          title="Color-code result"
          primary={colorResult?.resistanceFormatted}
          lines={
            colorResult
              ? [
                  `Tolerance: ${colorResult.toleranceLabel}`,
                  colorResult.minFormatted && colorResult.maxFormatted
                    ? `Range: ${colorResult.minFormatted} – ${colorResult.maxFormatted}`
                    : null,
                  colorResult.tempCoeffLabel
                    ? `Temp. coeff.: ${colorResult.tempCoeffLabel}`
                    : null,
                  colorResult.bandSummary,
                ].filter(Boolean) as string[]
              : []
          }
          empty="Select band colors."
        />
        <ColorCodeMiniTable />
      </section>

      {/* Parallel */}
      <section className="space-y-3" aria-labelledby="r-par-h">
        <div>
          <h3 id="r-par-h" className="text-sm font-semibold text-accent">
            Parallel resistor calculator
          </h3>
          <p className={hintClass}>
            Enter resistances separated by commas or new lines (Ω).
          </p>
        </div>
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="r-par">
            Enter resistor values in parallel
          </label>
          <textarea
            id="r-par"
            className={textareaClass}
            value={parallel.valuesText}
            onChange={(e) => onParallelChange({ valuesText: e.target.value })}
            placeholder="10, 2.38, 3.8, 23, 21"
          />
          {errors.parallel ? (
            <p className="mt-1 text-xs text-destructive" role="alert">
              {errors.parallel}
            </p>
          ) : null}
          <button
            type="button"
            className="mt-3 h-10 rounded-lg border border-border bg-white px-3 text-xs font-medium text-accent"
            onClick={onClearParallel}
          >
            Clear parallel
          </button>
        </div>
        <ResultBlock
          title="Parallel total"
          primary={parallelResult?.totalFormatted}
          lines={
            parallelResult
              ? [
                  `${parallelResult.values.length} resistors`,
                  parallelResult.formula,
                  parallelResult.steps,
                ]
              : []
          }
          empty="Enter at least two positive resistances."
        />
      </section>

      {/* Series */}
      <section className="space-y-3" aria-labelledby="r-ser-h">
        <div>
          <h3 id="r-ser-h" className="text-sm font-semibold text-accent">
            Resistors in series calculator
          </h3>
          <p className={hintClass}>
            Enter resistances separated by commas or new lines (Ω).
          </p>
        </div>
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="r-ser">
            Enter resistor values in series
          </label>
          <textarea
            id="r-ser"
            className={textareaClass}
            value={series.valuesText}
            onChange={(e) => onSeriesChange({ valuesText: e.target.value })}
            placeholder="10, 2.38, 3.8, 23, 21"
          />
          {errors.series ? (
            <p className="mt-1 text-xs text-destructive" role="alert">
              {errors.series}
            </p>
          ) : null}
          <button
            type="button"
            className="mt-3 h-10 rounded-lg border border-border bg-white px-3 text-xs font-medium text-accent"
            onClick={onClearSeries}
          >
            Clear series
          </button>
        </div>
        <ResultBlock
          title="Series total"
          primary={seriesResult?.totalFormatted}
          lines={
            seriesResult
              ? [
                  `${seriesResult.values.length} resistors`,
                  seriesResult.formula,
                  seriesResult.steps,
                ]
              : []
          }
          empty="Enter at least two positive resistances."
        />
      </section>

      {/* Conductor */}
      <section className="space-y-3" aria-labelledby="r-cond-h">
        <div>
          <h3 id="r-cond-h" className="text-sm font-semibold text-accent">
            Resistance of a Conductor
          </h3>
          <p className={hintClass}>
            Round wire: R = L / (σ × A), A = π(d/2)². σ in S/m.
          </p>
        </div>
        <div className={sectionClass}>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="r-len">
                Length
              </label>
              <div className={shellClass}>
                <input
                  id="r-len"
                  className={inputClass}
                  inputMode="decimal"
                  value={conductor.length}
                  onChange={(e) => setConductor({ length: e.target.value })}
                />
                <select
                  className="h-11 shrink-0 border-l border-border bg-transparent px-2 text-xs outline-none"
                  aria-label="Length unit"
                  value={conductor.lengthUnit}
                  onChange={(e) =>
                    setConductor({ lengthUnit: e.target.value as LengthUnit })
                  }
                >
                  <option value="m">m</option>
                  <option value="cm">cm</option>
                  <option value="mm">mm</option>
                  <option value="km">km</option>
                  <option value="ft">ft</option>
                  <option value="in">in</option>
                </select>
              </div>
              {errors.length ? (
                <p className="mt-1 text-xs text-destructive">{errors.length}</p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="r-dia">
                Diameter
              </label>
              <div className={shellClass}>
                <input
                  id="r-dia"
                  className={inputClass}
                  inputMode="decimal"
                  value={conductor.diameter}
                  onChange={(e) => setConductor({ diameter: e.target.value })}
                />
                <select
                  className="h-11 shrink-0 border-l border-border bg-transparent px-2 text-xs outline-none"
                  aria-label="Diameter unit"
                  value={conductor.diameterUnit}
                  onChange={(e) =>
                    setConductor({
                      diameterUnit: e.target.value as DiameterUnit,
                    })
                  }
                >
                  <option value="m">m</option>
                  <option value="cm">cm</option>
                  <option value="mm">mm</option>
                  <option value="in">in</option>
                </select>
              </div>
              {errors.diameter ? (
                <p className="mt-1 text-xs text-destructive">{errors.diameter}</p>
              ) : null}
            </div>
          </div>

          <div className="mt-3">
            <label className={labelClass} htmlFor="r-mat">
              Select Material
            </label>
            <div className={shellClass}>
              <select
                id="r-mat"
                className={selectClass}
                value={conductor.material}
                onChange={(e) => {
                  const material = e.target.value as ConductorMaterial;
                  const sigma = getMaterialConductivity(material);
                  setConductor({
                    material,
                    ...(sigma != null
                      ? { conductivity: String(sigma) }
                      : {}),
                  });
                }}
              >
                {MATERIAL_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-3">
            <label className={labelClass} htmlFor="r-sig">
              Conductivity (S/m)
            </label>
            <div className={shellClass}>
              <input
                id="r-sig"
                className={inputClass}
                inputMode="decimal"
                value={conductor.conductivity}
                onChange={(e) =>
                  setConductor({
                    conductivity: e.target.value,
                    material: 'custom',
                  })
                }
              />
            </div>
            {errors.conductivity ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.conductivity}
              </p>
            ) : (
              <p className={hintClass}>
                Approximate room-temp values; edit for custom materials.
              </p>
            )}
          </div>

          {errors.form ? (
            <p className="mt-2 text-xs text-destructive">{errors.form}</p>
          ) : null}
          <button
            type="button"
            className="mt-3 h-10 rounded-lg border border-border bg-white px-3 text-xs font-medium text-accent"
            onClick={onClearConductor}
          >
            Clear conductor
          </button>
        </div>
        <ResultBlock
          title="Conductor resistance"
          primary={conductorResult?.resistanceFormatted}
          lines={
            conductorResult
              ? [
                  conductorResult.explanation,
                  `A = ${conductorResult.areaM2.toExponential(4)} m²`,
                  `σ = ${conductorResult.conductivity.toExponential(3)} S/m`,
                ]
              : []
          }
          empty="Enter length, diameter, and conductivity."
        />
      </section>

      <div className="space-y-2">
        <p className="text-xs font-medium text-muted-foreground">
          Circuit sketches
        </p>
        <ParallelCircuitDiagram />
        <SeriesCircuitDiagram />
      </div>
    </div>
  );
}

function BandPicker({
  title,
  name,
  colors,
  value,
  onChange,
}: {
  title: string;
  name: string;
  colors: readonly ResistorColor[];
  value: ResistorColor;
  onChange: (c: ResistorColor) => void;
}) {
  return (
    <div className="mt-3">
      <p className="mb-1.5 text-[13px] font-medium text-accent">{title}</p>
      <div
        className="flex flex-wrap gap-1.5"
        role="radiogroup"
        aria-label={title}
      >
        {colors.map((c) => (
          <ColorSwatch
            key={`${name}-${c}`}
            color={c}
            name={name}
            selected={value === c}
            onSelect={() => onChange(c)}
          />
        ))}
      </div>
    </div>
  );
}

function ResultBlock({
  title,
  primary,
  lines,
  empty,
}: {
  title: string;
  primary?: string | null;
  lines: string[];
  empty: string;
}) {
  return (
    <div
      className="rounded-xl border border-accent/30 bg-accent/5 px-4 py-4"
      aria-live="polite"
    >
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {title}
      </p>
      {primary ? (
        <>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
            {primary}
          </p>
          <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
            {lines.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </>
      ) : (
        <p className="mt-2 text-sm text-muted-foreground">{empty}</p>
      )}
    </div>
  );
}

function ColorCodeMiniTable() {
  const rows: ResistorColor[] = [
    'black',
    'brown',
    'red',
    'orange',
    'yellow',
    'green',
    'blue',
    'violet',
    'grey',
    'white',
    'gold',
    'silver',
  ];
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full min-w-[20rem] text-left text-xs">
        <thead className="bg-muted/40 text-muted-foreground">
          <tr>
            <th className="px-2 py-2">Color</th>
            <th className="px-2 py-2">Digit</th>
            <th className="px-2 py-2">Multiplier</th>
            <th className="px-2 py-2">Tol.</th>
            <th className="px-2 py-2">ppm/K</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((c) => {
            const m = COLOR_META[c];
            return (
              <tr key={c} className="border-t border-border">
                <td className="px-2 py-1.5">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="inline-block h-3 w-3 rounded-full border border-black/10"
                      style={{ backgroundColor: m.hex }}
                    />
                    {m.label}
                  </span>
                </td>
                <td className="px-2 py-1.5 tabular-nums">
                  {m.digit ?? '—'}
                </td>
                <td className="px-2 py-1.5 tabular-nums">
                  {m.multiplier == null
                    ? '—'
                    : m.multiplier < 1
                      ? `×${m.multiplier}`
                      : `×${m.multiplier.toLocaleString('en-US')}`}
                </td>
                <td className="px-2 py-1.5">
                  {m.tolerancePercent != null
                    ? `±${m.tolerancePercent}%`
                    : '—'}
                </td>
                <td className="px-2 py-1.5">
                  {m.tempCoeffPpm ?? '—'}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
