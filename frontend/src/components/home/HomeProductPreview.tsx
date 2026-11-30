import * as React from 'react';

/** Lightweight CSS product mock — represents Omega calculator pages, not a third-party screenshot. */
export function HomeProductPreview() {
  return (
    <div
      className="relative mx-auto w-full max-w-md lg:max-w-none"
      aria-hidden="true"
    >
      <div className="absolute -inset-3 rounded-[28px] bg-[radial-gradient(circle_at_30%_20%,rgba(217,240,239,0.95),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(8,126,139,0.12),transparent_50%)]" />
      <div className="relative overflow-hidden rounded-2xl border border-border bg-white shadow-[0_24px_48px_-28px_rgba(16,47,56,0.35)]">
        <div className="flex items-center gap-2 border-b border-border bg-muted/50 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#E8B4B8]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E6D3A3]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#A8D5C2]" />
          <span className="ml-2 truncate text-xs font-medium text-muted-foreground">
            Auto Loan Calculator
          </span>
        </div>

        <div className="grid gap-3 p-4 sm:grid-cols-[1.05fr_0.95fr] sm:gap-4 sm:p-5">
          <div className="space-y-3 rounded-xl border border-border bg-[#F4F8FA] p-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-primary">Inputs</p>
            {[
              { label: 'Loan amount', value: '28,500' },
              { label: 'Interest rate', value: '6.4%' },
              { label: 'Term', value: '60 months' },
            ].map((field) => (
              <div key={field.label} className="rounded-lg border border-border bg-white px-3 py-2">
                <p className="text-[10px] font-medium text-muted-foreground">{field.label}</p>
                <p className="mt-0.5 text-sm font-semibold tabular-nums text-accent">{field.value}</p>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <div className="rounded-xl border border-primary/20 bg-[linear-gradient(160deg,#eaf7f6,#ffffff)] p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-primary">Result</p>
              <p className="mt-2 text-[10px] text-muted-foreground">Monthly payment</p>
              <p className="mt-0.5 font-display text-2xl font-semibold tabular-nums text-accent">
                $557.42
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-white/80 px-2.5 py-2">
                  <p className="text-[10px] text-muted-foreground">Total interest</p>
                  <p className="text-xs font-semibold tabular-nums text-accent">$4,945</p>
                </div>
                <div className="rounded-lg bg-white/80 px-2.5 py-2">
                  <p className="text-[10px] text-muted-foreground">Total paid</p>
                  <p className="text-xs font-semibold tabular-nums text-accent">$33,445</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-white p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-accent">Formula</p>
              <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-muted-foreground">
                M = P · r(1+r)<sup>n</sup> / ((1+r)<sup>n</sup> − 1)
              </p>
              <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
                Worked example: same page shows the steps with your numbers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
