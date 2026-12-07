import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { EXAMPLES, FREQUENCY_CHART, NF_FAQS } from './content';
import { OCTAVES } from './types';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const tipClass =
  'mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const related = [
  { slug: 'music-interval-calculator', label: 'Music Interval Calculator' },
  { slug: 'music-scale-calculator', label: 'Music Scale Calculator' },
  { slug: 'music-transposition-calculator', label: 'Music Transposition Calculator' },
  { slug: 'harmonic-series-calculator', label: 'Harmonic Series Calculator' },
  { slug: 'delay-and-reverb-calculator', label: 'Delay and Reverb Calculator' },
  { slug: 'guitar-string-tension-calculator', label: 'Guitar String Tension Calculator' },
  { slug: 'music-duration-calculator', label: 'Music Duration Calculator' },
  { slug: 'key-signature-calculator', label: 'Key Signature Calculator' },
] as const;

function SoundWaveIllustration() {
  return (
    <figure className="mt-4 rounded-xl border border-border bg-muted/20 p-4">
      <svg
        viewBox="0 0 640 220"
        role="img"
        aria-label="High-frequency and low-frequency sound waves with the same amplitude"
        className="h-auto w-full"
      >
        <text x="16" y="28" className="fill-accent text-[13px] font-semibold">
          High frequency (more cycles)
        </text>
        <path
          d="M16 70 C 36 30, 56 110, 76 70 S 116 30, 136 70 S 176 110, 196 70 S 236 30, 256 70 S 296 110, 316 70 S 356 30, 376 70 S 416 110, 436 70 S 476 30, 496 70 S 536 110, 556 70 S 596 30, 616 70"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          className="text-primary"
        />
        <text x="16" y="128" className="fill-accent text-[13px] font-semibold">
          Low frequency (fewer cycles)
        </text>
        <path
          d="M16 170 C 76 110, 136 230, 196 170 S 316 110, 376 170 S 496 230, 556 170 S 616 110, 624 170"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          className="text-sky-700"
        />
        <line
          x1="16"
          y1="70"
          x2="16"
          y2="170"
          stroke="currentColor"
          strokeDasharray="4 4"
          className="text-border"
        />
        <text x="22" y="205" className="fill-muted-foreground text-[11px]">
          Same amplitude · different cycle rate (frequency ≠ loudness)
        </text>
      </svg>
      <figcaption className="mt-2 text-xs text-muted-foreground">
        Frequency is cycles per second. Amplitude is wave height (related to
        loudness), not pitch.
      </figcaption>
    </figure>
  );
}

export function NoteFrequencyGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Every pitched musical note corresponds to a sound-wave frequency.
          This calculator uses scientific pitch notation and twelve-tone equal
          temperament with A4 = 440 Hz to report frequency in hertz and the
          associated wavelength in air at a standard speed of sound (
          {EXAMPLES.speed} m/s).
        </p>
      </section>

      <section id="nf-frequency" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          The frequency of musical notes
        </h2>
        <p className="mt-3 text-muted-foreground">
          Sound is a pressure wave traveling through a medium such as air.
          Frequency counts how many complete cycles arrive each second; the
          unit is the hertz (Hz). Higher frequencies sound higher in pitch;
          lower frequencies sound lower. Amplitude (wave height) affects
          loudness and is independent of frequency.
        </p>
        <SoundWaveIllustration />
        <p className="mt-3 text-muted-foreground">
          Western equal temperament divides the octave into twelve equal
          semitones. With concert A4 fixed at 440 Hz, any MIDI note number{' '}
          <em>n</em> has frequency
        </p>
        <p className="mt-2 font-mono text-sm text-accent">
          f = 440 × 2<sup>((n − 69) / 12)</sup>
        </p>
        <p className="mt-3 text-muted-foreground">
          where 69 is the MIDI number for A4. Octave relationships follow
          powers of two: A3 = {EXAMPLES.a3Label} Hz, A4 = {EXAMPLES.a4Label}{' '}
          Hz, A5 = {EXAMPLES.a5Label} Hz. Middle C (C4) is about{' '}
          {EXAMPLES.c4Label} Hz; C5 is about {EXAMPLES.c5Label} Hz.
        </p>
        <div className={calloutClass}>
          Scientific pitch notation labels notes as letter + octave (for
          example A4). Octave numbers change at C, so B3 sits just below C4.
        </div>
      </section>

      <section id="nf-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the note frequency calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose the musical note name (sharps and flats included).</li>
          <li>Choose the octave (0–8). Default A4 is the 440 Hz reference.</li>
          <li>Select how many decimal places to show (0–6).</li>
          <li>Read the calculated frequency in hertz.</li>
          <li>Read the wavelength derived from λ = v / f.</li>
          <li>Change the wavelength unit (m, cm, mm, ft, or in) if needed.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Enharmonic spellings such as C♯ and D♭ share the same equal-tempered
          frequency. Changing the octave by one doubles or halves frequency
          while preserving the note letter.
        </p>
        <div className={tipClass}>
          Intermediate math stays full precision; only the displayed frequency
          and wavelength are rounded.
        </div>
      </section>

      <section id="nf-chart" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          The note frequency chart
        </h2>
        <p className="mt-3 text-muted-foreground">
          The table below is generated with the same formula as the calculator
          (A4 = 440 Hz). Values are shown to two decimal places in hertz across
          octaves 0–8.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[52rem] text-left text-sm">
            <thead className="bg-muted/60">
              <tr>
                <th className="sticky left-0 bg-muted/60 px-3 py-2">
                  Note / Octave
                </th>
                {OCTAVES.map((o) => (
                  <th key={o} className="px-2 py-2 text-right tabular-nums">
                    {o}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FREQUENCY_CHART.map((row) => (
                <tr key={row.noteId} className="border-t border-border">
                  <th className="sticky left-0 bg-white px-3 py-1.5 font-medium">
                    {row.noteLabel}
                  </th>
                  {row.cells.map((cell) => (
                    <td
                      key={`${row.noteId}-${cell.octave}`}
                      className="px-2 py-1.5 text-right tabular-nums text-muted-foreground"
                    >
                      {cell.label}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-muted-foreground">
          For A4, wavelength at {EXAMPLES.speed} m/s is about{' '}
          {EXAMPLES.a4WlLabel} m (displayed as 0.78 m at two decimals).
        </p>
      </section>

      <section id="nf-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...NF_FAQS]} />
        </div>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          {related.map((r) => (
            <li key={r.slug}>
              <Link
                href={`/tools/${r.slug}`}
                className="font-medium text-primary underline-offset-2 hover:underline"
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
