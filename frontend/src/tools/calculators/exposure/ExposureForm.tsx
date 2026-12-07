'use client';

import type { ReactNode } from 'react';
import {
  formatShutterSeconds,
  formatStops,
} from './calculation';
import {
  APERTURE_PRESETS,
  COMPENSATION_PRESETS,
  GUIDANCE_NOTE,
  ISO_PRESETS,
  REF_APERTURE,
  REF_ISO,
  REF_SHUTTER_S,
  SHUTTER_PRESETS_S,
  type ExposureFieldErrors,
  type ExposureInput,
  type ExposureResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent outline-none';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: ExposureInput;
  errors: ExposureFieldErrors;
  result: ExposureResult | null;
  onChange: (next: ExposureInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Accordion({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-muted/15">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-2 px-3.5 py-3 text-left text-[13px] font-semibold text-accent sm:px-4"
        aria-expanded={open}
        onClick={onToggle}
      >
        <span>{title}</span>
        <span
          className={`inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-white text-xs transition-transform ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden
        >
          ▾
        </span>
      </button>
      {open ? (
        <div className="space-y-3.5 border-t border-border px-3.5 pb-3.5 pt-3 sm:px-4">
          {children}
        </div>
      ) : null}
    </div>
  );
}

function BiasBadge({ bias }: { bias: ExposureResult['exposureBias'] }) {
  const map = {
    underexposed: {
      label: 'Underexposed vs reference',
      className: 'bg-sky-50 text-sky-900 ring-sky-200',
    },
    balanced: {
      label: 'Near reference exposure',
      className: 'bg-emerald-50 text-emerald-900 ring-emerald-200',
    },
    overexposed: {
      label: 'Overexposed vs reference',
      className: 'bg-amber-50 text-amber-900 ring-amber-200',
    },
  } as const;
  const row = map[bias];
  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ${row.className}`}
    >
      {row.label}
    </span>
  );
}

export function ExposureForm({ input, errors, result, onChange }: Props) {
  const patch = (partial: Partial<ExposureInput>) =>
    onChange({ ...input, ...partial });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <Accordion
        title="Aperture opening settings"
        open={input.apertureOpen}
        onToggle={() => patch({ apertureOpen: !input.apertureOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="ex-ap">
            Aperture (f-number)
          </label>
          <div className="grid grid-cols-[1fr_auto] gap-2">
            <input
              id="ex-ap"
              className={inputClass}
              value={input.aperture}
              onChange={(e) => patch({ aperture: e.target.value })}
              inputMode="decimal"
            />
            <select
              className={selectClass}
              aria-label="Aperture presets"
              value=""
              onChange={(e) => {
                if (e.target.value) patch({ aperture: e.target.value });
              }}
            >
              <option value="">Presets</option>
              {APERTURE_PRESETS.map((a) => (
                <option key={a} value={String(a)}>
                  f/{a}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.aperture} />
        </div>
        <div>
          <label className={labelClass} htmlFor="ex-fl">
            Focal length (mm, optional)
          </label>
          <input
            id="ex-fl"
            className={inputClass}
            value={input.focalLength}
            onChange={(e) => patch({ focalLength: e.target.value })}
            inputMode="decimal"
            placeholder="e.g. 50"
          />
          <FieldError message={errors.focalLength} />
          <p className="mt-1 text-xs text-muted-foreground">
            Focal length does not change EV; kept for context only.
          </p>
        </div>
      </Accordion>

      <Accordion
        title="Shutter speed settings"
        open={input.shutterOpen}
        onToggle={() => patch({ shutterOpen: !input.shutterOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="ex-sh">
            Shutter / exposure time (s)
          </label>
          <div className="grid grid-cols-[1fr_auto] gap-2">
            <input
              id="ex-sh"
              className={inputClass}
              value={input.shutterSeconds}
              onChange={(e) => patch({ shutterSeconds: e.target.value })}
              inputMode="decimal"
              placeholder="1/125"
            />
            <select
              className={selectClass}
              aria-label="Shutter presets"
              value=""
              onChange={(e) => {
                if (e.target.value) patch({ shutterSeconds: e.target.value });
              }}
            >
              <option value="">Presets</option>
              {SHUTTER_PRESETS_S.map((t) => (
                <option key={t} value={String(t)}>
                  {formatShutterSeconds(t)}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.shutterSeconds} />
        </div>
      </Accordion>

      <Accordion
        title="ISO sensitivity settings"
        open={input.isoOpen}
        onToggle={() => patch({ isoOpen: !input.isoOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="ex-iso">
            ISO sensitivity
          </label>
          <div className="grid grid-cols-[1fr_auto] gap-2">
            <input
              id="ex-iso"
              className={inputClass}
              value={input.iso}
              onChange={(e) => patch({ iso: e.target.value })}
              inputMode="decimal"
            />
            <select
              className={selectClass}
              aria-label="ISO presets"
              value=""
              onChange={(e) => {
                if (e.target.value) patch({ iso: e.target.value });
              }}
            >
              <option value="">Presets</option>
              {ISO_PRESETS.map((iso) => (
                <option key={iso} value={String(iso)}>
                  ISO {iso}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.iso} />
        </div>
        <div>
          <label className={labelClass} htmlFor="ex-nd">
            ND filter optical density (optional)
          </label>
          <input
            id="ex-nd"
            className={inputClass}
            value={input.ndOpticalDensity}
            onChange={(e) => patch({ ndOpticalDensity: e.target.value })}
            inputMode="decimal"
            placeholder="0 = none; 0.3 ≈ 1 stop"
          />
          <FieldError message={errors.ndOpticalDensity} />
        </div>
        <div>
          <label className={labelClass} htmlFor="ex-comp">
            Exposure compensation (EV)
          </label>
          <div className="grid grid-cols-[1fr_auto] gap-2">
            <input
              id="ex-comp"
              className={inputClass}
              value={input.compensationEv}
              onChange={(e) => patch({ compensationEv: e.target.value })}
              inputMode="decimal"
            />
            <select
              className={selectClass}
              aria-label="Compensation presets"
              value=""
              onChange={(e) => {
                if (e.target.value) patch({ compensationEv: e.target.value });
              }}
            >
              <option value="">Presets</option>
              {COMPENSATION_PRESETS.map((c) => (
                <option key={c} value={String(c)}>
                  {c > 0 ? `+${c}` : String(c)} EV
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.compensationEv} />
        </div>
      </Accordion>

      <div className={`${outClass} space-y-3`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-accent">Results</p>
          {result ? <BiasBadge bias={result.exposureBias} /> : null}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className="text-xs text-muted-foreground">EV @ ISO 100</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={result ? Number(result.ev100.toPrecision(5)) : ''}
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">EV @ selected ISO</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={result ? Number(result.evIso.toPrecision(5)) : ''}
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Aperture contribution</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={result ? formatStops(result.apertureStops) : ''}
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Shutter contribution</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={result ? formatStops(result.shutterStops) : ''}
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">ISO contribution</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={result ? formatStops(result.isoStops) : ''}
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">ND contribution</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={result ? formatStops(result.ndStops) : ''}
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">
              Exposure difference (vs ref)
            </p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={result ? formatStops(result.deltaEv) : ''}
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">
              Final adjustment (+ comp + ND)
            </p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={result ? formatStops(result.finalAdjustmentEv) : ''}
            />
          </div>
        </div>
        <p className="text-xs text-muted-foreground">
          Reference: f/{REF_APERTURE} · {formatShutterSeconds(REF_SHUTTER_S)} ·
          ISO {REF_ISO}. Positive net = brighter than reference.
        </p>
        {result?.explanation ? (
          <p className="text-sm text-accent">{result.explanation}</p>
        ) : null}
        {result?.equivalentHint ? (
          <p className="text-sm text-muted-foreground">{result.equivalentHint}</p>
        ) : null}
      </div>

      {result ? (
        <div
          className="rounded-xl border border-border bg-white p-3"
          role="img"
          aria-label="Exposure triangle: aperture, shutter, ISO"
        >
          <svg viewBox="0 0 280 180" className="mx-auto h-auto w-full max-w-xs">
            <polygon
              points="140,20 250,160 30,160"
              fill="rgba(8,126,139,0.08)"
              stroke="#087E8B"
              strokeWidth="2"
            />
            <text
              x="140"
              y="48"
              textAnchor="middle"
              className="fill-accent"
              fontSize="11"
              fontWeight="600"
            >
              Aperture f/{result.aperture}
            </text>
            <text
              x="70"
              y="150"
              textAnchor="middle"
              className="fill-accent"
              fontSize="11"
              fontWeight="600"
            >
              Shutter
            </text>
            <text
              x="70"
              y="164"
              textAnchor="middle"
              className="fill-slate-500"
              fontSize="9"
            >
              {formatShutterSeconds(result.shutterSeconds)}
            </text>
            <text
              x="210"
              y="150"
              textAnchor="middle"
              className="fill-accent"
              fontSize="11"
              fontWeight="600"
            >
              ISO {result.iso}
            </text>
            <text
              x="140"
              y="110"
              textAnchor="middle"
              className="fill-primary"
              fontSize="12"
              fontWeight="700"
            >
              EV {Number(result.evIso.toPrecision(4))}
            </text>
          </svg>
        </div>
      ) : null}
    </div>
  );
}
