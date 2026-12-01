'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
import { MoreHorizontal } from 'lucide-react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import type { AttritionRateFieldErrors, AttritionRateInput, AttritionRateResult } from './types';

interface AttritionRateFormProps {
  input: AttritionRateInput;
  errors: AttritionRateFieldErrors;
  result: AttritionRateResult | null;
  copied: boolean;
  onInputChange: (field: keyof AttritionRateInput, value: string) => void;
  onReset: () => void;
  onShare: () => void;
}

const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-ring';

function FieldLabel({
  htmlFor,
  label,
  tip,
}: {
  htmlFor: string;
  label: string;
  tip: string;
}) {
  return (
    <div className="mb-1.5 flex items-center justify-between">
      <div className="flex items-center gap-1.5">
        <label htmlFor={htmlFor} className="text-[13px] font-medium text-accent">
          {label}
        </label>
        <InfoTooltip label={label} text={tip} align="left" />
      </div>
      <span className="text-muted-foreground/50 hover:text-muted-foreground cursor-pointer" aria-hidden="true">
        <MoreHorizontal className="h-4 w-4" />
      </span>
    </div>
  );
}

export function AttritionRateForm({
  input,
  errors,
  result,
  copied,
  onInputChange,
  onReset,
  onShare,
}: AttritionRateFormProps) {

  return (
    <div className="space-y-4">
      {/* 1. Employees at the start */}
      <div>
        <FieldLabel
          htmlFor="attrition-start"
          label="Employees at the start"
          tip="The total headcount of employees at the beginning of the measurement period."
        />
        <input
          id="attrition-start"
          type="text"
          inputMode="numeric"
          className={inputClass}
          value={input.startEmployees}
          placeholder=""
          aria-invalid={Boolean(errors.startEmployees)}
          onChange={(e) => onInputChange('startEmployees', e.target.value)}
        />
        {errors.startEmployees ? (
          <p className="mt-1 text-xs text-rose-600">{errors.startEmployees}</p>
        ) : null}
      </div>

      {/* 2. Employees at the end */}
      <div>
        <FieldLabel
          htmlFor="attrition-end"
          label="Employees at the end"
          tip="The total headcount of employees remaining at the end of the measurement period."
        />
        <input
          id="attrition-end"
          type="text"
          inputMode="numeric"
          className={inputClass}
          value={input.endEmployees}
          placeholder=""
          aria-invalid={Boolean(errors.endEmployees)}
          onChange={(e) => onInputChange('endEmployees', e.target.value)}
        />
        {errors.endEmployees ? (
          <p className="mt-1 text-xs text-rose-600">{errors.endEmployees}</p>
        ) : null}
      </div>

      {/* 3. Employees that left */}
      <div>
        <FieldLabel
          htmlFor="attrition-left"
          label="Employees that left"
          tip="The total number of employees who left the organization during this period (voluntarily or involuntarily)."
        />
        <input
          id="attrition-left"
          type="text"
          inputMode="numeric"
          className={inputClass}
          value={input.leftEmployees}
          placeholder=""
          aria-invalid={Boolean(errors.leftEmployees)}
          onChange={(e) => onInputChange('leftEmployees', e.target.value)}
        />
        {errors.leftEmployees ? (
          <p className="mt-1 text-xs text-rose-600">{errors.leftEmployees}</p>
        ) : null}
      </div>

      {/* General validation error if any */}
      {errors.general ? (
        <p className="text-xs text-rose-600">{errors.general}</p>
      ) : null}

      {/* 4. Attrition rate (Calculated Output) */}
      <div>
        <FieldLabel
          htmlFor="attrition-rate"
          label="Attrition rate"
          tip="The calculated attrition rate percentage: (Employees that left / Average employees) × 100."
        />
        <div className="relative">
          <input
            id="attrition-rate"
            type="text"
            readOnly
            className={`${inputClass} pr-8 font-semibold text-accent ${
              result ? 'bg-brand-softTeal/30' : 'bg-muted/10'
            }`}
            value={result ? result.formattedRate : ''}
            placeholder=""
          />
          <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-sm font-semibold text-primary">
            %
          </span>
        </div>
        {result ? (
          <p className="mt-1 text-xs text-muted-foreground">
            Average headcount: {result.averageEmployees.toLocaleString('en-US')} employees
          </p>
        ) : null}
      </div>


                <CalculatorActionsBar
          onReload={onReset}
          onClear={onReset}
          clearDisabled={false}
        />
    </div>
  );
}
