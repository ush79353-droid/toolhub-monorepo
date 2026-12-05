'use client';

import type { ReactNode } from 'react';
import {
  GUIDANCE_NOTE,
  type CableImpedanceInput,
  type CableImpedanceResult,
  type CableType,
  type CiFieldErrors,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: CableImpedanceInput;
  errors: CiFieldErrors;
  result: CableImpedanceResult | null;
  onChange: (next: CableImpedanceInput) => void;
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

function CoaxialDiagram() {
  return (
    <svg
      viewBox="0 0 280 160"
      className="mx-auto h-auto w-full max-w-sm"
      role="img"
      aria-label="Coaxial cable cross-section with diameters d and D"
    >
      <rect x="8" y="20" width="160" height="120" rx="8" fill="#F5D76E" stroke="#1a1a1a" strokeWidth="2" />
      <circle cx="88" cy="80" r="48" fill="#F8E9A1" stroke="#1a1a1a" strokeWidth="2" />
      <circle cx="88" cy="80" r="28" fill="#fff8dc" stroke="#1a1a1a" strokeWidth="1.5" />
      <circle cx="88" cy="80" r="8" fill="#1a1a1a" />
      <line x1="88" y1="80" x2="136" y2="80" stroke="#1a1a1a" strokeWidth="1.2" strokeDasharray="3 2" />
      <line x1="88" y1="80" x2="116" y2="80" stroke="#c0392b" strokeWidth="1.5" />
      <text x="175" y="55" fontSize="12" fill="#1a1a1a">
        D — shield ID
      </text>
      <text x="175" y="90" fontSize="12" fill="#c0392b">
        d — conductor
      </text>
      <text x="175" y="125" fontSize="11" fill="#555">
        εr dielectric
      </text>
    </svg>
  );
}

function TwistedPairDiagram() {
  return (
    <svg
      viewBox="0 0 280 140"
      className="mx-auto h-auto w-full max-w-sm"
      role="img"
      aria-label="Twisted-pair conductors with diameter d and spacing s"
    >
      <path
        d="M30 70 C60 30, 90 110, 120 70 S180 30, 210 70 S250 110, 260 70"
        fill="none"
        stroke="#F5D76E"
        strokeWidth="14"
        strokeLinecap="round"
      />
      <path
        d="M30 70 C60 110, 90 30, 120 70 S180 110, 210 70 S250 30, 260 70"
        fill="none"
        stroke="#2c3e50"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <circle cx="120" cy="55" r="8" fill="#1a1a1a" />
      <circle cx="120" cy="85" r="8" fill="#1a1a1a" />
      <line x1="120" y1="55" x2="120" y2="85" stroke="#c0392b" strokeWidth="1.5" />
      <text x="140" y="50" fontSize="12" fill="#1a1a1a">
        d
      </text>
      <text x="140" y="80" fontSize="12" fill="#c0392b">
        s
      </text>
      <text x="40" y="130" fontSize="11" fill="#555">
        Idealized two-wire geometry
      </text>
    </svg>
  );
}

export function CableImpedanceForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<CableImpedanceInput>) =>
    onChange({ ...input, ...partial });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <Accordion
        title="Cable properties"
        open={input.propertiesOpen}
        onToggle={() => patch({ propertiesOpen: !input.propertiesOpen })}
      >
        <div className={sectionClass}>
          <p className={labelClass}>Cable Type</p>
          <div className="flex flex-col gap-2 sm:flex-row sm:gap-4">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
              <input
                type="radio"
                name="ci-type"
                checked={input.cableType === 'coaxial'}
                onChange={() =>
                  patch({ cableType: 'coaxial' as CableType })
                }
                className="accent-primary"
              />
              Coaxial
            </label>
            <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
              <input
                type="radio"
                name="ci-type"
                checked={input.cableType === 'twisted-pair'}
                onChange={() =>
                  patch({ cableType: 'twisted-pair' as CableType })
                }
                className="accent-primary"
              />
              Twisted Pair
            </label>
          </div>
        </div>

        <div className={sectionClass}>
          {input.cableType === 'coaxial' ? (
            <CoaxialDiagram />
          ) : (
            <TwistedPairDiagram />
          )}
        </div>

        {input.cableType === 'coaxial' ? (
          <>
            <div className={sectionClass}>
              <label className={labelClass} htmlFor="ci-d">
                Inner conductor diameter (d)
              </label>
              <div className="grid grid-cols-[1fr_auto] items-center gap-2">
                <input
                  id="ci-d"
                  className={inputClass}
                  value={input.conductorDiameter}
                  onChange={(e) =>
                    patch({ conductorDiameter: e.target.value })
                  }
                  inputMode="decimal"
                />
                <span className="text-sm text-muted-foreground">mm</span>
              </div>
              <FieldError message={errors.conductorDiameter} />
            </div>
            <div className={sectionClass}>
              <label className={labelClass} htmlFor="ci-D">
                Inner diameter of surface shield (D)
              </label>
              <div className="grid grid-cols-[1fr_auto] items-center gap-2">
                <input
                  id="ci-D"
                  className={inputClass}
                  value={input.shieldInnerDiameter}
                  onChange={(e) =>
                    patch({ shieldInnerDiameter: e.target.value })
                  }
                  inputMode="decimal"
                />
                <span className="text-sm text-muted-foreground">mm</span>
              </div>
              <FieldError message={errors.shieldInnerDiameter} />
            </div>
          </>
        ) : (
          <>
            <div className={sectionClass}>
              <label className={labelClass} htmlFor="ci-td">
                Conductor diameter (d)
              </label>
              <div className="grid grid-cols-[1fr_auto] items-center gap-2">
                <input
                  id="ci-td"
                  className={inputClass}
                  value={input.conductorDiameter}
                  onChange={(e) =>
                    patch({ conductorDiameter: e.target.value })
                  }
                  inputMode="decimal"
                />
                <span className="text-sm text-muted-foreground">mm</span>
              </div>
              <FieldError message={errors.conductorDiameter} />
            </div>
            <div className={sectionClass}>
              <label className={labelClass} htmlFor="ci-s">
                Center-to-center spacing (s)
              </label>
              <div className="grid grid-cols-[1fr_auto] items-center gap-2">
                <input
                  id="ci-s"
                  className={inputClass}
                  value={input.centerSpacing}
                  onChange={(e) =>
                    patch({ centerSpacing: e.target.value })
                  }
                  inputMode="decimal"
                />
                <span className="text-sm text-muted-foreground">mm</span>
              </div>
              <FieldError message={errors.centerSpacing} />
            </div>
          </>
        )}

        <div className={sectionClass}>
          <label className={labelClass} htmlFor="ci-er">
            Substrate dielectric relative permittivity (εr)
          </label>
          <input
            id="ci-er"
            className={inputClass}
            value={input.relativePermittivity}
            onChange={(e) =>
              patch({ relativePermittivity: e.target.value })
            }
            inputMode="decimal"
            placeholder="2.25"
          />
          <p className="mt-1 text-xs text-muted-foreground">
            Relative permittivity of the homogeneous dielectric (εr &gt; 0).
          </p>
          <FieldError message={errors.relativePermittivity} />
        </div>

        <div className={sectionClass}>
          <label className={labelClass} htmlFor="ci-L">
            Cable length (optional)
          </label>
          <div className="grid grid-cols-[1fr_auto] items-center gap-2">
            <input
              id="ci-L"
              className={inputClass}
              value={input.cableLength}
              onChange={(e) => patch({ cableLength: e.target.value })}
              inputMode="decimal"
              placeholder="e.g. 10"
            />
            <span className="text-sm text-muted-foreground">m</span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Used only for total propagation delay.
          </p>
          <FieldError message={errors.cableLength} />
        </div>
      </Accordion>

      <Accordion
        title="Results"
        open={input.resultsOpen}
        onToggle={() => patch({ resultsOpen: !input.resultsOpen })}
      >
        <div className={outClass}>
          <label className={labelClass} htmlFor="ci-z">
            Impedance
          </label>
          <input
            id="ci-z"
            className={resultInputClass}
            value={result?.displayZ ?? ''}
            readOnly
            disabled
          />
        </div>
        <div className={outClass}>
          <label className={labelClass} htmlFor="ci-c">
            Capacitance
          </label>
          <input
            id="ci-c"
            className={resultInputClass}
            value={result?.displayC ?? ''}
            readOnly
            disabled
          />
        </div>
        <div className={outClass}>
          <label className={labelClass} htmlFor="ci-delay">
            Delay
          </label>
          <input
            id="ci-delay"
            className={resultInputClass}
            value={result?.displayDelay ?? ''}
            readOnly
            disabled
          />
          {result?.totalDelayNs != null ? (
            <p className="mt-1 text-xs text-muted-foreground">
              Total delay: {Number(result.totalDelayNs.toPrecision(6))} ns
            </p>
          ) : null}
        </div>
        <div className={outClass}>
          <label className={labelClass} htmlFor="ci-l">
            Inductance
          </label>
          <input
            id="ci-l"
            className={resultInputClass}
            value={result?.displayL ?? ''}
            readOnly
            disabled
          />
        </div>
        <div className={outClass}>
          <label className={labelClass} htmlFor="ci-fc">
            Cutoff frequency
          </label>
          <input
            id="ci-fc"
            className={resultInputClass}
            value={result?.cutoffLabel ?? ''}
            readOnly
            disabled
          />
          <p className="mt-1 text-xs text-muted-foreground">
            TEM models have no conventional TEM cutoff (GHz N/A).
          </p>
        </div>
        {result ? (
          <p className="text-xs text-muted-foreground">
            {result.explanation}
          </p>
        ) : null}
      </Accordion>
    </div>
  );
}
