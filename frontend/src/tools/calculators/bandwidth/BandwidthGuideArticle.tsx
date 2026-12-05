import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  calculateDownloadTime,
  convertFileSizeToBytes,
  convertSpeedToBitsPerSecond,
  formatDownloadTime,
} from './calculation';
import { BW_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const tableWrap = 'mt-4 w-full overflow-x-auto rounded-xl border border-border';
const th =
  'border-b border-border bg-muted/40 px-3 py-2 text-left text-xs font-semibold text-accent';
const td = 'border-b border-border/70 px-3 py-2 text-sm text-muted-foreground';

const exampleSeconds = calculateDownloadTime(
  convertFileSizeToBytes(100, 'MB'),
  convertSpeedToBitsPerSecond(100, 'Mbit/s')
);

const MbpsRows = [
  { mbps: '8 Mbps', mbs: '1 MB/s' },
  { mbps: '40 Mbps', mbs: '5 MB/s' },
  { mbps: '80 Mbps', mbs: '10 MB/s' },
  { mbps: '100 Mbps', mbs: '12.5 MB/s' },
  { mbps: '500 Mbps', mbs: '62.5 MB/s' },
  { mbps: '1 Gbps', mbs: '125 MB/s' },
] as const;

export function BandwidthGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Bandwidth is how much data a link can carry per second. Download time
          depends on both that rate and the file size: larger files or slower
          links take longer. This calculator estimates transfer duration from
          size and speed, required speed from size and time, or transferred
          size from speed and time—using SI decimal units and a clear bit vs
          byte distinction (Mbps vs MB/s).
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/bandwidth-delay-product-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Bandwidth Delay Product Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/ip-subnet-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            IP Subnet Calculator
          </Link>
          .
        </div>
      </section>

      <section id="bw-download" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Download speed and download time calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Pick what you want to solve for—time, speed, or file size—then enter
          the other two values with units. Internally everything converts to
          bytes, bits per second, and seconds so the three relationships stay
          consistent: download time, download speed, and transferred data.
        </p>
        <p className="mt-3 text-muted-foreground">
          Real-world transfers are often slower than the math because of
          protocol overhead, congestion, Wi-Fi limits, and server performance.
          Use the result as a planning estimate, not a guarantee.
        </p>
        <div className={formulaBox}>
          <p className="font-medium">T = (S × 8) / R</p>
          <p>
            Example: 100 MB at 100 Mbit/s →{' '}
            {formatDownloadTime(exampleSeconds)} (
            {exampleSeconds} s). That is 100 × 1,000,000 × 8 ÷ 100,000,000.
          </p>
        </div>
      </section>

      <section id="bw-mbps" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">What is Mbps?</h2>
        <p className="mt-3 text-muted-foreground">
          Mbps (megabits per second) is a common ISP advertising unit. MB/s
          means megabytes per second. A bit is not a byte: eight bits make one
          byte, so dividing Mbps by 8 gives a theoretical MB/s rate. File
          managers often show MB/s while plans are sold in Mbps.
        </p>
        <div className={tableWrap}>
          <table className="w-full min-w-[18rem] border-collapse">
            <thead>
              <tr>
                <th className={th}>Bandwidth</th>
                <th className={th}>Equivalent transfer rate</th>
              </tr>
            </thead>
            <tbody>
              {MbpsRows.map((row) => (
                <tr key={row.mbps}>
                  <td className={td}>{row.mbps}</td>
                  <td className={td}>{row.mbs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          These are theoretical SI conversions before network overhead.
        </p>
      </section>

      <section id="bw-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...BW_FAQS]} />
        </div>
      </section>
    </article>
  );
}
