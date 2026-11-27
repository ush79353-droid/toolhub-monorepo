'use client';

import { InfoTooltip } from '../auto-loan/InfoTooltip';
import type {
  AlvaradoScoreFieldErrors,
  AlvaradoScoreInput,
  AlvaradoScoreResult,
  TriState,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const resultBox =
  'flex h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 text-sm tabular-nums text-accent';

interface FormProps {
  input: AlvaradoScoreInput;
  errors: AlvaradoScoreFieldErrors;
  result: AlvaradoScoreResult | null;
  onChange: (input: AlvaradoScoreInput) => void;
}

export function AlvaradoScoreForm({
  input,
  errors,
  result,
  onChange,
}: FormProps) {
  const set = (patch: Partial<AlvaradoScoreInput>) =>
    onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Educational MANTRELS Alvarado score (0–10). Answer temperature and WBC
        radios explicitly — “normal” is not the same as unanswered.
      </p>

      <section className={sectionClass} aria-label="Signs">
        <h3 className="text-sm font-semibold text-accent">Signs</h3>
        <Checkbox
          label="Right lower quadrant tenderness"
          hint="Pain in the right lower quadrant during palpation. (2 points)"
          checked={input.rlqTenderness}
          onChange={(v) => set({ rlqTenderness: v })}
        />
        <Checkbox
          label="Rebound tenderness"
          hint="Pain upon removal of pressure on the abdominal wall. (1 point)"
          checked={input.reboundTenderness}
          onChange={(v) => set({ reboundTenderness: v })}
        />
        <fieldset>
          <legend className={labelClass}>
            Body temperature
            <InfoTooltip text="Above 99.1 °F (37.3 °C) scores 1. Selecting within normal limits scores 0 and is distinct from leaving unanswered." />
          </legend>
          <div className="space-y-2">
            <Radio
              name="alv-fever"
              label="Above 99.1 °F (37.3 °C)"
              checked={input.fever === 'yes'}
              onChange={() => set({ fever: 'yes' })}
            />
            <Radio
              name="alv-fever"
              label="Within normal limits"
              checked={input.fever === 'no'}
              onChange={() => set({ fever: 'no' })}
            />
          </div>
          {errors.fever ? (
            <p className="mt-1 text-xs text-destructive">{errors.fever}</p>
          ) : null}
        </fieldset>
      </section>

      <section className={sectionClass} aria-label="Symptoms">
        <h3 className="text-sm font-semibold text-accent">Symptoms</h3>
        <Checkbox
          label="Migration of pain"
          hint="Epigastric pain migrating to the right lower quadrant. (1 point)"
          checked={input.migration}
          onChange={(v) => set({ migration: v })}
        />
        <Checkbox
          label="Anorexia"
          hint="1 point"
          checked={input.anorexia}
          onChange={(v) => set({ anorexia: v })}
        />
        <Checkbox
          label="Nausea"
          hint="Nausea or vomiting. (1 point)"
          checked={input.nausea}
          onChange={(v) => set({ nausea: v })}
        />
      </section>

      <section className={sectionClass} aria-label="Laboratory tests">
        <h3 className="text-sm font-semibold text-accent">Laboratory tests</h3>
        <fieldset>
          <legend className={labelClass}>
            White blood count
            <InfoTooltip text="≥10,000/µL scores 2. “No leukocytosis” scores 0 and is distinct from unanswered." />
          </legend>
          <div className="space-y-2">
            <Radio
              name="alv-wbc"
              label="10,000/µL and more"
              checked={input.leukocytosis === 'yes'}
              onChange={() => set({ leukocytosis: 'yes' as TriState })}
            />
            <Radio
              name="alv-wbc"
              label="No leukocytosis"
              checked={input.leukocytosis === 'no'}
              onChange={() => set({ leukocytosis: 'no' as TriState })}
            />
          </div>
          {errors.leukocytosis ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.leukocytosis}
            </p>
          ) : null}
        </fieldset>
        <Checkbox
          label="Left shift"
          hint="Increased immature leukocytes / neutrophil bands. (1 point)"
          checked={input.leftShift}
          onChange={(v) => set({ leftShift: v })}
        />
      </section>

      <section className={sectionClass} aria-label="Results">
        <h3 className="text-sm font-semibold text-accent">Results</h3>
        <p className={labelClass}>Alvarado Score</p>
        {result ? (
          <div className="space-y-2">
            <div className={resultBox}>{result.total} / 10</div>
            <p className="text-sm leading-relaxed text-accent">
              {result.interpretation}
            </p>
            <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
          </div>
        ) : (
          <div className={resultBox}>
            <span className="text-muted-foreground">Answer temperature and WBC</span>
          </div>
        )}
      </section>
    </form>
  );
}

function Checkbox({
  label,
  hint,
  checked,
  onChange,
}: {
  label: string;
  hint: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-2 text-sm text-accent">
      <input
        type="checkbox"
        className="mt-1 h-4 w-4 accent-primary"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span>
        <span className="font-medium">{label}</span>
        <span className="mt-0.5 block text-xs text-muted-foreground">{hint}</span>
      </span>
    </label>
  );
}

function Radio({
  name,
  label,
  checked,
  onChange,
}: {
  name: string;
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
      <input
        type="radio"
        name={name}
        className="h-4 w-4 accent-primary"
        checked={checked}
        onChange={onChange}
      />
      {label}
    </label>
  );
}
