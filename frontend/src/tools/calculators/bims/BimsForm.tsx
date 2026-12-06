'use client';

import {
  DAY_OF_WEEK_OPTIONS,
  MONTH_ORIENTATION_OPTIONS,
  RECALL_BED_OPTIONS,
  RECALL_BLUE_OPTIONS,
  RECALL_SOCK_OPTIONS,
  WORDS_REPEATED_OPTIONS,
  YEAR_ORIENTATION_OPTIONS,
} from './calculation';
import { BimsResults } from './BimsResults';
import type {
  BimsFieldErrors,
  BimsInput,
  BimsResult,
} from './types';

const legendClass = 'mb-2 block text-[13px] font-medium text-accent';
const sectionClass =
  'text-sm font-semibold text-accent border-b border-border pb-1 mb-3';
const optionClass =
  'flex items-start gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent';

interface Props {
  input: BimsInput;
  errors: BimsFieldErrors;
  result: BimsResult | null;
  answeredCount: number;
  onChange: (input: BimsInput) => void;
}

function RadioGroup<T extends number>({
  name,
  legend,
  options,
  value,
  onSelect,
}: {
  name: string;
  legend: string;
  options: readonly { value: T; label: string }[];
  value: T | null;
  onSelect: (value: T) => void;
}) {
  return (
    <fieldset className="mb-4 last:mb-0">
      <legend className={legendClass}>{legend}</legend>
      <div className="space-y-2">
        {options.map((opt) => (
          <label key={opt.value} className={optionClass}>
            <input
              type="radio"
              className="mt-1"
              name={name}
              checked={value === opt.value}
              onChange={() => onSelect(opt.value)}
            />
            <span>{opt.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function BimsForm({
  input,
  errors,
  result,
  answeredCount,
  onChange,
}: Props) {
  return (
    <div className="space-y-5">
      <details className="rounded-lg border border-border bg-muted/20 px-3 py-2.5">
        <summary className="cursor-pointer text-sm font-medium text-accent">
          Instructions for the BIMS
        </summary>
        <div className="mt-2 space-y-2 text-xs leading-relaxed text-muted-foreground">
          <p>
            Say to the resident: &ldquo;I am going to say three words for you
            to remember. Please repeat the words after I have said all
            three.&rdquo; The words are sock, blue, and bed.
          </p>
          <p>
            After the repetition exercise, ask temporal orientation questions
            (year, month, day of week), then ask the resident to recall the
            three words. Use the standard category cues only when listed below
            if the resident cannot recall a word without help.
          </p>
        </div>
      </details>

      <div>
        <h3 className={sectionClass}>Part I – Repetition of three words</h3>
        <p className="mb-3 text-xs leading-relaxed text-muted-foreground">
          Inform the resident that you will say three words and that they need to
          remember the words and repeat them. Say the three words (for example,
          sock, blue, bed). Ask the resident to reproduce the three words and
          note the number after the first attempt.
        </p>
        <RadioGroup
          name="bims-words-repeated"
          legend="How many words were repeated correctly?"
          options={WORDS_REPEATED_OPTIONS}
          value={input.wordsRepeated}
          onSelect={(wordsRepeated) => onChange({ ...input, wordsRepeated })}
        />
      </div>

      <div>
        <h3 className={sectionClass}>Part II – Temporal orientation</h3>
        <RadioGroup
          name="bims-year"
          legend="Ask the resident what year it is right now and report their answer:"
          options={YEAR_ORIENTATION_OPTIONS}
          value={input.yearOrientation}
          onSelect={(yearOrientation) => onChange({ ...input, yearOrientation })}
        />
        <RadioGroup
          name="bims-month"
          legend="Ask the resident what month it is right now and report their answer:"
          options={MONTH_ORIENTATION_OPTIONS}
          value={input.monthOrientation}
          onSelect={(monthOrientation) =>
            onChange({ ...input, monthOrientation })
          }
        />
        <RadioGroup
          name="bims-dow"
          legend="Ask the resident what day of the week it is today and report their answer:"
          options={DAY_OF_WEEK_OPTIONS}
          value={input.dayOfWeekOrientation}
          onSelect={(dayOfWeekOrientation) =>
            onChange({ ...input, dayOfWeekOrientation })
          }
        />
      </div>

      <div>
        <h3 className={sectionClass}>Part III – Recall</h3>
        <RadioGroup
          name="bims-recall-sock"
          legend="Able to recall &lsquo;sock&rsquo;?"
          options={RECALL_SOCK_OPTIONS}
          value={input.recallSock}
          onSelect={(recallSock) => onChange({ ...input, recallSock })}
        />
        <RadioGroup
          name="bims-recall-blue"
          legend="Able to recall &lsquo;blue&rsquo;?"
          options={RECALL_BLUE_OPTIONS}
          value={input.recallBlue}
          onSelect={(recallBlue) => onChange({ ...input, recallBlue })}
        />
        <RadioGroup
          name="bims-recall-bed"
          legend="Able to recall &lsquo;bed&rsquo;?"
          options={RECALL_BED_OPTIONS}
          value={input.recallBed}
          onSelect={(recallBed) => onChange({ ...input, recallBed })}
        />
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <div>
        <h3 className={sectionClass}>Cognitive result</h3>
        <BimsResults result={result} answeredCount={answeredCount} />
      </div>
    </div>
  );
}