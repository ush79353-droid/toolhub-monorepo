import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { EXAMPLES, MD_FAQS, TEMPO_TABLE } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const tipClass =
  'mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const related = [
  { slug: 'bpm-calculator', label: 'BPM Calculator' },
  { slug: 'key-signature-calculator', label: 'Key Signature Calculator' },
  { slug: 'chord-calculator', label: 'Chord Calculator' },
  { slug: 'chord-finder', label: 'Chord Finder' },
  { slug: 'guitar-string-tension-calculator', label: 'Guitar String Tension Calculator' },
  { slug: 'delay-and-reverb-calculator', label: 'Delay and Reverb Calculator' },
] as const;

export function MusicDurationGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Musical duration is the running time of a passage once tempo, meter,
          and measure count are fixed. This calculator converts those parameters
          into minutes, seconds, and milliseconds, with an explicit beat unit so
          compound meters are not misread as simple quarter-note counts.
        </p>
      </section>

      <section id="md-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I use the Music Duration Calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select the musical time signature (or enter a custom N/D).</li>
          <li>Enter tempo in BPM, or choose a tempo marking preset.</li>
          <li>Confirm beats per measure for the selected beat unit.</li>
          <li>Enter the number of measures to perform.</li>
          <li>Choose the tempo beat unit (quarter, dotted quarter, etc.).</li>
          <li>Read the total duration, per-measure time, and beat totals.</li>
          <li>Optionally store the result in this browser session list.</li>
        </ol>
        <div className={calloutClass}>
          Example: 100 measures of 4/4 at 120 quarter-note BPM →{' '}
          {EXAMPLES.ex1.parts.phrase} ({EXAMPLES.ex1.totalSeconds} s).
        </div>
      </section>

      <section id="md-duration" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is duration in music?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Duration can mean a single note’s length or the total running time of
          a piece. Note duration depends on written values and tempo; piece
          duration also depends on how many measures you play and how the meter
          packs beats into each bar. Time signatures matter because they change
          quarter-note content per measure even when BPM stays constant.
        </p>
        <div className={tipClass}>
          <p className="font-mono text-sm">D = M × B × 60 / T</p>
          <p className="mt-2 text-sm">
            D seconds · M measures · B beats per measure (tempo unit) · T BPM
          </p>
        </div>
      </section>

      <section id="md-tempo" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is tempo in music?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Tempo is the speed of the beat, usually stated in beats per minute
          (BPM). At 60 BPM each beat lasts one second; at 120 BPM each beat
          lasts half a second. Faster tempos shorten total piece duration when
          the measure count is unchanged.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>60 BPM → 1.0 s per beat</li>
          <li>90 BPM → ≈0.667 s per beat</li>
          <li>120 BPM → 0.5 s per beat</li>
          <li>150 BPM → 0.4 s per beat</li>
        </ul>
      </section>

      <section id="md-markings" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Tempo markings in music
        </h2>
        <p className="mt-3 text-muted-foreground">
          Italian tempo words suggest approximate ranges that vary by period and
          composer. Use them as starting points, then refine with a metronome.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[28rem] text-left text-sm">
            <thead className="bg-muted/60">
              <tr>
                <th className="px-3 py-2">Marking</th>
                <th className="px-3 py-2">Meaning</th>
                <th className="px-3 py-2">Approx. BPM</th>
              </tr>
            </thead>
            <tbody>
              {TEMPO_TABLE.map((row) => (
                <tr key={row.marking} className="border-t border-border">
                  <td className="px-3 py-2 font-medium">{row.marking}</td>
                  <td className="px-3 py-2">{row.meaning}</td>
                  <td className="px-3 py-2">{row.bpmRange}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="md-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate music duration
        </h2>
        <p className="mt-3 text-muted-foreground">
          For quarter-note BPM, convert the signature to quarter-note
          equivalents per measure, then scale by measures and tempo:
        </p>
        <div className={tipClass}>
          <p className="font-mono text-sm">Q = N × 4 / D</p>
          <p className="mt-2 font-mono text-sm">D_total = M × Q × 60 / T</p>
        </div>
        <p className="mt-3 text-muted-foreground">
          When BPM counts another unit (for example a dotted quarter), divide
          each measure into that unit instead of assuming every numerator digit
          is a quarter-note beat. Changing the beat unit without changing the
          BPM number changes the physical length of every bar.
        </p>
      </section>

      <section id="md-meters" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Time signatures in music
        </h2>
        <p className="mt-3 text-muted-foreground">
          The numerator counts how many of the denominator’s note values fit in
          a bar. Simple meters (2/4, 3/4, 4/4) usually feel one beat per written
          quarter. Compound meters (6/8, 9/8, 12/8) often feel in dotted-quarter
          beats: 6/8 as two groups of three eighths, not six independent
          quarter-note pulses.
        </p>
        <div className={calloutClass}>
          6/8 at dotted-quarter BPM uses 2 beats per measure. Counting six
          eighth-note BPM pulses would require a different BPM number for the
          same sounding tempo.
        </div>
      </section>

      <section id="md-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Worked duration examples
        </h2>
        <ol className="mt-3 list-decimal space-y-3 pl-5 text-muted-foreground">
          <li>
            <strong className="text-accent">4/4 · 120 quarter BPM · 100 bars</strong>
            {' — '}
            {EXAMPLES.ex1.parts.phrase} ({EXAMPLES.ex1.totalSeconds} s). Beat
            unit: quarter note.
          </li>
          <li>
            <strong className="text-accent">3/4 · 90 quarter BPM · 60 bars</strong>
            {' — '}
            {EXAMPLES.ex2.parts.phrase} ({EXAMPLES.ex2.totalSeconds} s).
          </li>
          <li>
            <strong className="text-accent">2/4 · 60 quarter BPM · 30 bars</strong>
            {' — '}
            {EXAMPLES.ex3.parts.phrase} ({EXAMPLES.ex3.totalSeconds} s).
          </li>
          <li>
            <strong className="text-accent">
              6/8 · 120 dotted-quarter BPM · 40 bars
            </strong>
            {' — '}
            {EXAMPLES.ex4.parts.phrase} ({EXAMPLES.ex4.totalSeconds} s). Two
            dotted-quarter beats per measure.
          </li>
        </ol>
      </section>

      <section id="md-uses" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Practical uses of music duration calculation
        </h2>
        <p className="mt-3 text-muted-foreground">
          Arrangers estimate song length before recording; film composers fit
          cues to picture; teachers plan rehearsal blocks; DJs and producers
          check whether an edit will fit a set or podcast slot. Anywhere tempo
          and bar count are known, running time follows.
        </p>
      </section>

      <section id="md-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...MD_FAQS]} />
        </div>
      </section>

      <section id="md-related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          {related.map((r) => (
            <li key={r.slug}>
              <Link
                href={`/tools/${r.slug}`}
                className="text-primary underline-offset-2 hover:underline"
              >
                {r.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
