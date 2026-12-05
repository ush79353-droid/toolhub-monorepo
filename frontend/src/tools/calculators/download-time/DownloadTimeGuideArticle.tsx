import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  calculateDownloadTime,
  convertFileSizeToBytes,
  convertSpeedToBitsPerSecond,
  formatDownloadDuration,
} from './calculation';
import {
  BINARY_SIZE_ROWS,
  DECIMAL_SIZE_ROWS,
  DL_FAQS,
  TWENTY_GB_ROWS,
} from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const tableWrap = 'mt-4 w-full overflow-x-auto rounded-xl border border-border';
const th =
  'border-b border-border bg-muted/40 px-3 py-2 text-left text-xs font-semibold text-accent';
const td = 'border-b border-border/70 px-3 py-2 text-sm text-muted-foreground';

const ex1 = calculateDownloadTime(
  convertFileSizeToBytes(1, 'GB'),
  convertSpeedToBitsPerSecond(100, 'Mbit/s')
);
const ex2 = calculateDownloadTime(
  convertFileSizeToBytes(5, 'GB'),
  convertSpeedToBitsPerSecond(50, 'Mbit/s')
);
const ex3 = calculateDownloadTime(
  convertFileSizeToBytes(100, 'MB'),
  convertSpeedToBitsPerSecond(10, 'MB/s')
);

export function DownloadTimeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Download time is how long it takes to fetch a file at a given speed.
          Larger files and slower links take longer. This calculator estimates
          duration from size and speed, required speed for a target duration, or
          how much you can download in a fixed window. Results are theoretical;
          congestion and overhead usually make real downloads slower.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/data-transfer-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Data Transfer Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/bandwidth-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Bandwidth Calculator
          </Link>
          .
          <span className="mt-2 block">
            More tips on the{' '}
            <a
              href="https://www.youtube.com/@OmegaCalculators"
              className="font-medium text-primary underline-offset-2 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Omega Calculators YouTube channel
            </a>
            —no embedded third-party video on this page without an approved asset.
          </span>
        </div>
      </section>

      <section id="dl-sizes" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Understanding computer file sizes
        </h2>
        <p className="mt-3 text-muted-foreground">
          Digital size starts with bits and bytes (1 byte = 8 bits). SI decimal
          prefixes use powers of 1,000; IEC binary prefixes use powers of 1,024.
          Storage vendors often quote SI; some OS views show binary—so the same
          file can look like “different” sizes.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Decimal (SI)
        </h3>
        <div className={tableWrap}>
          <table className="w-full min-w-[16rem] border-collapse">
            <thead>
              <tr>
                <th className={th}>Unit</th>
                <th className={th}>Equals</th>
              </tr>
            </thead>
            <tbody>
              {DECIMAL_SIZE_ROWS.map((row) => (
                <tr key={row.unit}>
                  <td className={td}>{row.unit}</td>
                  <td className={td}>{row.equals}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Binary (IEC)
        </h3>
        <div className={tableWrap}>
          <table className="w-full min-w-[16rem] border-collapse">
            <thead>
              <tr>
                <th className={th}>Unit</th>
                <th className={th}>Equals</th>
              </tr>
            </thead>
            <tbody>
              {BINARY_SIZE_ROWS.map((row) => (
                <tr key={row.unit}>
                  <td className={td}>{row.unit}</td>
                  <td className={td}>{row.equals}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="dl-why" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why we download computer files
        </h2>
        <p className="mt-3 text-muted-foreground">
          People download software, OS updates, games, videos, music, documents,
          photos, backups, and datasets. Estimating time helps plan when a large
          install or update can finish—especially on metered or slow links.
        </p>
      </section>

      <section id="dl-speeds" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Upload and download speeds
        </h2>
        <p className="mt-3 text-muted-foreground">
          Download speed is how fast data arrives; upload is how fast you send.
          Plans are usually sold in megabits per second (Mbps). File tools often
          show megabytes per second (MB/s).
        </p>
        <div className={formulaBox}>
          <p className="font-medium">1 MB/s = 8 Mbps</p>
          <p>
            Latency and connection quality affect responsiveness; bandwidth
            limits throughput. Wi-Fi interference, congestion, and server limits
            cut real-world speed below the advertised rate.
          </p>
        </div>
      </section>

      <section id="dl-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to determine download time
        </h2>
        <div className={formulaBox}>
          <p className="font-medium">
            Download time = (File size × 8) / Download speed
          </p>
          <p>
            Convert size to bytes, multiply by 8 for bits, divide by bit/s, then
            format as days, hours, minutes, and seconds.
          </p>
        </div>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            Example A: 1 GB @ 100 Mbps → {ex1} s (
            {formatDownloadDuration(ex1)}).
          </li>
          <li>
            Example B: 5 GB @ 50 Mbps → {ex2} s (
            {formatDownloadDuration(ex2)}).
          </li>
          <li>
            Example C: 100 MB @ 10 MB/s → {ex3} s (
            {formatDownloadDuration(ex3)}).
          </li>
        </ul>
      </section>

      <section id="dl-complete" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Download completion time
        </h2>
        <p className="mt-3 text-muted-foreground">
          The result is an ideal completion estimate. Speeds fluctuate, servers
          throttle, and interruptions pause transfers. Treat the number as a
          planning estimate, not a guarantee.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Illustrative: 20 GB (SI) at ideal speeds
        </h3>
        <div className={tableWrap}>
          <table className="w-full min-w-[18rem] border-collapse">
            <thead>
              <tr>
                <th className={th}>Download speed</th>
                <th className={th}>Estimated time</th>
              </tr>
            </thead>
            <tbody>
              {TWENTY_GB_ROWS.map((row) => (
                <tr key={row.speed}>
                  <td className={td}>{row.speed}</td>
                  <td className={td}>{row.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="dl-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...DL_FAQS]} />
        </div>
      </section>
    </article>
  );
}
