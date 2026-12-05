import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const RL_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'rl-function', label: 'Function of random-access memory' },
  { id: 'rl-memory-latency', label: 'What is memory latency?' },
  { id: 'rl-formula', label: 'RAM latency formula' },
  { id: 'rl-timings', label: 'RAM timings' },
  { id: 'rl-what', label: 'What is RAM latency?' },
  { id: 'rl-compare', label: 'RAM latency comparison' },
  { id: 'rl-module', label: 'Reading the memory module' },
  { id: 'rl-use', label: 'How to use the RAM latency calculator' },
  { id: 'rl-examples', label: 'Worked examples' },
  { id: 'rl-why', label: 'Why RAM latency is important' },
  { id: 'rl-faq', label: 'FAQs' },
];

export const RL_COMPARISON: readonly {
  label: string;
  cl: number;
  mts: number;
}[] = [
  { label: 'DDR4-2400 CL16', cl: 16, mts: 2400 },
  { label: 'DDR4-2666 CL16', cl: 16, mts: 2666 },
  { label: 'DDR4-3200 CL16', cl: 16, mts: 3200 },
  { label: 'DDR4-3600 CL18', cl: 18, mts: 3600 },
  { label: 'DDR4-3600 CL16', cl: 16, mts: 3600 },
  { label: 'DDR5-4800 CL40', cl: 40, mts: 4800 },
  { label: 'DDR5-5600 CL36', cl: 36, mts: 5600 },
  { label: 'DDR5-6000 CL30', cl: 30, mts: 6000 },
  { label: 'DDR5-6400 CL32', cl: 32, mts: 6400 },
];

export const RL_FAQS: readonly FAQItem[] = [
  {
    question: 'What is RAM latency?',
    answer:
      'Here it means theoretical CAS access time in nanoseconds: how long CL clock cycles take at the memory’s clock period.',
  },
  {
    question: 'How is RAM latency calculated?',
    answer:
      'latency_ns = (CL × 2000) / data_rate_MT/s, equivalent to CL × (1000 / clock_MHz) with clock = data_rate/2 for DDR.',
  },
  {
    question: 'What is CAS latency?',
    answer:
      'CL is the number of memory clock cycles between a column address strobe and first data. It is counted in cycles, not nanoseconds.',
  },
  {
    question: 'Is lower RAM latency better?',
    answer:
      'Lower CAS time can help latency-sensitive work, but bandwidth, ranks, and the memory controller also matter. Compare ns, not CL alone.',
  },
  {
    question: 'What is a good RAM latency?',
    answer:
      'Context-dependent. Many modern kits land near ~10–16 ns CAS. “Good” depends on platform, price, and whether you need capacity or bandwidth.',
  },
  {
    question: 'What is the difference between CL and nanoseconds?',
    answer:
      'CL is cycles. Nanoseconds = CL × tCK. Faster clocks shrink tCK, so higher CL can still match a lower-CL kit’s ns.',
  },
  {
    question: 'Does higher RAM frequency reduce latency?',
    answer:
      'Often yes for the same CL, because tCK shrinks. If CL rises with frequency, ns may stay similar.',
  },
  {
    question: 'Can DDR4 and DDR5 have the same CAS latency?',
    answer:
      'Yes in nanoseconds—e.g. DDR4-3200 CL16 and DDR5-6000 CL30 both ≈10 ns—while bandwidth and architecture still differ.',
  },
  {
    question: 'Is DDR5 always faster than DDR4?',
    answer:
      'Not universally. DDR5 usually offers higher bandwidth; CAS ns can be similar or higher. Workload decides the winner.',
  },
  {
    question: 'What does CL16 mean?',
    answer: 'Sixteen memory clock cycles of CAS delay.',
  },
  {
    question: 'What does CL30 mean?',
    answer: 'Thirty memory clock cycles of CAS delay (common on some DDR5 kits).',
  },
  {
    question: 'What is the difference between memory latency and bandwidth?',
    answer:
      'Latency is how soon the first data arrives; bandwidth is how much data can stream per second.',
  },
  {
    question: 'Can I improve RAM latency?',
    answer:
      'Sometimes via tighter XMP/EXPO timings or higher frequency with controlled CL—within motherboard/CPU limits and stability testing.',
  },
  {
    question: 'What are tRCD, tRP, and tRAS?',
    answer:
      'Primary timings: RAS-to-CAS delay, row precharge, and row active time—also measured in cycles and convertible to ns via tCK.',
  },
  {
    question: 'Does RAM latency affect gaming?',
    answer:
      'Sometimes modestly in CPU-bound scenarios. Gains are workload- and platform-specific—not guaranteed from CL alone.',
  },
];
