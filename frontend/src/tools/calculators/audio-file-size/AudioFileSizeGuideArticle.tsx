import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  calculatePcmAudioSize,
  formatFileSize,
} from './calculation';
import {
  AFS_FAQS,
  COMPARISON_ROWS,
  comparisonBitRate,
  comparisonMinuteMb,
} from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const tipClass =
  'mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/20 px-4 py-3 font-mono text-sm text-accent';

const cd = calculatePcmAudioSize({
  bitDepthOption: 16,
  sampleRateHz: 44100,
  durationSeconds: 60,
  channels: 2,
  unitSystem: 'decimal',
});
const cdBinary = formatFileSize(cd.totalBytes, 'binary');

export function AudioFileSizeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Digital audio settings decide how much storage a recording consumes.
          This calculator estimates uncompressed PCM size and bit rate from bit
          depth, sample rate, duration, and channel count—so you can plan disk
          space before recording or exporting.
        </p>
        <div className={calloutClass}>
          CD-quality minute: {cd.bitRateLabel} · {cd.fileSizeLabel} (decimal) ·{' '}
          {cdBinary} (binary).
        </div>
      </section>

      <section id="afs-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is a digital audio file?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Analog sound is a continuous pressure wave. Digital audio samples that
          wave at a fixed rate and stores each amplitude with a fixed number of
          bits (quantization). The resulting stream of samples—often one stream
          per channel—is what PCM formats like WAV and AIFF keep nearly raw.
        </p>
        <div className="mt-4 rounded-xl border border-border bg-muted/15 p-4">
          <svg
            viewBox="0 0 420 140"
            className="h-auto w-full text-accent"
            role="img"
            aria-label="Diagram of an analog waveform with discrete sample points and quantized levels"
          >
            <text x="8" y="16" className="fill-current text-[11px]">
              Analog wave → samples → quantized levels
            </text>
            <path
              d="M20 70 C 50 20, 80 120, 110 70 S 170 20, 200 70 S 260 120, 290 70 S 350 20, 400 70"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              opacity="0.35"
            />
            {[40, 80, 120, 160, 200, 240, 280, 320, 360].map((x, i) => {
              const y = 70 + Math.sin(i * 0.9) * 35;
              const q = Math.round(y / 10) * 10;
              return (
                <g key={x}>
                  <line
                    x1={x}
                    y1={20}
                    x2={x}
                    y2={120}
                    stroke="currentColor"
                    strokeWidth="0.5"
                    opacity="0.15"
                  />
                  <circle cx={x} cy={y} r="3" className="fill-primary" />
                  <rect
                    x={x - 4}
                    y={q - 4}
                    width="8"
                    height="8"
                    className="fill-sky-500/70"
                  />
                </g>
              );
            })}
            <text x="8" y="134" className="fill-current text-[10px] opacity-70">
              Dots = sample times · squares = quantized amplitudes
            </text>
          </svg>
        </div>
      </section>

      <section id="afs-sampling" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Sound sampling — What is bit depth in audio?
        </h2>
        <h3 className="mt-4 text-base font-semibold text-accent">Sample rate</h3>
        <p className="mt-2 text-muted-foreground">
          Sample rate is how many amplitude readings are taken per second per
          channel, measured in hertz (Hz) or kilohertz (kHz). Common rates
          include 44.1 kHz (CD), 48 kHz (video), and higher rates such as 96 kHz
          or 192 kHz. The Nyquist–Shannon theorem says a rate of 2B samples/s can
          represent bandwidth B—so 44.1 kHz targets content up to about 22.05 kHz.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">Bit depth</h3>
        <p className="mt-2 text-muted-foreground">
          Bit depth is bits stored per sample: 8, 16, 24, or 32 (including 32-bit
          float PCM, which still occupies 32 bits per sample on disk). More bits
          mean finer quantization steps and higher theoretical dynamic range, and
          they scale uncompressed size linearly. Higher depth or rate does not
          automatically guarantee a better listening experience.
        </p>
      </section>

      <section id="afs-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Audio file size calculation formula and how to calculate audio file
          sizes
        </h2>
        <div className={formulaClass}>
          File Size (bits) = Bit Depth × Sample Rate × Duration × Channels
        </div>
        <div className={formulaClass}>
          File Size (bytes) = (Bit Depth × Sample Rate × Duration × Channels) / 8
        </div>
        <div className={formulaClass}>
          Bit Rate = Bit Depth × Sample Rate × Channels
        </div>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong className="text-accent">Bit depth</strong> — bits per sample.
          </li>
          <li>
            <strong className="text-accent">Sample rate</strong> — samples per
            second (Hz).
          </li>
          <li>
            <strong className="text-accent">Duration</strong> — seconds of audio.
          </li>
          <li>
            <strong className="text-accent">Channels</strong> — mono=1, stereo=2,
            5.1=6, 7.1=8.
          </li>
        </ul>
        <div className={tipClass}>
          Divide by 8 only when converting bits to bytes. Never treat kbps as
          KB/s without converting bits↔bytes.
        </div>
      </section>

      <section id="afs-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Sample calculation of audio file size
        </h2>
        <p className="mt-3 text-muted-foreground">
          Inputs: 16-bit · 44,100 Hz · 60 s · 2 channels (stereo).
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 font-mono text-sm text-muted-foreground">
          <li>16 × 44,100 × 60 × 2 = {cd.totalBits.toLocaleString()} bits</li>
          <li>
            {cd.totalBits.toLocaleString()} / 8 ={' '}
            {cd.totalBytes.toLocaleString()} bytes
          </li>
          <li>
            Decimal: {cd.totalBytes.toLocaleString()} / 1,000,000 ={' '}
            {cd.fileSizeLabel}
          </li>
          <li>Binary: ≈ {cdBinary}</li>
          <li>
            Bit rate: 16 × 44,100 × 2 = {cd.bitRateBps.toLocaleString()} bps ={' '}
            {cd.bitRateLabel}
          </li>
        </ol>
      </section>

      <section id="afs-compare" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Audio file size comparison table
        </h2>
        <p className="mt-3 text-muted-foreground">
          Bit rates are continuous; the one-minute column uses decimal MB for a
          60-second PCM estimate.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">Configuration</th>
                <th className="px-3 py-2 font-semibold">Bit rate</th>
                <th className="px-3 py-2 font-semibold">1 minute (decimal)</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.label} className="border-b border-border">
                  <td className="px-3 py-2 text-accent">{row.label}</td>
                  <td className="px-3 py-2 font-mono text-xs">
                    {comparisonBitRate(row.depth, row.rate, row.ch)}
                  </td>
                  <td className="px-3 py-2 font-mono text-xs">
                    {comparisonMinuteMb(row.depth, row.rate, row.ch)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={calloutClass}>
          Related tools:{' '}
          <Link
            href="/tools/byte-conversion-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Byte Conversion Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/mb-to-gb-converter"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            MB to GB Converter
          </Link>
          {' · '}
          <Link
            href="/tools/streaming-bitrate-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Streaming Bitrate Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/upload-time-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Upload Time Calculator
          </Link>
        </div>
      </section>

      <section id="afs-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...AFS_FAQS]} />
        </div>
      </section>
    </article>
  );
}
