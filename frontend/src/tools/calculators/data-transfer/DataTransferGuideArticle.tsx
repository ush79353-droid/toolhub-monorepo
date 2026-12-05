import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  calculateTransferTime,
  convertFileSizeToBytes,
  convertSpeedToBitsPerSecond,
  formatTransferDuration,
} from './calculation';
import { DT_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const exSeconds = calculateTransferTime(
  convertFileSizeToBytes(600, 'MB'),
  convertSpeedToBitsPerSecond(15, 'Mbit/s')
);

export function DataTransferGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Data transfer moves files across a link—downloads, USB copies, or
          phone migrations. Larger files and slower speeds take longer. This
          calculator estimates duration from size and speed, speed from size and
          time, or transferred volume from speed and time. Results are
          theoretical; overhead and congestion usually make real transfers
          slower.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/bandwidth-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Bandwidth Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/bandwidth-delay-product-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Bandwidth Delay Product Calculator
          </Link>
          .
        </div>
      </section>

      <section id="dt-speeds" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Data transfer speeds and duration
        </h2>
        <div className={formulaBox}>
          <p className="font-medium">Speed = Data transferred / Duration</p>
          <p className="font-medium">Duration = Data transferred / Speed</p>
          <p>
            With size S in bytes and rate R in bit/s: t = (S × 8) / R. Example:
            600 MB at 15 Mbit/s (SI) → {exSeconds} seconds (
            {formatTransferDuration(exSeconds)}).
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Distinguish bits vs bytes and SI (KB = 1,000 B) vs IEC (KiB = 1,024 B).
          Network plans are often sold in Mbit/s while file managers show MB/s.
        </p>
      </section>

      <section id="dt-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Data transfer calculator — how to use this tool
        </h2>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Transfer duration
        </h3>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Enter file size and unit (SI or IEC).</li>
          <li>Enter transfer speed and unit.</li>
          <li>Select Calculate transfer time.</li>
        </ol>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Transfer speed
        </h3>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Enter file size and measured duration.</li>
          <li>Select Calculate transfer speed.</li>
        </ol>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Data transferred
        </h3>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Enter speed and duration.</li>
          <li>Select Calculate data transferred.</li>
        </ol>
      </section>

      <section id="dt-iphone" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to transfer data from one iPhone to another
        </h2>
        <p className="mt-3 text-muted-foreground">
          Common Apple paths include Quick Start / device-to-device migration and
          iCloud backup &amp; restore. Keep both devices charged, on Wi-Fi, and
          with enough free storage. Transfer time grows with photos, videos, and
          apps—you can estimate duration here from approximate data size and
          effective Wi-Fi speed, but this calculator does not connect to or
          measure an iPhone.
        </p>
      </section>

      <section id="dt-android" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to transfer data from Android to iPhone
        </h2>
        <p className="mt-3 text-muted-foreground">
          Apple&apos;s Move to iOS app can migrate contacts, messages, photos,
          videos, and some account data over a temporary Wi-Fi link during iPhone
          setup. Devices must be compatible, close, and uninterrupted. Estimate
          duration from total media size and link speed; actual results vary with
          RF noise, battery, and app limitations. Encrypted or unsupported data
          may not move.
        </p>
      </section>

      <section id="dt-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...DT_FAQS]} />
        </div>
      </section>
    </article>
  );
}
