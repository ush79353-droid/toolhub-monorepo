import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { ABS_FAQS } from './content';

export function AudiobookSpeedGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Audiobook Speed Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Estimate how long an audiobook takes at a chosen playback speed, and
          how much time you save versus 1×. Divide original length by speed:
          faster playback shortens listening time; slower playback lengthens it.
          Related:{' '}
          <Link
            href="/tools/time-duration-calculator"
            className="text-primary hover:underline"
          >
            Time Duration Calculator
          </Link>
          ,{' '}
          <Link
            href="/tools/time-calculator"
            className="text-primary hover:underline"
          >
            Time Calculator
          </Link>
          .
        </p>
      </section>

      <section id="why-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why would I need to calculate the audiobook time?
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>See how long a title takes at your preferred speed.</li>
          <li>Plan daily or weekly listening sessions.</li>
          <li>Estimate a finish date for a series or backlog.</li>
          <li>Compare 1.25×, 1.5×, 2×, and other speeds.</li>
          <li>Measure time saved (or extra time at slow speeds).</li>
          <li>Fit listening around work, study, and travel.</li>
        </ul>
      </section>

      <section id="practical-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Calculating audiobook time: practical examples
        </h2>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Scenario 1: Changing playback speed
        </h3>
        <p className="mt-2 text-muted-foreground">
          For a <strong className="text-accent">10-hour</strong> audiobook:
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[16rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold text-accent">
                  Playback speed
                </th>
                <th className="py-2 font-semibold text-accent">
                  Listening time
                </th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b border-border">
                <td className="py-2 pr-3">1×</td>
                <td className="py-2">10 hours</td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2 pr-3">1.25×</td>
                <td className="py-2">8 hours</td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2 pr-3">1.5×</td>
                <td className="py-2">6 hours 40 minutes</td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2 pr-3">1.75×</td>
                <td className="py-2">≈ 5 hours 43 minutes</td>
              </tr>
              <tr>
                <td className="py-2 pr-3">2×</td>
                <td className="py-2">5 hours</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="mt-6 text-base font-semibold text-accent">
          Scenario 2: Limited free time
        </h3>
        <p className="mt-2 text-muted-foreground">
          A 12-hour book at 1.5× needs{' '}
          <strong className="text-accent">8 hours</strong> of listening—useful
          when you only have a weekend free.
        </p>

        <h3 className="mt-6 text-base font-semibold text-accent">
          Scenario 3: Time constraints
        </h3>
        <p className="mt-2 text-muted-foreground">
          Required speed S = L ÷ T. Example: 10 hours of audio and 5 hours
          available → <strong className="text-accent">2×</strong>. This ignores
          pauses and interruptions.
        </p>
      </section>

      <section id="how-it-works" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How does the audiobook speed calculator work?
        </h2>
        <div className="mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          <p>
            <strong>Total listening time:</strong> T = L ÷ S
          </p>
          <p>
            <strong>Listening time saved:</strong> Saved = L − T
          </p>
          <p>
            <strong>Percentage saved:</strong> P = (1 − 1/S) × 100
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Example: L = 10 h, S = 1.5 → T ≈ 6.667 h (6 hours 40 minutes), saved ≈
          3.333 h (3 hours 20 minutes), P ≈ 33.33%. At 1.25× save 20%; at 2×
          save 50%.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the audiobook speed calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the original audiobook length in hours (decimals OK).</li>
          <li>Enter the playback speed (for example 1.5).</li>
          <li>Read total listening time.</li>
          <li>Read time saved (or extra time if speed &lt; 1×).</li>
          <li>Change the speed to compare options—results update live.</li>
        </ol>
      </section>

      <section id="audiobook-speed-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...ABS_FAQS]} />
        </div>
      </section>
    </article>
  );
}
