import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { calculateSimpleBaudRate } from './calculation';
import { BR_FAQS, COMMON_BAUD_ROWS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const tableWrap = 'mt-4 w-full overflow-x-auto rounded-xl border border-border';
const th =
  'border-b border-border bg-muted/40 px-3 py-2 text-left text-xs font-semibold text-accent';
const td = 'border-b border-border/70 px-3 py-2 text-sm text-muted-foreground';

const ex2400 = calculateSimpleBaudRate(9600, 4);

export function BaudRateGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Baud rate is the number of symbols sent each second on a digital link.
          Bit rate counts bits; baud rate counts symbol intervals. Modulation
          that packs more bits into each symbol can raise bit rate without
          raising baud rate. This calculator covers simple Rb/k conversion,
          ideal ASK and educational FSK bandwidth models, and baud → symbol
          frequency.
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

      <section id="br-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is baud rate?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Baud rate measures symbols (signaling events) per second. A symbol may
          represent one bit or several bits depending on the constellation. Bit
          rate is bits per second; baud rate is symbols per second. They match
          only when each symbol carries exactly one bit.
        </p>
      </section>

      <section id="br-calc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Baud rate calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Choose Simple rate (bit rate and bits/symbol), ASK bandwidth (ideal
          binary Nyquist), FSK bandwidth with mark–space separation (documented
          educational model), or Baud rate to frequency (fs = B). Units are
          normalized to Hz or Bd before math.
        </p>
      </section>

      <section id="br-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Baud rate formula</h2>
        <div className={formulaBox}>
          <p className="font-medium">B = Rb / k</p>
          <p>
            B = baud rate · Rb = bit rate · k = bits per symbol. Example: 9600
            bps with k = 4 → B = {ex2400} Bd.
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          More bits per symbol reduce the symbol rate needed for the same bit
          rate—at the cost of denser constellations and often higher SNR needs.
        </p>
      </section>

      <section id="br-bits" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Baud rate from bits
        </h2>
        <p className="mt-3 text-muted-foreground">
          Enter bit rate in bits/s and bits per symbol, then divide. Example:
          9600 bps and 2 bits/symbol → 4800 Bd.
        </p>
      </section>

      <section id="br-ask" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Baud rate from ASK bandwidth
        </h2>
        <div className={formulaBox}>
          <p className="font-medium">B = BW / 2</p>
          <p>
            Ideal binary ASK Nyquist model. Example: BW = 9600 Hz → B = 4800 Bd.
            Practical bandwidth depends on pulse shaping and filtering.
          </p>
        </div>
      </section>

      <section id="br-fsk" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Baud rate from FSK bandwidth
        </h2>
        <p className="mt-3 text-muted-foreground">
          Frequency-shift keying uses different tones for symbols. Bandwidth
          depends on tone spacing, symbol rate, modulation index, and spectral
          shaping—there is no single universal FSK formula.
        </p>
        <div className={formulaBox}>
          <p className="font-medium">BW ≈ Δf + 2·B → B = (BW − Δf) / 2</p>
          <p>
            Educational model: Δf is the full mark–space frequency separation.
            Example: BW = 20 kHz, Δf = 4 kHz → B = 8 kBd. Binary MSK-style
            approximations (BW ≈ Rb) are different assumptions—do not mix them.
          </p>
        </div>
      </section>

      <section id="br-freq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Baud rate to frequency
        </h2>
        <div className={formulaBox}>
          <p className="font-medium">fs = B</p>
          <p>
            Example: 4800 Bd = 4800 symbols/s. This is symbol rate, not carrier
            frequency.
          </p>
        </div>
      </section>

      <section id="br-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate baud rate?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select the calculation method.</li>
          <li>Enter bit rate or bandwidth as required.</li>
          <li>Enter bits per symbol when needed.</li>
          <li>Select correct units.</li>
          <li>Review ASK/FSK model assumptions.</li>
          <li>Read and copy the result.</li>
        </ol>
      </section>

      <section id="br-common" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Common baud rates</h2>
        <p className="mt-3 text-muted-foreground">
          When one bit is sent per symbol, bit rate equals baud rate (common
          UART presets):
        </p>
        <div className={tableWrap}>
          <table className="w-full min-w-[18rem] border-collapse">
            <thead>
              <tr>
                <th className={th}>Bit rate</th>
                <th className={th}>Bits per symbol</th>
                <th className={th}>Baud rate</th>
              </tr>
            </thead>
            <tbody>
              {COMMON_BAUD_ROWS.map((row) => (
                <tr key={row.bitRate}>
                  <td className={td}>{row.bitRate}</td>
                  <td className={td}>{row.bitsPerSymbol}</td>
                  <td className={td}>{row.baud}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="br-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...BR_FAQS]} />
        </div>
      </section>
    </article>
  );
}
