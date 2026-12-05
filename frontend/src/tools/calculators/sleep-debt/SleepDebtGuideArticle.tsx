export function SleepDebtGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="what-is" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          What is sleep debt?
        </h2>
        <p className="text-muted-foreground">
          Sleep debt is the gap between the sleep you need and the sleep you
          actually get. Repeated short nights add up across the week. This
          calculator compares your seven nightly durations to a desired nightly
          target × 7.
        </p>
      </section>

      <section id="how-to" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          How to calculate sleep debt
        </h2>
        <ol className="list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Enter hours (or minutes) slept each night Monday–Sunday.</li>
          <li>Set your desired sleep per night (default 7.5 hours).</li>
          <li>
            Weekly actual = sum of the seven nights; average = weekly actual ÷
            7; required weekly = desired × 7; debt = required − actual.
          </li>
          <li>
            Optional helper: enter bedtime and wake time (overnight if wake is
            earlier) to estimate one night&apos;s duration.
          </li>
        </ol>
        <p className="font-mono text-sm text-muted-foreground">
          Sleep debt = recommended weekly sleep − hours slept (week)
        </p>
      </section>

      <section id="risk-table" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          Sleep duration and mortality risk (educational)
        </h2>
        <p className="text-muted-foreground">
          Relative all-cause mortality associations vs a 7-hour baseline are
          reported in meta-analyses such as Shen et al. (Nature Scientific
          Reports, 2016). Figures below are approximate relative increases for
          education only — they are not computed from your entries and are not
          a personal prognosis.
        </p>
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full min-w-[280px] text-left text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">Hours / day</th>
                <th className="px-3 py-2 font-medium">Mortality vs 7 h</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {[
                ['4', '+23%'],
                ['5', '+14%'],
                ['6', '+5%'],
                ['7', '0 (baseline)'],
                ['8', '+4%'],
                ['9', '+11%'],
                ['10', '+19%'],
                ['11', '+28%'],
              ].map(([h, risk]) => (
                <tr key={h} className="border-t border-border">
                  <td className="px-3 py-2 tabular-nums">{h}</td>
                  <td className="px-3 py-2 tabular-nums">{risk}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-muted-foreground">
          Source: Shen X, et al. Nighttime sleep duration, 24-hour sleep
          duration and risk of all-cause mortality among adults: a meta-analysis
          of prospective cohort studies. Sci Rep. 2016. Values as commonly
          summarized for educational calculators; not medical advice.
        </p>
      </section>

      <section id="faq" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">FAQ</h2>
        <p className="text-muted-foreground">See the FAQ list below.</p>
      </section>
    </div>
  );
}
