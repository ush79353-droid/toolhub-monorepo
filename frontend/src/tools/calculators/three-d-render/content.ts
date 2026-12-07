import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  calculateMaxTimePerFrameSeconds,
  calculateRequiredMachines,
  calculateTotalRenderSeconds,
  formatHumanDuration,
  secondsToUnit,
  timeToSeconds,
} from './calculation';

export const TDR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'tdr-total-time',
    label: 'How do you calculate total rendering time?',
  },
  {
    id: 'tdr-max-frame',
    label:
      'What is the maximum allowable time per frame to meet the deadline?',
  },
  {
    id: 'tdr-machines',
    label: 'How many machines do you need to meet the deadline?',
  },
  {
    id: 'tdr-pixar',
    label:
      'How much time per frame did Pixar need to render Toy Story 3? — an example',
  },
  { id: 'tdr-workload', label: 'Rendering workload and machine distribution' },
  { id: 'tdr-faq', label: 'FAQs' },
];

const tpf10 = timeToSeconds(10, 'minutes');
const exampleTotalSec = calculateTotalRenderSeconds(tpf10, 600, 5);
const exampleMaxSec = calculateMaxTimePerFrameSeconds(
  timeToSeconds(600, 'minutes'),
  5,
  500,
);
const exampleMachines = calculateRequiredMachines(
  timeToSeconds(12, 'minutes'),
  1_000,
  timeToSeconds(600, 'minutes'),
);

export const EXAMPLES = {
  totalMinutes: secondsToUnit(exampleTotalSec, 'minutes'),
  totalHours: secondsToUnit(exampleTotalSec, 'hours'),
  totalHuman: formatHumanDuration(exampleTotalSec),
  maxFrameMinutes: secondsToUnit(exampleMaxSec, 'minutes'),
  requiredMachines: exampleMachines,
};

export const TDR_FAQS: readonly FAQItem[] = [
  {
    question:
      'How much time did it take to render the black hole in Interstellar?',
    answer:
      'Public commentary describes the Interstellar black-hole shots as extremely compute-heavy, with long per-frame times on studio render infrastructure. Exact wall-clock and farm utilization figures vary by source and shot. Treat viral “X hours per frame” claims cautiously; use this calculator with your own measured frame times instead of unverified headlines.',
  },
  {
    question: 'Does rendering with multiple computers lower the rendering time?',
    answer:
      'Yes for frame-independent workloads: distributing N frames across M identical machines reduces calendar time roughly by the factor N/M (completion follows the busiest machine after integer distribution). Shared resources, licensing, network I/O, and interdependent simulation caches can reduce that speedup.',
  },
  {
    question: 'How can I speed up 3D animation rendering?',
    answer:
      'Common levers include stronger CPUs/GPUs, leaner geometry and textures, simpler lighting/sampling, denoising, progressive/proxy workflows, GPU renderers where appropriate, and render-farm parallelism. Always re-measure time per frame after material changes.',
  },
  {
    question: 'How do I calculate total rendering time?',
    answer:
      'Convert time per frame to seconds, multiply by frame count for total workload, then divide by the number of equivalent machines: Total = (T × N) / M. Convert the result back to hours or days for planning.',
  },
  {
    question: 'How many machines do I need for my rendering project?',
    answer:
      'Divide total workload by the available deadline window, then round UP to the next whole machine. Example: 12,000 minutes of work in 600 minutes requires 20 machines.',
  },
  {
    question: 'Does the number of frames affect rendering time?',
    answer:
      'Linearly for independent frames: doubling frames doubles workload if time per frame stays constant. Sequence length at a fixed frame rate is frames ÷ fps.',
  },
  {
    question: 'Does a more powerful computer reduce rendering time?',
    answer:
      'Usually yes for the same scene, but gains depend on whether the job is CPU-, GPU-, memory-, or I/O-bound. Measure a representative frame on the target hardware rather than assuming a linear upgrade factor.',
  },
  {
    question: 'How do I calculate rendering electricity costs?',
    answer:
      'Convert machine power to kilowatts, multiply by machine count, operating hours, and utilization, then multiply by your price per kWh. The result is an estimate — PSU efficiency, idle draw, cooling, and load variance all change the bill.',
  },
  {
    question: 'What is a render farm?',
    answer:
      'A render farm is a pool of networked machines that distribute rendering jobs—often one or more frames per node—so a project finishes sooner than on a single workstation. Cloud burst rendering is a rented variant of the same idea.',
  },
];
