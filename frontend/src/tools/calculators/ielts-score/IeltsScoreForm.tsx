'use client';

import { formatBand } from './calculation';
import {
  BAND_OPTIONS,
  EMPTY_RESULT_MESSAGE,
  GUIDANCE_NOTE,
  RAW_OPTIONS,
  TEST_TYPE_OPTIONS,
  type BandEntryMode,
  type IeltsScoreFieldErrors,
  type IeltsScoreInput,
  type IeltsScoreResult,
  type IeltsTestType,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const headingClass = 'mb-3 text-sm font-semibold text-accent';

interface Props {
  input: IeltsScoreInput;
  errors: IeltsScoreFieldErrors;
  result: IeltsScoreResult | null;
  incomplete: boolean;
  listeningBand: number | null;
  readingBand: number | null;
  writingBand: number | null;
  speakingBand: number | null;
  onEdit: (patch: Partial<IeltsScoreInput>) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function BandSelect({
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
      <select
        id={id}
        className={selectClass}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">Select</option>
        {BAND_OPTIONS.map((b) => (
          <option key={b} value={b}>
            {b}
          </option>
        ))}
      </select>
      <FieldError message={error} />
    </div>
  );
}

export function IeltsScoreForm({
  input,
  errors,
  result,
  incomplete,
  listeningBand,
  readingBand,
  writingBand,
  speakingBand,
  onEdit,
}: Props) {
  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <h3 className={headingClass}>Select IELTS Test Type</h3>
        <fieldset className="space-y-2">
          <legend className="sr-only">IELTS test type</legend>
          {TEST_TYPE_OPTIONS.map((opt) => (
            <label
              key={opt.id}
              className="flex items-start gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                className="mt-1"
                name="ielts-test-type"
                checked={input.testType === opt.id}
                onChange={() =>
                  onEdit({ testType: opt.id as IeltsTestType })
                }
              />
              <span>
                <span className="font-medium">{opt.label}</span>
                <span className="mt-0.5 block text-xs text-muted-foreground">
                  {opt.description}
                </span>
              </span>
            </label>
          ))}
        </fieldset>
      </div>

      <div className={sectionClass}>
        <h3 className={headingClass}>IELTS Listening Score</h3>
        <label className={labelClass} htmlFor="ielts-listening">
          Correct answers (of 40)
        </label>
        <select
          id="ielts-listening"
          className={selectClass}
          value={input.listeningCorrect}
          onChange={(e) => onEdit({ listeningCorrect: e.target.value })}
        >
          <option value="">Select</option>
          {RAW_OPTIONS.map((n) => (
            <option key={n} value={String(n)}>
              {n}
            </option>
          ))}
        </select>
        {listeningBand != null ? (
          <p className="mt-1 text-xs text-muted-foreground">
            Listening band: {formatBand(listeningBand)}
          </p>
        ) : null}
        <FieldError message={errors.listeningCorrect} />
      </div>

      <div className={sectionClass}>
        <h3 className={headingClass}>IELTS Reading Score</h3>
        <p className="mb-2 text-xs text-muted-foreground">
          Using{' '}
          {input.testType === 'academic'
            ? 'Academic'
            : 'General Training'}{' '}
          conversion (40 questions).
        </p>
        <label className={labelClass} htmlFor="ielts-reading">
          Correct answers (of 40)
        </label>
        <select
          id="ielts-reading"
          className={selectClass}
          value={input.readingCorrect}
          onChange={(e) => onEdit({ readingCorrect: e.target.value })}
        >
          <option value="">Select</option>
          {RAW_OPTIONS.map((n) => (
            <option key={n} value={String(n)}>
              {n}
            </option>
          ))}
        </select>
        {readingBand != null ? (
          <p className="mt-1 text-xs text-muted-foreground">
            Reading band: {formatBand(readingBand)}
          </p>
        ) : null}
        <FieldError message={errors.readingCorrect} />
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className={headingClass}>IELTS Writing Score</h3>
        <fieldset className="flex flex-wrap gap-3 text-sm">
          <legend className="sr-only">Writing entry mode</legend>
          {(
            [
              ['direct', 'Direct band'],
              ['criteria', 'Assessment criteria'],
            ] as const
          ).map(([id, label]) => (
            <label key={id} className="flex items-center gap-2">
              <input
                type="radio"
                name="ielts-writing-mode"
                checked={input.writingMode === id}
                onChange={() =>
                  onEdit({ writingMode: id as BandEntryMode })
                }
              />
              {label}
            </label>
          ))}
        </fieldset>
        {input.writingMode === 'direct' ? (
          <BandSelect
            id="ielts-writing-direct"
            label="Estimated Writing band"
            value={input.writingDirect}
            error={errors.writingDirect}
            onChange={(v) => onEdit({ writingDirect: v })}
          />
        ) : (
          <div className="space-y-3">
            <p className="text-xs text-muted-foreground">
              Average four criteria, or enter Task 1 + Task 2 (Task 2 = 2/3).
              Estimate only — not an official essay mark.
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              <BandSelect
                id="ielts-w-ta"
                label="Task Achievement / Response"
                value={input.writingTa}
                error={errors.writingTa}
                onChange={(v) => onEdit({ writingTa: v })}
              />
              <BandSelect
                id="ielts-w-cc"
                label="Coherence & Cohesion"
                value={input.writingCc}
                error={errors.writingCc}
                onChange={(v) => onEdit({ writingCc: v })}
              />
              <BandSelect
                id="ielts-w-lr"
                label="Lexical Resource"
                value={input.writingLr}
                error={errors.writingLr}
                onChange={(v) => onEdit({ writingLr: v })}
              />
              <BandSelect
                id="ielts-w-gra"
                label="Grammatical Range & Accuracy"
                value={input.writingGra}
                error={errors.writingGra}
                onChange={(v) => onEdit({ writingGra: v })}
              />
              <BandSelect
                id="ielts-w-t1"
                label="Task 1 (optional)"
                value={input.writingTask1}
                error={errors.writingTask1}
                onChange={(v) => onEdit({ writingTask1: v })}
              />
              <BandSelect
                id="ielts-w-t2"
                label="Task 2 (optional)"
                value={input.writingTask2}
                error={errors.writingTask2}
                onChange={(v) => onEdit({ writingTask2: v })}
              />
            </div>
          </div>
        )}
        {writingBand != null ? (
          <p className="text-xs text-muted-foreground">
            Writing band: {formatBand(writingBand)}
          </p>
        ) : null}
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className={headingClass}>IELTS Speaking Score</h3>
        <fieldset className="flex flex-wrap gap-3 text-sm">
          <legend className="sr-only">Speaking entry mode</legend>
          {(
            [
              ['direct', 'Direct band'],
              ['criteria', 'Assessment criteria'],
            ] as const
          ).map(([id, label]) => (
            <label key={id} className="flex items-center gap-2">
              <input
                type="radio"
                name="ielts-speaking-mode"
                checked={input.speakingMode === id}
                onChange={() =>
                  onEdit({ speakingMode: id as BandEntryMode })
                }
              />
              {label}
            </label>
          ))}
        </fieldset>
        {input.speakingMode === 'direct' ? (
          <BandSelect
            id="ielts-speaking-direct"
            label="Estimated Speaking band"
            value={input.speakingDirect}
            error={errors.speakingDirect}
            onChange={(v) => onEdit({ speakingDirect: v })}
          />
        ) : (
          <div className="grid gap-2 sm:grid-cols-2">
            <BandSelect
              id="ielts-s-fc"
              label="Fluency & Coherence"
              value={input.speakingFc}
              error={errors.speakingFc}
              onChange={(v) => onEdit({ speakingFc: v })}
            />
            <BandSelect
              id="ielts-s-lr"
              label="Lexical Resource"
              value={input.speakingLr}
              error={errors.speakingLr}
              onChange={(v) => onEdit({ speakingLr: v })}
            />
            <BandSelect
              id="ielts-s-gra"
              label="Grammatical Range & Accuracy"
              value={input.speakingGra}
              error={errors.speakingGra}
              onChange={(v) => onEdit({ speakingGra: v })}
            />
            <BandSelect
              id="ielts-s-pr"
              label="Pronunciation"
              value={input.speakingPron}
              error={errors.speakingPron}
              onChange={(v) => onEdit({ speakingPron: v })}
            />
          </div>
        )}
        {speakingBand != null ? (
          <p className="text-xs text-muted-foreground">
            Speaking band: {formatBand(speakingBand)}
          </p>
        ) : null}
      </div>

      <div className={outClass}>
        <h3 className="text-sm font-semibold text-accent">Your IELTS Result</h3>
        {result ? (
          <div className="mt-3 space-y-3 text-sm text-accent">
            <p className="text-xs font-medium text-muted-foreground">
              Overall Band Score
            </p>
            <p className="text-4xl font-semibold tabular-nums">
              {formatBand(result.overallBand)}
            </p>
            <p className="text-xs text-muted-foreground">
              {result.descriptorLabel} — {result.descriptorText}
            </p>
            <table className="w-full border-collapse text-xs">
              <tbody>
                {(
                  [
                    ['Listening', result.listeningBand],
                    ['Reading', result.readingBand],
                    ['Writing', result.writingBand],
                    ['Speaking', result.speakingBand],
                  ] as const
                ).map(([label, band]) => (
                  <tr key={label} className="border-b border-border/60">
                    <td className="py-1 pr-2">{label}</td>
                    <td className="py-1 text-right tabular-nums">
                      {formatBand(band)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-xs text-muted-foreground">
              Unrounded average: {result.averageExact.toFixed(3)}
            </p>
            <pre className="whitespace-pre-wrap rounded-lg border border-border/60 bg-white/70 px-3 py-2 font-mono text-[11px] leading-5 text-muted-foreground">
              {result.breakdownText}
            </pre>
          </div>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            {incomplete ? EMPTY_RESULT_MESSAGE : 'Unable to calculate.'}
          </p>
        )}
      </div>
    </div>
  );
}
