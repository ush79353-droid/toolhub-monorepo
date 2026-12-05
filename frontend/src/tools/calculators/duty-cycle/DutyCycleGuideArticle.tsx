import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  calculateDutyCyclePct,
  convertTimeToNanoseconds,
  formatDutyCycle,
} from './calculation';
import { DC_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

function Waveform({
  dutyPct,
  label,
}: {
  dutyPct: number;
  label: string;
}) {
  const w = 280;
  const h = 72;
  const mid = 36;
  const onW = Math.max(2, (dutyPct / 100) * w);
  return (
    <figure className="mt-3">
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="mx-auto h-auto w-full max-w-sm"
        role="img"
        aria-label={`${label} square-wave sketch`}
      >
        <line
          x1="0"
          y1={mid}
          x2={w}
          y2={mid}
          stroke="#cbd5e1"
          strokeWidth="1"
        />
        <path
          d={`M0 ${mid + 18} L0 ${mid - 18} L${onW} ${mid - 18} L${onW} ${
            mid + 18
          } L${w} ${mid + 18}`}
          fill="none"
          stroke="#0ea5e9"
          strokeWidth="2.5"
        />
        <text x="4" y="14" fontSize="11" fill="#64748b">
          {label}
        </text>
      </svg>
    </figure>
  );
}

const ex25 = formatDutyCycle(
  calculateDutyCyclePct(
    convertTimeToNanoseconds(2, 'ms'),
    convertTimeToNanoseconds(8, 'ms')
  )
);
const ex50 = formatDutyCycle(
  calculateDutyCyclePct(
    convertTimeToNanoseconds(5, 'ms'),
    convertTimeToNanoseconds(10, 'ms')
  )
);
const ex75 = formatDutyCycle(
  calculateDutyCyclePct(
    convertTimeToNanoseconds(6, 'ms'),
    convertTimeToNanoseconds(8, 'ms')
  )
);

export function DutyCycleGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Duty Cycle Calculator finds the ON-time percentage of a periodic
          signal from pulse width and period, or solves pulse width when you
          know the desired duty cycle. It also reports pulse-off time and
          frequency—useful for PWM, motor drives, LED dimming, power
          electronics, and microcontroller timing.
        </p>
      </section>

      <section id="dc-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is the duty cycle?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Duty cycle describes the proportion of a signal&apos;s period during
          which it is active. In one period you have ON time (tON), OFF time
          (tOFF), total period T = tON + tOFF, and frequency f = 1/T.
        </p>
        <div className={formulaBox}>
          <p>
            Example: ON = 2 ms, OFF = 3 ms, T = 5 ms → D = (2/5)×100 ={' '}
            <strong>40%</strong>. The signal is active for 40% of each period.
          </p>
        </div>
        <Waveform dutyPct={40} label="40% duty (conceptual)" />
      </section>

      <section id="dc-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I calculate the duty cycle from the pulse width?
        </h2>
        <div className={formulaBox}>
          <p className="font-medium text-amber-950">
            D = (tON / T) × 100%
          </p>
          <p>
            Reverse: tON = (D / 100) × T · Off-time: tOFF = T − tON
          </p>
        </div>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Measure or choose pulse width (tON).</li>
          <li>Measure or choose the period (T).</li>
          <li>Convert both values to the same time unit.</li>
          <li>Divide tON by T, then multiply by 100.</li>
        </ol>
        <div className={calloutClass}>
          Pulse width = 2 ms, period = 8 ms → D = (2/8)×100 ={' '}
          <strong>{ex25}</strong>.
        </div>
      </section>

      <section id="dc-why" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why is the duty cycle useful?
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong className="text-accent">PWM control</strong> — changing D
            sets the average output of a fixed-frequency switcher.
          </li>
          <li>
            <strong className="text-accent">Motor speed</strong> — higher duty
            often means more average power to a DC motor (within drive limits).
          </li>
          <li>
            <strong className="text-accent">LED dimming</strong> — perceived
            brightness tracks ON fraction when switching is fast enough.
          </li>
          <li>
            <strong className="text-accent">Power electronics</strong> —
            converters regulate energy transfer via duty cycle.
          </li>
          <li>
            <strong className="text-accent">Microcontrollers</strong> — timers
            generate PWM for actuators and power stages.
          </li>
        </ul>
        <Waveform dutyPct={25} label="25% duty" />
        <Waveform dutyPct={50} label="50% duty" />
        <Waveform dutyPct={75} label="75% duty" />
        <div className={calloutClass}>
          Ideal average voltage for 0↔Vhigh PWM: Vavg = (D/100) × Vhigh. At
          60% and 5 V, Vavg = 3 V (ideal waveform average, not every load
          voltage).
        </div>
      </section>

      <section id="dc-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Examples of calculating the duty cycle
        </h2>
        <div className={formulaBox}>
          <p>
            <strong>Example 1:</strong> 2 ms / 8 ms → {ex25}
          </p>
          <p>
            <strong>Example 2:</strong> 5 ms / 10 ms → {ex50}
          </p>
          <p>
            <strong>Example 3:</strong> 6 ms / 8 ms → {ex75}
          </p>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[280px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">Pulse width</th>
                <th className="py-2 pr-3 font-semibold">Period</th>
                <th className="py-2 font-semibold">Duty cycle</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">2 ms</td>
                <td className="py-2 pr-3">8 ms</td>
                <td className="py-2">25%</td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">5 ms</td>
                <td className="py-2 pr-3">10 ms</td>
                <td className="py-2">50%</td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">6 ms</td>
                <td className="py-2 pr-3">8 ms</td>
                <td className="py-2">75%</td>
              </tr>
              <tr>
                <td className="py-2 pr-3">8 ms</td>
                <td className="py-2 pr-3">10 ms</td>
                <td className="py-2">80%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="dc-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...DC_FAQS]} />
        </div>
      </section>
    </article>
  );
}
