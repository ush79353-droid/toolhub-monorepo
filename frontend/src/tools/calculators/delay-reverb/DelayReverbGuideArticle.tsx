import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { formatMs } from '../bpm/calculation';
import { noteDurationMs } from './calculation';
import { DR_FAQS, EXAMPLE_NOTE_ROWS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const tipClass =
  'mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

export function DelayReverbGuideArticle() {
  const eighthPredelay = noteDurationMs(120, 'eighth');
  const sixteenthPredelay = noteDurationMs(120, 'sixteenth');
  const dottedEighth = noteDurationMs(120, 'dotted-eighth');

  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Delay and reverb shape depth and rhythm in a mix. This calculator
          converts tempo into millisecond note lengths so you can set
          tempo-synced delays, pre-delays, and decay references that lock to
          the song instead of floating at arbitrary times.
        </p>
      </section>

      <section id="dr-why" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why are delay and reverb important?
        </h2>
        <p className="mt-3 text-muted-foreground">
          <strong>Delay</strong> creates distinct repetitions—echoes you can
          count. <strong>Reverb</strong> creates a dense wash of reflections
          that imply a room, hall, or plate. Timing matters: if a slapback is
          off the groove, or a vocal reverb blooms too early, clarity and
          groove suffer.
        </p>
        <p className="mt-3 text-muted-foreground">
          Tempo synchronization keeps repeats and tails related to the beat.
          Pre-delay preserves the dry attack before the wash arrives. Decay
          sets how long that space rings—short for intimacy, long for drama.
        </p>
        <div className={calloutClass}>
          Delay = discrete echoes. Reverb = continuous spatial cloud. Both
          benefit from millisecond values derived from BPM.
        </div>
      </section>

      <section id="dr-useful" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          The usefulness of a reverb time calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          A timing calculator helps you:
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Convert BPM into exact note durations.</li>
          <li>Choose pre-delay that leaves consonants intelligible.</li>
          <li>Pick decay references that end before the next phrase.</li>
          <li>Match delay throws to eighths, dotted eighths, or triplets.</li>
          <li>Avoid muddy overlap when busy arrangements leave little space.</li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Example: at 120 BPM, an eighth-note delay is{' '}
          {formatMs(eighthPredelay)}. A sixteenth-note pre-delay is{' '}
          {formatMs(sixteenthPredelay)}. A dotted-eighth throw is{' '}
          {formatMs(dottedEighth)}—classic for rhythmic delays.
        </p>
      </section>

      <section id="dr-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I calculate reverb time?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Obtain the song tempo in BPM (quarter-note pulse).</li>
          <li>Calculate the quarter-note duration.</li>
          <li>Select the required note value (or dotted / triplet variant).</li>
          <li>Multiply by the note’s multiplier.</li>
          <li>Read the result in milliseconds.</li>
          <li>Use it as a tempo-synced reference for delay, pre-delay, or decay.</li>
        </ol>
        <div className={tipClass}>
          <p className="font-mono text-sm">
            T<sub>beat</sub> = 60000 / BPM
          </p>
          <p className="mt-2 font-mono text-sm">
            T<sub>note</sub> = T<sub>beat</sub> × M
          </p>
          <p className="mt-2 text-sm">
            At 120 BPM, T<sub>beat</sub> = 500 ms. Eighth notes use M = 0.5 →
            250 ms; sixteenths use M = 0.25 → 125 ms.
          </p>
        </div>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Visual: 120 BPM note lengths
        </h3>
        <div className="mt-3 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-accent">
              <tr>
                <th className="px-3 py-2 font-semibold">Note</th>
                <th className="px-3 py-2 font-semibold">Duration</th>
                <th className="px-3 py-2 font-semibold">Relative bar</th>
              </tr>
            </thead>
            <tbody>
              {EXAMPLE_NOTE_ROWS.map((row) => (
                <tr key={row.label} className="border-t border-border">
                  <td className="px-3 py-2 text-muted-foreground">
                    {row.label}
                  </td>
                  <td className="px-3 py-2 font-mono tabular-nums text-accent">
                    {formatMs(row.ms)}
                  </td>
                  <td className="px-3 py-2">
                    <div className="h-2 max-w-[14rem] rounded bg-primary/15">
                      <div
                        className="h-2 rounded bg-primary"
                        style={{
                          width: `${Math.min(100, (row.ms / 2000) * 100)}%`,
                        }}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-muted-foreground">
          Longer note values stretch the same beat; shorter values subdivide
          it. Compound meters (6/8, 9/8, 12/8) still use quarter-note BPM for
          written note math, while the calculator shows a dotted-quarter pulse
          for the felt beat.
        </p>
      </section>

      <section id="dr-predelay" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is pre-delay in reverb?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Pre-delay is the silence (or dry-only window) between the original
          sound and the start of the reverb. It lets the attack speak before
          the room arrives—especially useful on vocals and drums.
        </p>
        <div className={calloutClass}>
          <p className="text-sm font-medium">Timeline</p>
          <p className="mt-2 font-mono text-xs sm:text-sm">
            Original sound → Pre-delay → Reverb onset → Decay
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Short pre-delay (often a thirty-second or less) glues the source into
          the space. Longer pre-delay (eighth or more at moderate tempos)
          creates a slap-like separation. Pre-delay is not decay: one controls
          when the wash starts; the other controls how long it lasts.
        </p>
        <div className={tipClass}>
          Preset Hall / Room / Plate values here are creative starting points
          synced to note lengths—not measured RT60 from a real room.
        </div>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Related calculators
        </h2>
        <div className="mt-3 flex flex-wrap gap-x-1 gap-y-2 text-sm text-muted-foreground">
          <Link
            href="/tools/bpm-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            BPM Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/music-interval-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Music Interval Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/music-scale-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Music Scale Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/chord-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Chord Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/audio-file-size-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Audio File Size Calculator
          </Link>
        </div>
      </section>

      <section id="dr-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...DR_FAQS]} />
        </div>
      </section>
    </article>
  );
}
