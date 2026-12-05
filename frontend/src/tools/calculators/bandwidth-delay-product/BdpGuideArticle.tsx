import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  calculateBandwidthDelayProduct,
  convertBandwidthToBitsPerSecond,
  convertBitsToOutputUnit,
  convertRTTToSeconds,
  formatNumber,
} from './calculation';
import { BDP_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const exBits = calculateBandwidthDelayProduct(
  convertBandwidthToBitsPerSecond(100, 'Mbit/s'),
  convertRTTToSeconds(50, 'ms')
);
const exMbit = convertBitsToOutputUnit(exBits, 'Mbit');

export function BdpGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Bandwidth-delay product (BDP) describes how much data can be “in
          flight” on a path: multiply link bandwidth by round-trip time. Network
          engineers use BDP to reason about pipe capacity, TCP windows, and why
          high-bandwidth, high-latency links need larger buffers to stay full.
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
            href="/tools/ip-subnet-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            IP Subnet Calculator
          </Link>
          .
        </div>
      </section>

      <section id="bdp-defs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Bandwidth delay product, bandwidth and RTT — Definitions
        </h2>
        <h3 className="mt-4 text-base font-semibold text-accent">Bandwidth</h3>
        <p className="mt-2 text-muted-foreground">
          Bandwidth is the maximum data transfer rate of a connection, normally
          expressed in bits per second (bit/s, Mbit/s, Gbit/s). Higher bandwidth
          means more bits can leave the sender each second.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Round-trip time (RTT)
        </h3>
        <p className="mt-2 text-muted-foreground">
          RTT is the time for a packet to travel to a destination and for the
          acknowledgment to return. It includes propagation, queuing, and
          processing delay on the path.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Bandwidth Delay Product
        </h3>
        <p className="mt-2 text-muted-foreground">
          BDP is the amount of data that can be in transit during one RTT. On
          high-bandwidth, high-latency networks (long-haul, satellite, some
          WAN links), BDP grows large and TCP windows must be sized accordingly
          or the path stays underutilized.
        </p>
      </section>

      <section id="bdp-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Formula for the BDP
        </h2>
        <div className={formulaBox}>
          <p className="font-medium">BDP = B × RTT</p>
          <p>
            B = bandwidth in bits per second · RTT = round-trip time in seconds
            · BDP = product in bits.
          </p>
          <p className="font-medium">BDP (bytes) = (B × RTT) / 8</p>
        </div>
        <p className="mt-3 text-muted-foreground">
          This calculator normalizes bandwidth to bit/s and RTT to seconds,
          multiplies, then converts bits into your chosen output unit using SI
          decimal scales (1 Kbit = 1,000 bits; 1 KB = 1,000 bytes).
        </p>
      </section>

      <section id="bdp-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I use the bandwidth delay product calculator? — Example
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter your network bandwidth.</li>
          <li>Select the correct bandwidth unit.</li>
          <li>Enter round-trip delay time.</li>
          <li>Select the RTT unit.</li>
          <li>Select the desired BDP output unit.</li>
          <li>Read the calculated bandwidth-delay product.</li>
        </ol>
        <div className={formulaBox}>
          <p>
            Example: 100 Mbit/s × 50 ms = 100,000,000 × 0.05 = 5,000,000 bits ={' '}
            {formatNumber(exMbit)} Mbit.
          </p>
          <p>
            That {formatNumber(exMbit)} Mbit is the theoretical amount of data
            that can be in transit during one round-trip interval.
          </p>
        </div>
      </section>

      <section id="bdp-why" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why and when do I need to determine the BDP for networks?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Use BDP when sizing TCP windows, tuning long-distance or satellite
          links, optimizing data-center or WAN throughput, or troubleshooting
          paths that look “fast” on paper but underperform. An insufficient
          receive window relative to BDP can cap throughput long before the
          physical link is saturated. Remember: BDP is theoretical—loss,
          congestion control, and application behavior still matter.
        </p>
      </section>

      <section id="bdp-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...BDP_FAQS]} />
        </div>
      </section>
    </article>
  );
}
