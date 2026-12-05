'use client';

import type { ReactNode } from 'react';
import {
  GUIDANCE_NOTE,
  type AzimuthFieldErrors,
  type AzimuthInput,
  type AzimuthResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 pr-12 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'rounded-lg border border-border bg-muted/30 px-3 py-2.5 text-sm text-accent';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Section({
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
    <div className="rounded-xl border border-border bg-muted/10">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-sm font-semibold text-accent"
        aria-expanded={open}
      >
        <span>{title}</span>
        <span className="text-muted-foreground" aria-hidden>
          {open ? '−' : '+'}
        </span>
      </button>
      {open ? (
        <div className="space-y-3 border-t border-border px-3 py-3">
          {children}
        </div>
      ) : null}
    </div>
  );
}

function DegField({
  id,
  label,
  value,
  error,
  hint,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  hint: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type="text"
          inputMode="decimal"
          className={inputClass}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
        />
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
          deg
        </span>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
      <FieldError message={error} />
    </div>
  );
}

interface Props {
  input: AzimuthInput;
  errors: AzimuthFieldErrors;
  result: AzimuthResult | null;
  sectionOpen: {
    start: boolean;
    end: boolean;
    azimuth: boolean;
  };
  onChange: (next: AzimuthInput) => void;
  onSectionToggle: (key: 'start' | 'end' | 'azimuth') => void;
}

export function AzimuthForm({
  input,
  errors,
  result,
  sectionOpen,
  onChange,
  onSectionToggle,
}: Props) {
  const set = (patch: Partial<AzimuthInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <Section
        title="Starting point"
        open={sectionOpen.start}
        onToggle={() => onSectionToggle('start')}
      >
        <DegField
          id="az-start-lat"
          label="Latitude"
          value={input.startLatitude}
          error={errors.startLatitude}
          hint="−90° to +90°"
          onChange={(v) => set({ startLatitude: v })}
        />
        <DegField
          id="az-start-lon"
          label="Longitude"
          value={input.startLongitude}
          error={errors.startLongitude}
          hint="−180° to +180°"
          onChange={(v) => set({ startLongitude: v })}
        />
      </Section>

      <Section
        title="Final point"
        open={sectionOpen.end}
        onToggle={() => onSectionToggle('end')}
      >
        <DegField
          id="az-end-lat"
          label="Latitude"
          value={input.endLatitude}
          error={errors.endLatitude}
          hint="−90° to +90°"
          onChange={(v) => set({ endLatitude: v })}
        />
        <DegField
          id="az-end-lon"
          label="Longitude"
          value={input.endLongitude}
          error={errors.endLongitude}
          hint="−180° to +180°"
          onChange={(v) => set({ endLongitude: v })}
        />
      </Section>

      <Section
        title="Azimuth"
        open={sectionOpen.azimuth}
        onToggle={() => onSectionToggle('azimuth')}
      >
        {result ? (
          <div className="space-y-3">
            <div>
              <p className={labelClass}>Distance</p>
              <div className={outClass}>
                <p className="text-lg font-semibold tabular-nums text-primary">
                  {result.distanceFormatted}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Great-circle (Haversine), R = 6371.0088 km
                </p>
              </div>
            </div>
            <div>
              <p className={labelClass}>Azimuth</p>
              <div className={outClass}>
                <p className="text-lg font-semibold tabular-nums text-primary">
                  {result.azimuthFormatted}
                  {result.azimuthDeg != null ? (
                    <span className="ml-1 text-sm font-medium text-muted-foreground">
                      deg
                    </span>
                  ) : null}
                </p>
                {result.statusMessage ? (
                  <p className="mt-1 text-xs text-amber-800" role="status">
                    {result.statusMessage}
                  </p>
                ) : (
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Initial bearing clockwise from true north
                  </p>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className={outClass}>
            <p className="text-sm text-muted-foreground">
              Enter valid start and end coordinates to see distance and
              azimuth.
            </p>
          </div>
        )}
      </Section>
    </div>
  );
}
