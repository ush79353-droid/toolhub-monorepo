import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  SPEED_OF_LIGHT_MPS,
  exampleEthernetDelayS,
  exampleLongHaulDelayS,
} from './calculation';
import { PD_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function PropagationDelayGuideArticle() {
  const longS = exampleLongHaulDelayS(5667);
  const ethS = exampleEthernetDelayS(3, 0.65);
  const ethV = SPEED_OF_LIGHT_MPS * 0.65;

  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Propagation delay is the flight time of an electromagnetic signal
          between two points. Distance, the vacuum speed of light, and the
          medium&apos;s velocity factor set how long a router-to-router hop
          takes before processing and queuing even begin.
        </p>
      </section>

      <section id="pd-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is propagation delay?
        </h2>
        <p className="mt-3 text-muted-foreground">
          It is the time for a signal to traverse a transmission medium—fiber,
          copper, free space, or PCB dielectric. Cable construction and
          dielectric constant change propagation speed. Propagation delay is
          only one part of end-to-end latency.
        </p>
        <div className={calloutClass}>
          Do not equate propagation delay with total network latency.
          Transmission, processing, and queuing delay add separately.
        </div>
      </section>

      <section id="pd-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do you calculate propagation delay?
        </h2>
        <div className={formulaBox}>
          <p>
            <strong>t = d / v</strong>
          </p>
          <p>
            <strong>v = c × VF</strong>
          </p>
          <p>
            <strong>t = d / (c × VF)</strong>
          </p>
          <p>c = 299,792,458 m/s · VF = v / c · 0 &lt; VF ≤ 1</p>
        </div>
      </section>

      <section id="pd-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Propagation delay calculator example
        </h2>
        <p className="mt-3 font-medium text-accent">
          Example A — long-distance (vacuum / free-space VF≈1)
        </p>
        <div className={formulaBox}>
          <p>d = 5,667 km = 5,667,000 m · v = c</p>
          <p>
            t = 5,667,000 / 299,792,458 ≈ {longS.toFixed(6)} s ≈{' '}
            {(longS * 1000).toFixed(3)} ms
          </p>
        </div>
        <p className="mt-4 font-medium text-accent">
          Example B — Ethernet cable
        </p>
        <div className={formulaBox}>
          <p>d = 3 m · VF = 0.65</p>
          <p>v = c × 0.65 ≈ {ethV.toExponential(4)} m/s</p>
          <p>
            t = 3 / v ≈ {ethS.toExponential(4)} s ≈ {(ethS * 1e9).toFixed(3)}{' '}
            ns
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Both examples call the same engine functions used by the calculator
          UI.
        </p>
      </section>

      <section id="pd-why" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why does propagation delay matter?
        </h2>
        <p className="mt-3 text-muted-foreground">
          It bounds hop times in WANs, data centers, satellite links, and
          real-time apps. Designers combine it with serialization delay and
          buffering to size timeouts, RTT budgets, and synchronization margins.
        </p>
      </section>

      <section id="pd-related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/cable-impedance-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Cable Impedance Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/pcb-impedance-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              PCB Impedance Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/pcb-trace-resistance-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              PCB Trace Resistance Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="pd-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...PD_FAQS]} />
        </div>
      </section>
    </article>
  );
}
