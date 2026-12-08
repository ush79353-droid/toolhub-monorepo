'use client';

import {
  RABBIT_TYPES,
  type RabbitGestationEdited,
  type RabbitGestationFieldErrors,
  type RabbitGestationInput,
  type RabbitGestationResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';

interface Props {
  input: RabbitGestationInput;
  errors: RabbitGestationFieldErrors;
  result: RabbitGestationResult | null;
  onChange: (input: RabbitGestationInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function DateField({
  id,
  label,
  value,
  error,
  field,
  input,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  field: RabbitGestationEdited;
  input: RabbitGestationInput;
  onChange: (input: RabbitGestationInput) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        type="date"
        className={inputClass}
        value={value}
        onChange={(e) =>
          onChange({
            ...input,
            [field]: e.target.value,
            lastEdited: field,
          })
        }
        aria-invalid={Boolean(error)}
      />
      <FieldError message={error} />
    </div>
  );
}

export function RabbitGestationForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="rg-type">
            Rabbit Type
          </label>
          <select
            id="rg-type"
            className={inputClass}
            value={input.rabbitTypeId}
            onChange={(e) =>
              onChange({
                ...input,
                rabbitTypeId: e.target.value,
                lastEdited: input.lastEdited,
              })
            }
          >
            {RABBIT_TYPES.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        <DateField
          id="rg-conception"
          label="Conception date"
          value={input.conceptionDate}
          error={errors.conceptionDate}
          field="conceptionDate"
          input={input}
          onChange={onChange}
        />
        <DateField
          id="rg-palpate"
          label="Palpate rabbit"
          value={input.palpateDate}
          error={errors.palpateDate}
          field="palpateDate"
          input={input}
          onChange={onChange}
        />
        <DateField
          id="rg-nest"
          label="Nest box"
          value={input.nestBoxDate}
          error={errors.nestBoxDate}
          field="nestBoxDate"
          input={input}
          onChange={onChange}
        />
        <DateField
          id="rg-birth"
          label="Birth date"
          value={input.birthDate}
          error={errors.birthDate}
          field="birthDate"
          input={input}
          onChange={onChange}
        />
      </div>

      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
