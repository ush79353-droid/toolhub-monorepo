import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  buildSlaComparisonTable,
  calculateDowntimeDuration,
  calculateUptimeDuration,
  formatDuration,
  SECONDS_PER_DAY,
  SECONDS_PER_MONTH,
  SECONDS_PER_WEEK,
  SECONDS_PER_YEAR,
} from './calculation';
import { UP_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const tableWrap = 'mt-4 w-full overflow-x-auto rounded-xl border border-border';
const th =
  'border-b border-border bg-muted/40 px-3 py-2 text-left text-xs font-semibold text-accent';
const td =
  'border-b border-border/70 px-3 py-2 text-sm tabular-nums text-muted-foreground';

const sla = buildSlaComparisonTable();
const weekUptime = calculateUptimeDuration(SECONDS_PER_WEEK, 99.9);
const weekDown = calculateDowntimeDuration(SECONDS_PER_WEEK, 99.9);

export function UptimeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Uptime measures how often a machine, server, network, or service is
          available. Enter an availability percentage to see how much time that
          implies as uptime or downtime across a day, week, standardized month,
          and year.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/upload-time-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Upload Time Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/download-time-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Download Time Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/bandwidth-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Bandwidth Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/data-transfer-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Data Transfer Calculator
          </Link>
          .
        </div>
      </section>

      <section id="up-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Uptime — what does it mean?
        </h2>
        <p className="mt-3 text-muted-foreground">
          <strong className="text-accent">Uptime</strong> is available time;{' '}
          <strong className="text-accent">downtime</strong> is unavailable time.
          Availability is usually quoted as a percentage of a period. Higher
          percentages leave less room for outages—important for websites, APIs,
          and infrastructure SLAs.
        </p>
        <p className="mt-3 text-muted-foreground">
          Common targets include 99%, 99.9% (“three nines”), 99.99% (“four
          nines”), and 99.999% (“five nines”). Moving from 99.9% to 99.99% cuts
          allowed yearly downtime by about ten times.
        </p>
      </section>

      <section id="up-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the uptime calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter your uptime percentage (0–100).</li>
          <li>Choose Downtime or Uptime with the display selector.</li>
          <li>Review daily hours, minutes, and seconds.</li>
          <li>Review weekly, monthly, and yearly day/hour breakdowns.</li>
        </ol>
        <div className={calloutClass}>
          Switch between downtime and uptime without losing your percentage.
          Monthly results use a 30-day month; yearly results use 365 days. See
          also the{' '}
          <Link
            href="/tools/download-time-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Download Time Calculator
          </Link>
          .
        </div>
      </section>

      <section id="up-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate uptime and downtime
        </h2>
        <div className={formulaBox}>
          <p>Downtime% = 100 − Uptime%</p>
          <p>Uptime% = 100 − Downtime%</p>
          <p>Downtime Duration = Total Time × (1 − Uptime / 100)</p>
          <p>Uptime Duration = Total Time × (Uptime / 100)</p>
          <p>Daily total = {SECONDS_PER_DAY.toLocaleString()} seconds</p>
          <p>Weekly total = {SECONDS_PER_WEEK.toLocaleString()} seconds</p>
          <p>
            Monthly total = {SECONDS_PER_MONTH.toLocaleString()} seconds (30
            days)
          </p>
          <p>
            Yearly total = {SECONDS_PER_YEAR.toLocaleString()} seconds (365
            days)
          </p>
          <p>Weekly Downtime = 604,800 × (1 − Uptime / 100)</p>
          <p>Monthly Downtime = 2,592,000 × (1 − Uptime / 100)</p>
          <p>Yearly Downtime = 31,536,000 × (1 − Uptime / 100)</p>
        </div>
      </section>

      <section id="up-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Uptime calculations examples
        </h2>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Primary example — 99.9% in a week
        </h3>
        <div className={formulaBox}>
          <p>Step 1: 60 × 60 × 24 × 7 = 604,800 seconds</p>
          <p>Step 2: 99.9 / 100 = 0.999 → 604,800 × 0.999 = {weekUptime} s</p>
          <p>
            Step 3: Downtime 0.1% → 604,800 × 0.001 = {weekDown} s (
            {formatDuration(weekDown)})
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          At 99.9% the service would be unavailable for {weekDown} seconds in a
          standardized week.
        </p>

        <h3 className="mt-4 text-base font-semibold text-accent">
          SLA comparison (downtime)
        </h3>
        <div className={tableWrap}>
          <table className="min-w-full border-collapse">
            <thead>
              <tr>
                <th className={th}>Uptime</th>
                <th className={th}>Daily</th>
                <th className={th}>Weekly</th>
                <th className={th}>Monthly (30d)</th>
                <th className={th}>Yearly (365d)</th>
              </tr>
            </thead>
            <tbody>
              {sla.map((row) => (
                <tr key={row.uptimePercent}>
                  <td className={td}>{row.uptimePercent}%</td>
                  <td className={td}>{formatDuration(row.dailyDowntime)}</td>
                  <td className={td}>{formatDuration(row.weeklyDowntime)}</td>
                  <td className={td}>{formatDuration(row.monthlyDowntime)}</td>
                  <td className={td}>{formatDuration(row.yearlyDowntime)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="up-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...UP_FAQS]} />
        </div>
      </section>
    </article>
  );
}
