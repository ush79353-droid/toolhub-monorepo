'use client';

import { convertRawToScaled } from './calculation';
import { SECTION_MAX } from './conversion-tables';
import {
  GUIDANCE_NOTE,
  rawOptions,
  type ActScoreFieldErrors,
  type ActScoreInput,
  type ActScoreResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: ActScoreInput;
  errors: ActScoreFieldErrors;
  result: ActScoreResult | null;
  incomplete: boolean;
  onEdit: (patch: Partial<ActScoreInput>) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function ScaledHint({
  section,
  raw,
}: {
  section: 'english' | 'math' | 'reading' | 'science';
  raw: string;
}) {
  if (!raw.trim()) return null;
  const n = Number(raw);
  if (!Number.isInteger(n)) return null;
  const scaled = convertRawToScaled(section, n);
  if (scaled == null) return null;
  return (
    <p className="mt-1 text-xs text-muted-foreground">
      Estimated scaled: {scaled}
    </p>
  );
}

function RawSelect({
  id,
  label,
  value,
  max,
  section,
  error,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  max: number;
  section: 'english' | 'math' | 'reading' | 'science';
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className={sectionClass}>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <select
        id={id}
        className={selectClass}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">Select</option>
        {rawOptions(max).map((n) => (
          <option key={n} value={String(n)}>
            {n}
          </option>
        ))}
      </select>
      <ScaledHint section={section} raw={value} />
      <FieldError message={error} />
    </div>
  );
}

export function ActScoreForm({
  input,
  errors,
  result,
  incomplete,
  onEdit,
}: Props) {
  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <RawSelect
        id="act-eng"
        label="English raw score"
        value={input.englishRaw}
        max={SECTION_MAX.english}
        section="english"
        error={errors.englishRaw}
        onChange={(v) => onEdit({ englishRaw: v })}
      />
      <RawSelect
        id="act-math"
        label="Mathematics raw score"
        value={input.mathRaw}
        max={SECTION_MAX.math}
        section="math"
        error={errors.mathRaw}
        onChange={(v) => onEdit({ mathRaw: v })}
      />
      <RawSelect
        id="act-read"
        label="Reading raw score"
        value={input.readingRaw}
        max={SECTION_MAX.reading}
        section="reading"
        error={errors.readingRaw}
        onChange={(v) => onEdit({ readingRaw: v })}
      />
      <RawSelect
        id="act-sci"
        label="Science raw score"
        value={input.scienceRaw}
        max={SECTION_MAX.science}
        section="science"
        error={errors.scienceRaw}
        onChange={(v) => onEdit({ scienceRaw: v })}
      />

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="act-comp">
          Composite ACT score
        </label>
        <input
          id="act-comp"
          className={resultInputClass}
          readOnly
          value={result ? String(result.composite) : ''}
          placeholder={incomplete ? 'Complete all four sections' : ''}
        />
      </div>

      <div className={outClass}>
        <h3 className="text-sm font-semibold text-accent">Score breakdown</h3>
        {result ? (
          <div className="mt-3 space-y-3 text-sm text-accent">
            <p className="text-3xl font-semibold tabular-nums">
              {result.composite}
              <span className="ml-2 text-sm font-normal text-muted-foreground">
                / 36
              </span>
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[16rem] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="py-1.5 pr-2 font-semibold">Section</th>
                    <th className="py-1.5 pr-2 font-semibold">Raw</th>
                    <th className="py-1.5 font-semibold">Scaled</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    result.english,
                    result.math,
                    result.reading,
                    result.science,
                  ].map((row) => (
                    <tr key={row.section} className="border-b border-border/70">
                      <td className="py-1.5 pr-2">{row.label}</td>
                      <td className="py-1.5 pr-2 tabular-nums">
                        {row.raw}/{row.maxRaw}
                      </td>
                      <td className="py-1.5 tabular-nums">{row.scaled}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-muted-foreground">
              Exact average {result.averageExact.toFixed(2)} → composite{' '}
              {result.composite}
            </p>
            <p className="text-xs text-muted-foreground">
              {result.interpretation}
            </p>
          </div>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            Select all four raw scores to estimate scaled section scores and the
            composite (1–36).
          </p>
        )}
      </div>
    </div>
  );
}
