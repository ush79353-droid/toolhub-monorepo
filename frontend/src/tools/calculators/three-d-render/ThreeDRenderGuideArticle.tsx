import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { EXAMPLES, TDR_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  {
    slug: '3d-printing-cost-calculator',
    label: '3D Printing Cost Calculator',
  },
  { slug: 'amdahls-law-calculator', label: "Amdahl's Law Calculator" },
  { slug: 'upload-time-calculator', label: 'Upload Time Calculator' },
  { slug: 'drone-flight-time-calculator', label: 'Drone Flight Time Calculator' },
  { slug: 'battery-capacity-calculator', label: 'Battery Capacity Calculator' },
] as const;

export function ThreeDRenderGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The 3D Render Calculator helps artists, TDs, and production managers
          estimate how long a frame-based render will take, how many machines
          are needed to hit a deadline, and what approximate electricity cost
          that farm window might incur.
        </p>
        <p className="mt-3 text-muted-foreground">
          Enter time per frame, frame count, and either machine count or a
          start/finish window. The engine normalizes times to seconds, applies
          integer frame distribution, and reports human-readable durations with
          deadline status.
        </p>
      </section>

      <section id="tdr-total-time" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do you calculate total rendering time?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Measure or estimate the time required to render one frame.</li>
          <li>Enter the total number of frames in the shot or sequence.</li>
          <li>Count the available equivalent rendering machines.</li>
          <li>Compute total workload as time per frame × frames.</li>
          <li>Divide workload by the number of machines.</li>
        </ol>
        <div className={formulaClass}>
          Total Render Time = (Time Per Frame × Number of Frames) / Number of
          Machines
        </div>
        <p className="mt-3 text-muted-foreground">
          Worked example: 10 minutes per frame × 600 frames ÷ 5 machines ={' '}
          {EXAMPLES.totalMinutes} minutes ({EXAMPLES.totalHours} hours /{' '}
          {EXAMPLES.totalHuman}). The calculator assumes frames are
          independently distributable and machines perform equally.
        </p>
        <div className={calloutClass}>
          Actual completion may differ because of frame complexity variance,
          network overhead, licensing, and uneven farm performance.
        </div>
      </section>

      <section id="tdr-max-frame" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is the maximum allowable time per frame to meet the deadline?
        </h2>
        <p className="mt-3 text-muted-foreground">
          When the deadline is fixed, rearrange the formula to find the slowest
          acceptable average frame time:
        </p>
        <div className={formulaClass}>
          Maximum Time Per Frame = (Available Rendering Time × Number of
          Machines) / Number of Frames
        </div>
        <p className="mt-3 text-muted-foreground">
          Example: 500 frames, 5 machines, and 10 hours (600 minutes) available
          yields a maximum of {EXAMPLES.maxFrameMinutes} minutes per frame.
          If your measured frame time exceeds that ceiling, reduce quality
          settings, add machines, or extend the deadline.
        </p>
      </section>

      <section id="tdr-machines" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How many machines do you need to meet the deadline?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Determine time per frame on a representative machine.</li>
          <li>Enter the number of frames.</li>
          <li>Set the available rendering window (finish − start).</li>
          <li>Compute total workload in the same time unit.</li>
          <li>Divide workload by available time.</li>
          <li>Round upward to the next whole machine.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Example: 12 minutes × 1,000 frames = 12,000 minutes of work in a
          600-minute window → {EXAMPLES.requiredMachines} machines. Fractional
          results always round up because you cannot deploy a fraction of a
          node for exclusive farm capacity planning.
        </p>
        <p className="mt-3 text-muted-foreground">
          Heterogeneous farms need performance normalization (for example,
          expressing each node as a fraction of a reference machine) before
          this integer count is meaningful.
        </p>
      </section>

      <section id="tdr-pixar" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How much time per frame did Pixar need to render Toy Story 3? — an
          example
        </h2>
        <p className="mt-3 text-muted-foreground">
          Feature animation pipelines are famous for multi-hour frames on
          complex lighting and character shots. Public marketing pieces and
          interviews sometimes quote wide ranges for average frame times; those
          figures are rarely a single verified constant across an entire film.
        </p>
        <p className="mt-3 text-muted-foreground">
          This section is educational, not a claim of Pixar’s internal
          telemetry. Use the calculator with your own timed frames: if a shot
          averages 2 hours per frame and you have 1,200 frames on 100
          equivalent machines, the idealized calendar time is (2 × 1,200) / 100
          = 24 hours of farm time before queues, failures, and reviews.
        </p>
        <div className={calloutClass}>
          Do not treat viral “studio X needed Y hours per frame” posts as
          authoritative inputs. Measure a representative frame on your target
          renderer and hardware.
        </div>
      </section>

      <section id="tdr-workload" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Rendering workload and machine distribution
        </h2>
        <p className="mt-3 text-muted-foreground">
          Total workload is the sum of frame times. With equal machines, frames
          are split as evenly as possible: for 1,003 frames on 10 machines,
          three machines render 101 frames and seven render 100. Completion
          follows the busiest machine (101 × time per frame), not a fractional
          average.
        </p>
        <p className="mt-3 text-muted-foreground">
          Render farms orchestrate that distribution automatically. The
          electricity panel multiplies combined kilowatts by operating hours and
          utilization to estimate kWh and cost — useful for budgeting, not for
          predicting the exact utility invoice.
        </p>
      </section>

      <section id="tdr-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...TDR_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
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
