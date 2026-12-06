'use client';

import { SAMPLE_QUESTIONNAIRE_SIZE } from './calculation';
import type {
  DeficitAnswer,
  FrailtyDeficitKey,
  FrailtyFieldErrors,
  FrailtyIndexInput,
  FrailtyIndexResult,
} from './types';
import { FRAILTY_DEFICIT_ITEMS } from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring tabular-nums';
const resultShell =
  'flex min-h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-2 text-sm tabular-nums text-accent';
const optionClass =
  'flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent';

interface Props {
  input: FrailtyIndexInput;
  errors: FrailtyFieldErrors;
  result: FrailtyIndexResult | null;
  onChange: (input: FrailtyIndexInput) => void;
}

function DeficitRow({
  legend,
  name,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  value: DeficitAnswer;
  onChange: (v: DeficitAnswer) => void;
}) {
  return (
    <div className="pb-2">
      <div className="text-[13px] font-medium text-accent">{legend}</div>
      <div
        className="mt-2 flex flex-wrap gap-3"
        role="radiogroup"
        aria-label={legend}
      >
        {(
          [
            ['no', 'No deficit'],
            ['yes', 'Deficit present'],
          ] as const
        ).map(([v, label]) => (
          <label key={v} className={optionClass}>
            <input
              type="radio"
              name={name}
              checked={value === v}
              onChange={() => onChange(v)}
            />
            {label}
          </label>
        ))}
      </div>
    </div>
  );
}

export function FrailtyIndexForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<FrailtyIndexInput>) =>
    onChange({ ...input, ...patch });

  const setQuestionnaire = (key: FrailtyDeficitKey, answer: DeficitAnswer) => {
    onChange({
      ...input,
      questionnaire: { ...input.questionnaire, [key]: answer },
    });
  };

  const countsFromQuestionnaire = input.showSampleQuestionnaire;

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Cumulative deficit frailty index (Rockwood model) for teaching — not the
        Clinical Frailty Scale or Fried phenotype. Responses stay in your browser;
        share uses the page URL only.
      </p>

      <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-border bg-muted/15 px-3 py-2.5 text-sm text-accent">
        <input
          type="checkbox"
          className="mt-0.5"
          checked={input.showSampleQuestionnaire}
          onChange={(e) =>
            set({ showSampleQuestionnaire: e.target.checked })
          }
        />
        <span>
          Show sample questionnaire ({SAMPLE_QUESTIONNAIRE_SIZE} questions)
        </span>
      </label>

      {input.showSampleQuestionnaire ? (
        <section
          className="max-h-[min(28rem,60vh)] space-y-3 overflow-y-auto rounded-xl border border-border bg-white p-3.5 sm:p-4"
          aria-label="Sample frailty deficit questionnaire"
        >
          <p className="text-xs leading-relaxed text-muted-foreground">
            Forty CSHA-style deficits (Rockwood &amp; Mitnitski, 2011, Table 1).
            Mark whether each health deficit is present. Present and measured
            counts update below.
          </p>
          {FRAILTY_DEFICIT_ITEMS.map((item, index) => (
            <DeficitRow
              key={item.key}
              legend={`${index + 1}. ${item.label}`}
              name={`fi-deficit-${item.key}`}
              value={input.questionnaire[item.key]}
              onChange={(answer) => setQuestionnaire(item.key, answer)}
            />
          ))}
        </section>
      ) : null}

      <div className="space-y-3.5">
        <div>
          <label className={labelClass} htmlFor="fi-present">
            Health deficits present
          </label>
          <input
            id="fi-present"
            className={inputClass}
            inputMode="numeric"
            pattern="[0-9]*"
            value={input.deficitsPresent}
            readOnly={countsFromQuestionnaire}
            aria-readonly={countsFromQuestionnaire}
            onChange={(e) => set({ deficitsPresent: e.target.value })}
          />
          {errors.deficitsPresent ? (
            <p className="mt-1 text-xs text-rose-600">{errors.deficitsPresent}</p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="fi-measured">
            Health deficits measured
          </label>
          <input
            id="fi-measured"
            className={inputClass}
            inputMode="numeric"
            pattern="[0-9]*"
            value={input.deficitsMeasured}
            readOnly={countsFromQuestionnaire}
            aria-readonly={countsFromQuestionnaire}
            onChange={(e) => set({ deficitsMeasured: e.target.value })}
          />
          {errors.deficitsMeasured ? (
            <p className="mt-1 text-xs text-rose-600">
              {errors.deficitsMeasured}
            </p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="fi-result">
            Frailty index (FI)
          </label>
          <div id="fi-result" className={resultShell} aria-live="polite">
            {result ? (
              <span>
                {result.formattedFrailtyIndex}
                <span className="ml-2 text-muted-foreground">
                  ({result.formattedPercent} of measured deficits)
                </span>
              </span>
            ) : (
              <span className="text-muted-foreground">—</span>
            )}
          </div>
        </div>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          FI = {result.deficitsPresent} ÷ {result.deficitsMeasured} ={' '}
          {result.formattedFrailtyIndex} (proportion in [0, 1]). Higher values
          indicate more accumulated deficits. {result.disclaimer}
        </p>
      ) : (
        <p className="text-xs text-muted-foreground">
          Enter integer counts with measured &gt; 0 and present ≤ measured, or
          use the sample questionnaire to fill both fields.
        </p>
      )}
    </form>
  );
}