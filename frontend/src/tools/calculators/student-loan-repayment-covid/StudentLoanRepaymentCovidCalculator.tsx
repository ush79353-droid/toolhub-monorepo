'use client';

import * as React from 'react';
import Link from 'next/link';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary, getStudentLoanRepaymentCovidStatus } from './calculation';
import { validateStudentLoanRepaymentCovidInput } from './validation';

export function StudentLoanRepaymentCovidCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const pageUrl =
    typeof window !== 'undefined' ? window.location.href : `/tools/${metadata.slug}`;
  const validation = validateStudentLoanRepaymentCovidInput();
  const status = validation.isValid ? getStudentLoanRepaymentCovidStatus() : null;
  const summary = formatResultSummary(metadata.title, status, pageUrl);

  const handleReload = () => {
    if (typeof window !== 'undefined') window.location.reload();
  };

  return (
    <section
      aria-label={`${metadata.title} information panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed ? 'shadow-sm' : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">{metadata.title}</h2>
          <p className="text-xs font-normal text-muted-foreground">
            Historical COVID-era notice; no active repayment calculation
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <div className="rounded-xl border border-border/80 bg-brand-softTeal/25 p-5 text-accent sm:p-6">
          <p className="text-[14px] leading-relaxed text-foreground/90 sm:text-[15px]">
            During the COVID-19 emergency, the U.S. government extended an automatic suspension of
            certain federal student loan payments with a temporary zero percent interest rate. An
            earlier public notice referenced that suspension through{' '}
            <strong>December 31, 2020</strong> (historical date) and reduced fixed interest rates on
            some loans first disbursed in the forthcoming academic year under the Coronavirus Aid,
            Relief, and Economic Security (CARES) Act.
          </p>

          <p className="mt-4 text-[14px] italic leading-relaxed text-foreground/80 sm:text-[15px]">
            Since COVID-19 is over, the calculations are no longer valid.
          </p>

          <p className="mt-4 text-[14px] leading-relaxed text-foreground/90 sm:text-[15px]">
            This page does not claim that current federal student loans have suspended payments or a
            0% interest rate. For applicable repayment rules, consult your loan servicer. For general
            monthly payment estimates with fees and extra payment options, see our{' '}
            <Link
              href="/tools/loan-calculator"
              className="font-semibold text-primary underline underline-offset-2 transition-colors hover:text-primary/80"
            >
              loan calculator
            </Link>
            .
          </p>
        </div>

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          copyText={summary}
          shareText={summary}
          onReload={handleReload}
          onClear={handleReload}
          clearDisabled={false}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
