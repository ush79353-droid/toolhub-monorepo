import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { casLatencyNs } from './calculation';
import { RL_COMPARISON, RL_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function RamLatencyGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          This calculator converts CAS latency and effective DDR data rate into
          nanoseconds so you can compare kits fairly—without treating MT/s and
          MHz as the same unit.
        </p>
      </section>

      <section id="rl-function" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Function of random-access memory
        </h2>
        <p className="mt-3 text-muted-foreground">
          RAM holds working data for the CPU. Bandwidth moves bulk data;
          timings govern how quickly individual accesses start. Memory
          controllers, channels, and caches sit between software and DRAM.
        </p>
      </section>

      <section id="rl-memory-latency" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is memory latency?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Latency is wait time before useful data arrives. CAS latency (CL) is
          counted in clock cycles; converting to ns needs the memory clock.
          Lower CL alone is incomplete without frequency.
        </p>
      </section>

      <section id="rl-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          RAM latency formula
        </h2>
        <div className={formulaBox}>
          <p>
            <strong>latency_ns = (CL × 2000) / data_rate_MT/s</strong>
          </p>
          <p>Memory clock (MHz) ≈ data_rate / 2</p>
          <p>tCK (ns) = 1000 / clock_MHz · latency = CL × tCK</p>
          <p>
            DDR4-3200 CL16 → 16 × 2000 / 3200 ={' '}
            {casLatencyNs(16, 3200)} ns
          </p>
        </div>
      </section>

      <section id="rl-timings" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Memory timings</h2>
        <p className="mt-3 text-muted-foreground">
          Primary timings CL-tRCD-tRP-tRAS describe column access, RAS-to-CAS,
          precharge, and row active time. Command rate (1T/2T) affects command
          issue. Secondary timings exist beyond this calculator.
        </p>
      </section>

      <section id="rl-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is RAM latency?
        </h2>
        <p className="mt-3 text-muted-foreground">
          The ns figure here is theoretical CAS time—not a full system memory
          latency measurement. Controllers, ranks, prefetch, and software access
          patterns change what you observe in benchmarks.
        </p>
        <div className={calloutClass}>
          Identical CAS ns does not imply identical overall performance
          (bandwidth and architecture still differ).
        </div>
      </section>

      <section id="rl-compare" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          RAM latency comparison
        </h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-accent">
              <tr>
                <th className="px-3 py-2 font-semibold">Memory</th>
                <th className="px-3 py-2 font-semibold">CL</th>
                <th className="px-3 py-2 font-semibold">MT/s</th>
                <th className="px-3 py-2 font-semibold">CAS ns</th>
              </tr>
            </thead>
            <tbody>
              {RL_COMPARISON.map((row) => (
                <tr key={row.label} className="border-t border-border">
                  <td className="px-3 py-2 text-muted-foreground">
                    {row.label}
                  </td>
                  <td className="px-3 py-2">{row.cl}</td>
                  <td className="px-3 py-2">{row.mts}</td>
                  <td className="px-3 py-2 font-mono">
                    {casLatencyNs(row.cl, row.mts).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="rl-module" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Reading the memory module
        </h2>
        <p className="mt-3 text-muted-foreground">
          Labels like DDR4-3200 CL16-18-18-36 or DDR5-6000 CL30-36-36-76 encode
          generation, data rate, and primary timings. Actual training may settle
          looser timings than the sticker.
        </p>
      </section>

      <section id="rl-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the RAM latency calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select the DDR generation.</li>
          <li>Enter effective data rate (or clock with MHz/GHz).</li>
          <li>Enter CAS latency in cycles.</li>
          <li>Optionally add tRCD / tRP / tRAS.</li>
          <li>Read CAS latency in ns and related outputs.</li>
        </ol>
      </section>

      <section id="rl-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Worked examples</h2>
        <div className={formulaBox}>
          <p>A: DDR4-3200 CL16 → {casLatencyNs(16, 3200)} ns</p>
          <p>B: DDR4-3600 CL18 → {casLatencyNs(18, 3600)} ns</p>
          <p>C: DDR5-6000 CL30 → {casLatencyNs(30, 6000)} ns</p>
          <p>D: DDR5-6400 CL32 → {casLatencyNs(32, 6400)} ns</p>
        </div>
      </section>

      <section id="rl-why" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why is RAM latency important?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Latency-sensitive code (some games, compilers, DBs) can feel tighter
          timings. Bandwidth-heavy work may prefer higher MT/s even with higher
          CL. Never assume universal FPS gains from CL alone.
        </p>
      </section>

      <section id="rl-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...RL_FAQS]} />
        </div>
      </section>
    </article>
  );
}
