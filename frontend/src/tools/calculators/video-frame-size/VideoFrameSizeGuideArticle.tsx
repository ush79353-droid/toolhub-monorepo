import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { EXAMPLES, VFR_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  {
    slug: 'video-file-size-calculator-by-format',
    label: 'Video File Size Calculator (by format)',
  },
  {
    slug: 'image-file-size-calculator',
    label: 'Image File Size Calculator',
  },
  {
    slug: 'resolution-scale-calculator',
    label: 'Resolution Scale Calculator',
  },
  {
    slug: 'pixels-to-print-size-calculator',
    label: 'Pixels to Print Size Calculator',
  },
  {
    slug: 'ppi-calculator-pixels-per-inch',
    label: 'PPI Calculator',
  },
] as const;

export function VideoFrameSizeGuideArticle() {
  const { frame, frameMb, oneMinMb, oneMinGb } = EXAMPLES;

  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="vfr-frame" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to calculate the video frame size?
        </h2>
        <p className="mt-3">
          A video frame is one still image in the sequence that creates motion.
          Uncompressed frame size depends on resolution (pixel count) and color
          depth (bits per pixel).
        </p>
        <div className={formulaClass}>
          FrameSize(bits) = W × H × CD
          <br />
          FrameSize(bytes) = W × H × CD / 8
        </div>
        <p className="mt-3 font-medium">Example — 1920 × 1080 · 24-bit</p>
        <div className={formulaClass}>
          Bits = 1920 × 1080 × 24 = 49,766,400
          <br />
          Bytes = 49,766,400 / 8 = {frame.toLocaleString('en-US')}
          <br />
          MB = {frameMb.toFixed(4)} MB
        </div>
        <div className={calloutClass}>
          Higher resolution or deeper color depth increases frame size
          linearly. Frame rate does not change one-frame size.
        </div>
      </section>

      <section id="vfr-video" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Calculating a video file size
        </h2>
        <p className="mt-3">
          Uncompressed video size multiplies one frame by how many frames you
          store:
        </p>
        <div className={formulaClass}>
          VideoSize = FrameSize × FPS × Duration
        </div>
        <p className="mt-3 font-medium">
          Example — 6.2208 MB/frame · 24 fps · 60 s
        </p>
        <div className={formulaClass}>
          VideoSize = 6.2208 × 24 × 60 = {oneMinMb.toFixed(3)} MB ≈{' '}
          {oneMinGb.toFixed(3)} GB
        </div>
        <p className="mt-3">
          Real deliveries use lossy/lossless codecs and are much smaller. For
          format/bitrate planning, use the{' '}
          <Link
            href="/tools/video-file-size-calculator-by-format"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Video File Size Calculator (by format)
          </Link>
          .
        </p>
      </section>

      <section id="vfr-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...VFR_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          {related.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/tools/${item.slug}`}
                className="font-medium text-primary underline-offset-2 hover:underline"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
