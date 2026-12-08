'use client';

import {
  formatBtu,
} from './calculation';
import type {
  AcBtuInput,
  AcBtuResult,
  AcClimate,
  AcInsulation,
  AcRoomType,
  AcSunExposure,
  AreaUnit,
  BtuFieldErrors,
  GeneralBtuInput,
  GeneralBtuResult,
  GeneralInsulation,
  LengthUnit,
  TempDiffUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass = `${inputClass} appearance-none`;
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  ac: AcBtuInput;
  general: GeneralBtuInput;
  acErrors: BtuFieldErrors;
  genErrors: BtuFieldErrors;
  acResult: AcBtuResult | null;
  genResult: GeneralBtuResult | null;
  onAcChange: (next: AcBtuInput) => void;
  onGeneralChange: (next: GeneralBtuInput) => void;
  onClearAc: () => void;
  onClearGeneral: () => void;
  onConvertAcArea: (unit: AreaUnit) => void;
  onConvertAcCeiling: (unit: LengthUnit) => void;
  onConvertGenLength: (unit: LengthUnit) => void;
  onConvertGenTemp: (unit: TempDiffUnit) => void;
}

export function BtuForm({
  ac,
  general,
  acErrors,
  genErrors,
  acResult,
  genResult,
  onAcChange,
  onGeneralChange,
  onClearAc,
  onClearGeneral,
  onConvertAcArea,
  onConvertAcCeiling,
  onConvertGenLength,
  onConvertGenTemp,
}: Props) {
  const setAc = (patch: Partial<AcBtuInput>) => onAcChange({ ...ac, ...patch });
  const setGen = (patch: Partial<GeneralBtuInput>) =>
    onGeneralChange({ ...general, ...patch });

  return (
    <div className="space-y-6">
      <section className="space-y-3" aria-labelledby="ac-btu-heading">
        <div>
          <h3 id="ac-btu-heading" className="text-sm font-semibold text-accent">
            AC BTU Calculator
          </h3>
          <p className={hintClass}>
            Estimate cooling capacity for a typical room from size, height,
            occupancy, room type, insulation, sun, and climate.
          </p>
        </div>

        <div className={sectionClass}>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="btu-ac-size">
                Size
              </label>
              <div className={shellClass}>
                <input
                  id="btu-ac-size"
                  className={inputClass}
                  inputMode="decimal"
                  value={ac.size}
                  onChange={(e) => setAc({ size: e.target.value })}
                  autoComplete="off"
                />
                <select
                  className="h-11 shrink-0 border-l border-border bg-transparent px-2 text-xs text-muted-foreground outline-none"
                  aria-label="Area unit"
                  value={ac.sizeUnit}
                  onChange={(e) => onConvertAcArea(e.target.value as AreaUnit)}
                >
                  <option value="sqm">m²</option>
                  <option value="sqft">ft²</option>
                </select>
              </div>
              {acErrors.acSize ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {acErrors.acSize}
                </p>
              ) : null}
            </div>

            <div>
              <label className={labelClass} htmlFor="btu-ac-ceil">
                Room Ceiling Height
              </label>
              <div className={shellClass}>
                <input
                  id="btu-ac-ceil"
                  className={inputClass}
                  inputMode="decimal"
                  value={ac.ceilingHeight}
                  onChange={(e) => setAc({ ceilingHeight: e.target.value })}
                  autoComplete="off"
                />
                <select
                  className="h-11 shrink-0 border-l border-border bg-transparent px-2 text-xs text-muted-foreground outline-none"
                  aria-label="Ceiling height unit"
                  value={ac.ceilingUnit}
                  onChange={(e) =>
                    onConvertAcCeiling(e.target.value as LengthUnit)
                  }
                >
                  <option value="m">m</option>
                  <option value="ft">ft</option>
                </select>
              </div>
              {acErrors.acCeiling ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {acErrors.acCeiling}
                </p>
              ) : null}
            </div>
          </div>

          <div className="mt-3">
            <label className={labelClass} htmlFor="btu-ac-people">
              Number of People Inside Regularly
            </label>
            <div className={shellClass}>
              <input
                id="btu-ac-people"
                className={inputClass}
                inputMode="numeric"
                value={ac.people}
                onChange={(e) => setAc({ people: e.target.value })}
                autoComplete="off"
              />
            </div>
            {acErrors.acPeople ? (
              <p className="mt-1 text-xs text-destructive" role="alert">
                {acErrors.acPeople}
              </p>
            ) : (
              <p className={hintClass}>Whole number, minimum 1.</p>
            )}
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <SelectField
              id="btu-ac-type"
              label="Type"
              value={ac.roomType}
              onChange={(v) => setAc({ roomType: v as AcRoomType })}
              options={[
                ['bedroom', 'Bedroom'],
                ['living', 'Living Room'],
                ['kitchen', 'Kitchen'],
                ['office', 'Office'],
                ['dining', 'Dining Room'],
                ['other', 'Other'],
              ]}
            />
            <SelectField
              id="btu-ac-ins"
              label="Insulation Condition"
              value={ac.insulation}
              onChange={(v) => setAc({ insulation: v as AcInsulation })}
              options={[
                ['poor', 'Poor'],
                ['average', 'Average'],
                ['good', 'Good'],
                ['excellent', 'Excellent'],
              ]}
            />
            <SelectField
              id="btu-ac-sun"
              label="Sun Exposure"
              value={ac.sunExposure}
              onChange={(v) => setAc({ sunExposure: v as AcSunExposure })}
              options={[
                ['low', 'Low'],
                ['average', 'Average'],
                ['high', 'High'],
              ]}
            />
            <SelectField
              id="btu-ac-climate"
              label="Climate"
              value={ac.climate}
              onChange={(v) => setAc({ climate: v as AcClimate })}
              options={[
                ['cold', 'Cold'],
                ['moderate', 'Moderate'],
                ['hot', 'Hot'],
                ['very-hot', 'Very Hot'],
              ]}
            />
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              className="h-10 rounded-lg border border-border bg-white px-3 text-xs font-medium text-accent hover:bg-muted/20"
              onClick={onClearAc}
            >
              Clear AC inputs
            </button>
          </div>
        </div>

        <ResultBlock
          title="Estimated Cooling Capacity"
          result={
            acResult
              ? {
                  primary: formatBtu(acResult.estimatedBtuPerHour),
                  lines: [
                    acResult.explanation,
                    `Area ${acResult.areaSqFt} sq ft · ceiling ${acResult.ceilingFt} ft · ${acResult.people} people`,
                    `Factors: insulation ${acResult.insulationFactor}, sun ${acResult.sunFactor}, climate ${acResult.climateFactor}, room ${acResult.roomTypeFactor}`,
                    `Raw ${acResult.rawBtu.toLocaleString('en-US')} → rounded ${acResult.estimatedBtuPerHour.toLocaleString('en-US')} BTU/hr`,
                  ],
                }
              : null
          }
          empty="Enter AC room details to see cooling capacity."
        />
      </section>

      <section className="space-y-3" aria-labelledby="gen-btu-heading">
        <div>
          <h3 id="gen-btu-heading" className="text-sm font-semibold text-accent">
            General Purpose AC or Heating BTU Calculator
          </h3>
          <p className={hintClass}>
            Estimate capacity from room volume, insulation, and the magnitude of
            the desired temperature change (not the final setpoint).
          </p>
        </div>

        <div className={sectionClass}>
          <div className="mb-3">
            <label className={labelClass} htmlFor="btu-gen-unit">
              Dimension units
            </label>
            <div className={shellClass}>
              <select
                id="btu-gen-unit"
                className={selectClass}
                value={general.lengthUnit}
                onChange={(e) =>
                  onConvertGenLength(e.target.value as LengthUnit)
                }
              >
                <option value="m">Meters</option>
                <option value="ft">Feet</option>
              </select>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className={labelClass} htmlFor="btu-gen-w">
                Room/House Width
              </label>
              <div className={shellClass}>
                <input
                  id="btu-gen-w"
                  className={inputClass}
                  inputMode="decimal"
                  value={general.width}
                  onChange={(e) => setGen({ width: e.target.value })}
                  autoComplete="off"
                />
              </div>
              {genErrors.genWidth ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {genErrors.genWidth}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="btu-gen-l">
                Room/House Length
              </label>
              <div className={shellClass}>
                <input
                  id="btu-gen-l"
                  className={inputClass}
                  inputMode="decimal"
                  value={general.length}
                  onChange={(e) => setGen({ length: e.target.value })}
                  autoComplete="off"
                />
              </div>
              {genErrors.genLength ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {genErrors.genLength}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="btu-gen-h">
                Ceiling Height
              </label>
              <div className={shellClass}>
                <input
                  id="btu-gen-h"
                  className={inputClass}
                  inputMode="decimal"
                  value={general.ceilingHeight}
                  onChange={(e) => setGen({ ceilingHeight: e.target.value })}
                  autoComplete="off"
                />
              </div>
              {genErrors.genCeiling ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {genErrors.genCeiling}
                </p>
              ) : null}
            </div>
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <SelectField
              id="btu-gen-ins"
              label="Insulation Condition"
              value={general.insulation}
              onChange={(v) => setGen({ insulation: v as GeneralInsulation })}
              options={[
                ['poor', 'Poor'],
                ['normal', 'Normal'],
                ['good', 'Good'],
                ['excellent', 'Excellent'],
              ]}
            />
            <div>
              <label className={labelClass} htmlFor="btu-gen-temp">
                Desired Temperature Increase or Decrease
              </label>
              <div className={shellClass}>
                <input
                  id="btu-gen-temp"
                  className={inputClass}
                  inputMode="decimal"
                  value={general.tempDiff}
                  onChange={(e) => setGen({ tempDiff: e.target.value })}
                  autoComplete="off"
                />
                <select
                  className="h-11 shrink-0 border-l border-border bg-transparent px-2 text-xs text-muted-foreground outline-none"
                  aria-label="Temperature difference unit"
                  value={general.tempUnit}
                  onChange={(e) =>
                    onConvertGenTemp(e.target.value as TempDiffUnit)
                  }
                >
                  <option value="c">°C</option>
                  <option value="f">°F</option>
                </select>
              </div>
              {genErrors.genTempDiff ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {genErrors.genTempDiff}
                </p>
              ) : (
                <p className={hintClass}>
                  Enter the change magnitude (e.g. 10°C), not the target room
                  temperature.
                </p>
              )}
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              className="h-10 rounded-lg border border-border bg-white px-3 text-xs font-medium text-accent hover:bg-muted/20"
              onClick={onClearGeneral}
            >
              Clear general inputs
            </button>
          </div>
        </div>

        <ResultBlock
          title="Estimated Heating/Cooling Requirement"
          result={
            genResult
              ? {
                  primary: formatBtu(genResult.estimatedBtuPerHour),
                  lines: [
                    genResult.explanation,
                    `Volume ${genResult.volumeM3} m³ · ΔT ${genResult.tempDiffC} °C · insulation ${genResult.insulation}`,
                    `Thermal load ${genResult.watts.toLocaleString('en-US')} W → ${genResult.rawBtuPerHour.toLocaleString('en-US')} BTU/hr raw`,
                  ],
                }
              : null
          }
          empty="Enter dimensions and temperature difference to see capacity."
        />
      </section>
    </div>
  );
}

function SelectField({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly (readonly [string, string])[];
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className={shellClass}>
        <select
          id={id}
          className={selectClass}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        >
          {options.map(([v, text]) => (
            <option key={v} value={v}>
              {text}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

function ResultBlock({
  title,
  result,
  empty,
}: {
  title: string;
  result: { primary: string; lines: string[] } | null;
  empty: string;
}) {
  return (
    <div className="rounded-xl border border-accent/30 bg-accent/5 px-4 py-4" aria-live="polite">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {title}
      </p>
      {result ? (
        <>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
            {result.primary}
          </p>
          <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
            {result.lines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </>
      ) : (
        <p className="mt-2 text-sm text-muted-foreground">{empty}</p>
      )}
    </div>
  );
}
