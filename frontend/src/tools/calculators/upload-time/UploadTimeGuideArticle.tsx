import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  calculateUploadTime,
  convertFileSizeToBinaryMB,
  convertMbpsToMBps,
  convertMBpsToMbps,
  convertUploadSpeedToDecimalMBps,
  formatUploadDuration,
  splitUploadDuration,
} from './calculation';
import { UT_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const warnClass =
  'mt-4 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const tableWrap = 'mt-4 w-full overflow-x-auto rounded-xl border border-border';
const th =
  'border-b border-border bg-muted/40 px-3 py-2 text-left text-xs font-semibold text-accent';
const td =
  'border-b border-border/70 px-3 py-2 text-sm tabular-nums text-muted-foreground';

const sizeRows = [
  { unit: '1 KB', eq: '1,024 bytes' },
  { unit: '1 MB', eq: '1,024 KB' },
  { unit: '1 GB', eq: '1,024 MB' },
  { unit: '1 TB', eq: '1,024 GB' },
  { unit: '1 PB', eq: '1,024 TB' },
  { unit: '1 EB', eq: '1,024 PB' },
  { unit: '1 ZB', eq: '1,024 EB' },
  { unit: '1 YB', eq: '1,024 ZB' },
] as const;

const ex1 = calculateUploadTime(
  convertFileSizeToBinaryMB(40, 'MB'),
  convertUploadSpeedToDecimalMBps(2, 'MB/s')
);
const ex2 = calculateUploadTime(
  convertFileSizeToBinaryMB(2, 'GB'),
  convertUploadSpeedToDecimalMBps(10, 'Mbps')
);
const ex3 = calculateUploadTime(
  convertFileSizeToBinaryMB(100, 'GB'),
  convertUploadSpeedToDecimalMBps(50, 'Mbps')
);
const ex2Parts = splitUploadDuration(ex2);
const ex3Parts = splitUploadDuration(ex3);

export function UploadTimeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Uploading sends a file from your device to a remote server—cloud
          storage, a video platform, a backup service, or an email attachment
          pipeline. Upload duration depends on the file size and your available
          upload bandwidth. This calculator estimates theoretical upload time
          using binary file-size units and decimal network speeds.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/download-time-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Download Time Calculator
          </Link>
          {' · '}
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
          {' · '}
          <Link
            href="/tools/streaming-bitrate-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Streaming Bitrate Calculator
          </Link>
          .
        </div>
      </section>

      <section id="ut-units" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Understanding data size units
        </h2>
        <p className="mt-3 text-muted-foreground">
          A <strong className="text-accent">bit</strong> is the smallest unit of
          digital information. A <strong className="text-accent">byte</strong>{' '}
          is 8 bits. File sizes are usually quoted in bytes (KB, MB, GB).
          Internet link speeds are usually quoted in bits per second (Kbps,
          Mbps, Gbps). Network conventions commonly use decimal multiples
          (powers of 1,000) for bit rates, while traditional binary file-size
          ladders use powers of 1,024.
        </p>
        <div className={tableWrap}>
          <table className="min-w-full border-collapse">
            <thead>
              <tr>
                <th className={th}>File size unit</th>
                <th className={th}>Equivalent (binary)</th>
              </tr>
            </thead>
            <tbody>
              {sizeRows.map((row) => (
                <tr key={row.unit}>
                  <td className={td}>{row.unit}</td>
                  <td className={td}>{row.eq}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={calloutClass}>
          For pairwise MB↔GB conversion, see{' '}
          <Link
            href="/tools/mb-to-gb-converter"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            MB to GB Converter
          </Link>
          .
        </div>
      </section>

      <section id="ut-diff" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is the difference between download and upload?
        </h2>
        <p className="mt-3 text-muted-foreground">
          <strong className="text-accent">Downloading</strong> pulls data to
          your device. <strong className="text-accent">Uploading</strong> sends
          data from your device. Download speed and upload speed are different
          capacities; many home plans offer higher download than upload. File
          size is an amount of data; upload speed is how fast that data can be
          sent.
        </p>
        <div className={warnClass}>
          Do not confuse megabits per second (Mbps) with megabytes per second
          (MB/s). 8 bits = 1 byte, so MB/s = Mbps ÷ 8. Example: 40 Mbps ≈ 5 MB/s.
        </div>
        <div className={formulaBox}>
          <p>MB/s = Mbps ÷ 8</p>
          <p>Mbps = MB/s × 8</p>
          <p>
            Check: {convertMBpsToMbps(5)} Mbps ↔ {convertMbpsToMBps(40)} MB/s
            for a 40 Mbps / 5 MB/s pair.
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Measure your real upload rate with a reliable speed test, then enter
          that value here. Sustained uploads are often lower than a peak test
          result.
        </p>
      </section>

      <section id="ut-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate upload time
        </h2>
        <div className={formulaBox}>
          <p>Upload Time = File Size / Upload Speed</p>
          <p>
            Convert size to binary MB (1024 ladder) and speed to decimal MB/s,
            then divide.
          </p>
          <p>Hours = Floor(Total Seconds / 3600)</p>
          <p>Minutes = Floor((Total Seconds Modulo 3600) / 60)</p>
          <p>Seconds = Total Seconds Modulo 60</p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Actual uploads can take longer because of network congestion, Wi-Fi
          quality, server limits, protocol overhead, connection stability, and
          other devices sharing the link. The calculator reports a theoretical
          estimate, not a guarantee.
        </p>
      </section>

      <section id="ut-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Worked examples</h2>

        <h3 className="mt-4 text-base font-semibold text-accent">
          Example 1 — small file
        </h3>
        <div className={formulaBox}>
          <p>40 MB ÷ 2 MB/s = {ex1} seconds</p>
          <p>Display: {formatUploadDuration(ex1)}</p>
        </div>

        <h3 className="mt-4 text-base font-semibold text-accent">
          Example 2 — large video (2 GB @ 10 Mbps)
        </h3>
        <div className={formulaBox}>
          <p>2 GB = 2,048 MB (binary)</p>
          <p>10 Mbps ÷ 8 = 1.25 MB/s</p>
          <p>
            2,048 ÷ 1.25 = {ex2} seconds ≈ {ex2Parts.minutes} minutes,{' '}
            {Math.round(ex2Parts.seconds)} seconds
          </p>
          <p>{formatUploadDuration(ex2)}</p>
        </div>

        <h3 className="mt-4 text-base font-semibold text-accent">
          Example 3 — backup (100 GB @ 50 Mbps)
        </h3>
        <div className={formulaBox}>
          <p>100 GB = 102,400 MB</p>
          <p>50 Mbps ÷ 8 = 6.25 MB/s</p>
          <p>
            102,400 ÷ 6.25 = {ex3} seconds = {ex3Parts.hours} hours,{' '}
            {ex3Parts.minutes} minutes, {ex3Parts.seconds} seconds
          </p>
          <p>{formatUploadDuration(ex3)}</p>
        </div>
      </section>

      <section id="ut-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...UT_FAQS]} />
        </div>
      </section>
    </article>
  );
}
