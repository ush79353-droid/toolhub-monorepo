import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  COMPARISON_SPEEDS,
  PBS_FAQS,
  buildComparisonRows,
} from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

const comparisonRows = buildComparisonRows();

export function PlaybackSpeedGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Use our Playback Speed Calculator to find out how long it takes to
          finish an audiobook, podcast, lecture, or video at a different
          playback speed. Enter the original duration and select your preferred
          speed to calculate your new listening time and time saved—or additional
          time when you slow playback below 1×.
        </p>
      </section>

      <section id="what-for" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What the video speed calculator is for
        </h2>
        <p className="mt-3 text-muted-foreground">
          The calculator estimates how long audio or video takes at a chosen
          multiplier. Common uses include online lectures, educational videos,
          podcasts, audiobooks, recorded meetings, training courses, tutorials,
          and presentations—anywhere you want a realistic finish-time estimate
          before you hit play.
        </p>
        <div className={calloutClass}>
          Example: a 60-minute lecture at 2× finishes in 30 minutes.
        </div>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the playback speed calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the original media duration in hours, minutes, and seconds.</li>
          <li>Select a preset playback speed or type a custom multiplier.</li>
          <li>Review the calculated new duration.</li>
          <li>Review time saved (faster) or additional time (slower).</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Results update automatically. Example: 2 hours at 1.5× → 1 hour 20
          minutes listening time, with 40 minutes saved versus 1×.
        </p>
      </section>

      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          The formula for playback speed
        </h2>
        <div className={formulaBox}>
          <p>New Duration = Original Duration ÷ Playback Speed</p>
          <p>Time Difference = Original Duration − New Duration</p>
        </div>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong className="text-accent">1.5×:</strong> 60 minutes → 40
            minutes (20 minutes saved).
          </li>
          <li>
            <strong className="text-accent">2×:</strong> 120 minutes → 60 minutes
            (60 minutes saved).
          </li>
          <li>
            <strong className="text-accent">0.5×:</strong> 60 minutes → 120
            minutes (60 minutes additional).
          </li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Speeds above 1× shorten listening time; speeds below 1× lengthen it.
          At exactly 1× there is no time saved.
        </p>
      </section>

      <section id="comparison-table" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Playback duration at different speeds
        </h2>
        <p className="mt-3 text-muted-foreground">
          The table below uses the same seconds-based engine as the calculator
          (rounded to the nearest second).
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold text-accent">
                  Original
                </th>
                {COMPARISON_SPEEDS.map((s) => (
                  <th key={s} className="py-2 pr-3 font-semibold text-accent">
                    {s}×
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {comparisonRows.map((row) => (
                <tr key={row.originalLabel} className="border-b border-border">
                  <td className="py-2 pr-3 font-medium text-accent">
                    {row.originalLabel}
                  </td>
                  {row.cells.map((cell, i) => (
                    <td key={`${row.originalLabel}-${i}`} className="py-2 pr-3">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="comprehension" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Can you still understand the content at 1.5× speed or more?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Comprehension at higher speeds varies. Factors include content
          complexity, speaker clarity, familiarity with the subject, personal
          preference, natural speech rate, and audio quality. Faster playback
          often works well for familiar or straightforward material; dense
          lectures or unfamiliar topics may need a slower speed. Choose a rate
          that keeps understanding comfortable—this tool only estimates time, not
          learning outcomes.
        </p>
      </section>

      <section id="related-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Related tools</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/audiobook-speed-calculator"
              className="text-primary hover:underline"
            >
              Audiobook Speed Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/time-duration-calculator"
              className="text-primary hover:underline"
            >
              Time Duration Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/time-calculator"
              className="text-primary hover:underline"
            >
              Time Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/hours-between-two-times-calculator"
              className="text-primary hover:underline"
            >
              Hours Between Two Times Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/minutes-to-hours-converter"
              className="text-primary hover:underline"
            >
              Minutes to Hours Converter
            </Link>
          </li>
          <li>
            <Link
              href="/tools/pixel-aspect-ratio-calculator"
              className="text-primary hover:underline"
            >
              Pixel Aspect Ratio Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="playback-speed-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...PBS_FAQS]} />
        </div>
      </section>
    </article>
  );
}
