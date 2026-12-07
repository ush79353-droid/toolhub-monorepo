'use client';

import {
  ASSEMBLY_TYPES,
  GUIDANCE_NOTE,
  LENGTH_UNITS,
  VOLUME_UNITS,
  type AssemblyType,
  type DimensionMode,
  type LengthUnit,
  type SpeakerBoxFieldErrors,
  type SpeakerBoxInput,
  type SpeakerBoxResult,
  type VolumeUnit,
  type YesNo,
} from './types';
import { EnclosureDiagram, PanelDiagrams } from './SpeakerBoxDiagrams';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: SpeakerBoxInput;
  errors: SpeakerBoxFieldErrors;
  result: SpeakerBoxResult | null;
  onChange: (next: SpeakerBoxInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function SpeakerBoxForm({ input, errors, result, onChange }: Props) {
  const patch = (partial: Partial<SpeakerBoxInput>) => {
    onChange({ ...input, ...partial });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className="text-sm font-semibold text-accent">Input values</h3>

        <div>
          <label className={labelClass} htmlFor="sb-assembly">
            Assembly type
          </label>
          <select
            id="sb-assembly"
            className={selectClass}
            value={input.assembly}
            onChange={(e) =>
              patch({ assembly: e.target.value as AssemblyType })
            }
          >
            {ASSEMBLY_TYPES.map((a) => (
              <option key={a.id} value={a.id}>
                {a.label}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-muted-foreground">
            {ASSEMBLY_TYPES.find((a) => a.id === input.assembly)?.description}
          </p>
        </div>

        <EnclosureDiagram assembly={input.assembly} />

        <div>
          <label className={labelClass} htmlFor="sb-mode">
            Dimension mode
          </label>
          <select
            id="sb-mode"
            className={selectClass}
            value={input.dimensionMode}
            onChange={(e) =>
              patch({ dimensionMode: e.target.value as DimensionMode })
            }
          >
            <option value="external">External overall sizes</option>
            <option value="internal">Internal cavity sizes</option>
          </select>
        </div>

        <div className="grid grid-cols-[1fr_5.5rem] gap-2">
          <div>
            <label className={labelClass} htmlFor="sb-h">
              Height (H)
            </label>
            <input
              id="sb-h"
              className={inputClass}
              inputMode="decimal"
              value={input.height}
              onChange={(e) => patch({ height: e.target.value })}
              aria-invalid={Boolean(errors.height)}
            />
            <FieldError message={errors.height} />
          </div>
          <div>
            <label className={labelClass} htmlFor="sb-lu">
              Unit
            </label>
            <select
              id="sb-lu"
              className={selectClass}
              value={input.lengthUnit}
              onChange={(e) =>
                patch({ lengthUnit: e.target.value as LengthUnit })
              }
            >
              {LENGTH_UNITS.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.short}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="sb-w">
            Width (W)
          </label>
          <input
            id="sb-w"
            className={inputClass}
            inputMode="decimal"
            value={input.width}
            onChange={(e) => patch({ width: e.target.value })}
            aria-invalid={Boolean(errors.width)}
          />
          <FieldError message={errors.width} />
        </div>

        <div>
          <label className={labelClass} htmlFor="sb-d">
            Depth (D)
          </label>
          <input
            id="sb-d"
            className={inputClass}
            inputMode="decimal"
            value={input.depth}
            onChange={(e) => patch({ depth: e.target.value })}
            aria-invalid={Boolean(errors.depth)}
          />
          <FieldError message={errors.depth} />
        </div>

        <div>
          <label className={labelClass} htmlFor="sb-t">
            Case wall thickness (t)
          </label>
          <input
            id="sb-t"
            className={inputClass}
            inputMode="decimal"
            value={input.thickness}
            onChange={(e) => patch({ thickness: e.target.value })}
            aria-invalid={Boolean(errors.thickness)}
          />
          <FieldError message={errors.thickness} />
        </div>

        <div>
          <label className={labelClass} htmlFor="sb-ported">
            Are you making a ported speaker box?
          </label>
          <select
            id="sb-ported"
            className={selectClass}
            value={input.ported}
            onChange={(e) => patch({ ported: e.target.value as YesNo })}
          >
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </div>

        {input.ported === 'yes' ? (
          <div>
            <label className={labelClass} htmlFor="sb-port-disp">
              Port displacement
            </label>
            <div className="grid grid-cols-[1fr_5.5rem] gap-2">
              <input
                id="sb-port-disp"
                className={inputClass}
                inputMode="decimal"
                value={input.portDisplacement}
                onChange={(e) =>
                  patch({ portDisplacement: e.target.value })
                }
                placeholder="optional"
                aria-invalid={Boolean(errors.portDisplacement)}
              />
              <select
                className={selectClass}
                value={input.displacementUnit}
                onChange={(e) =>
                  patch({
                    displacementUnit: e.target.value as VolumeUnit,
                  })
                }
                aria-label="Displacement unit"
              >
                {VOLUME_UNITS.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.short}
                  </option>
                ))}
              </select>
            </div>
            <FieldError message={errors.portDisplacement} />
          </div>
        ) : null}

        <div>
          <label className={labelClass} htmlFor="sb-driver">
            Already have a speaker driver?
          </label>
          <select
            id="sb-driver"
            className={selectClass}
            value={input.hasDriver}
            onChange={(e) => patch({ hasDriver: e.target.value as YesNo })}
          >
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </div>

        {input.hasDriver === 'yes' ? (
          <div>
            <label className={labelClass} htmlFor="sb-driver-disp">
              Driver displacement
            </label>
            <div className="grid grid-cols-[1fr_5.5rem] gap-2">
              <input
                id="sb-driver-disp"
                className={inputClass}
                inputMode="decimal"
                value={input.driverDisplacement}
                onChange={(e) =>
                  patch({ driverDisplacement: e.target.value })
                }
                placeholder="optional"
                aria-invalid={Boolean(errors.driverDisplacement)}
              />
              <select
                className={selectClass}
                value={input.displacementUnit}
                onChange={(e) =>
                  patch({
                    displacementUnit: e.target.value as VolumeUnit,
                  })
                }
                aria-label="Driver displacement unit"
              >
                {VOLUME_UNITS.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.short}
                  </option>
                ))}
              </select>
            </div>
            <FieldError message={errors.driverDisplacement} />
            <p className="mt-1 text-xs text-muted-foreground">
              Leave blank if unknown — net volume then equals gross geometric
              volume.
            </p>
          </div>
        ) : null}

        <div>
          <label className={labelClass} htmlFor="sb-brace">
            Bracing displacement (optional)
          </label>
          <input
            id="sb-brace"
            className={inputClass}
            inputMode="decimal"
            value={input.bracingDisplacement}
            onChange={(e) =>
              patch({ bracingDisplacement: e.target.value })
            }
            placeholder="0"
            aria-invalid={Boolean(errors.bracingDisplacement)}
          />
          <FieldError message={errors.bracingDisplacement} />
        </div>
      </div>

      <div className={`${outClass} space-y-3`}>
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h3 className="text-sm font-semibold text-accent">
            Volume & panel dimensions
          </h3>
          <div className="min-w-[7.5rem]">
            <label className="sr-only" htmlFor="sb-vu">
              Volume unit
            </label>
            <select
              id="sb-vu"
              className={selectClass}
              value={input.volumeUnit}
              onChange={(e) =>
                patch({ volumeUnit: e.target.value as VolumeUnit })
              }
            >
              {VOLUME_UNITS.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {result ? (
          <>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Internal volume of the box (gross)
              </p>
              <p className="mt-1 font-mono text-xl font-semibold text-accent">
                {result.grossVolumeLabel}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Net usable: {result.netVolumeLabel}
              </p>
            </div>
            <p className="text-sm text-muted-foreground">
              Internal: {result.internalLabel.h} × {result.internalLabel.w} ×{' '}
              {result.internalLabel.d}
              <br />
              External: {result.externalLabel.h} × {result.externalLabel.w} ×{' '}
              {result.externalLabel.d}
            </p>
            <PanelDiagrams assembly={result.assembly} panels={result.panels} />
            <ul className="space-y-2 text-sm text-accent">
              {result.panels.map((p) => (
                <li
                  key={p.id}
                  className="rounded-lg border border-border/60 bg-white/70 px-3 py-2"
                >
                  <span className="font-medium">
                    {p.label} (×{p.count})
                  </span>
                  <span className="mt-0.5 block font-mono text-muted-foreground">
                    {p.dimALabel} × {p.dimBLabel}
                  </span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted-foreground">
              {result.interpretation}
            </p>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">
            Enter dimensions and thickness to calculate volume and cut sizes.
          </p>
        )}
      </div>
    </div>
  );
}
