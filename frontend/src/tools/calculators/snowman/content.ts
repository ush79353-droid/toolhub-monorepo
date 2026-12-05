import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SNOWMAN_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'snowman-phenomenon', label: 'Snowman-building phenomenon' },
  { id: 'snowman-how', label: 'How to use this snowman calculator' },
  {
    id: 'snowman-shape',
    label: 'Optimal snowman shape: Why is it always spheres?',
  },
  {
    id: 'snowman-proportion',
    label: 'Mathematically perfect snowman proportion',
  },
  { id: 'snowman-snow-type', label: 'Best snow type for building a snowman' },
  {
    id: 'snowman-weight',
    label: 'Snowman weight and volume calculations',
  },
  { id: 'snowman-survival', label: "Snowman's survival time" },
  { id: 'snowman-faq', label: 'FAQs' },
];

export const SNOWMAN_FAQS: readonly FAQItem[] = [
  {
    question: 'How much snow do you need to build a snowman?',
    answer:
      'Sum the volumes of the sphere snowballs (V=πD³/6 each). Compare that required volume with available snow ≈ area × depth. Compaction and packing losses can raise real needs.',
  },
  {
    question: 'What is the best snow for building a snowman?',
    answer:
      'Slightly damp snow that packs usually works better than dry powder. Preset densities here (≈10 / 110 / 260 kg/m³) are illustrative—local snow varies widely.',
  },
  {
    question: 'What is the ideal snowman ball ratio?',
    answer:
      'Design choices like 1:2:3 or 3:5:8 (small→large) look balanced. They are aesthetic proportions, not physics laws. Custom ratios are supported.',
  },
  {
    question: 'Why do snowmen usually have three balls?',
    answer:
      'Three spheres give a familiar silhouette and a stable large base with a smaller head. Two-ball builds are valid and supported here.',
  },
  {
    question: 'How do you calculate the volume of a snowball?',
    answer:
      'Treat it as a sphere: V = (4/3)πr³ = πD³/6. This calculator sums discrete spheres and does not subtract overlapping contact volumes.',
  },
  {
    question: 'How heavy is a snowman?',
    answer:
      'Mass ≈ density × total volume. With denser settled snow, mass rises quickly even if size stays the same.',
  },
  {
    question: 'How long does a snowman last?',
    answer:
      'It depends on temperature, sun, wind, size, and humidity. This tool only offers a qualitative melt-risk band—not a guaranteed survival clock.',
  },
  {
    question: 'Does snow density affect snowman weight?',
    answer:
      'Yes. Mass scales linearly with density for a fixed geometry. Doubling density doubles mass.',
  },
  {
    question: 'Can you build a snowman with two snowballs?',
    answer:
      'Yes. Select two balls; ratios become a two-part small:large pair (from presets or custom).',
  },
  {
    question: 'What temperature is best for building a snowman?',
    answer:
      'Near-freezing conditions with packable snow are often practical. Far below freezing can make powdery snow; well above freezing melts structure quickly.',
  },
  {
    question: 'What is the golden ratio for a snowman?',
    answer:
      'People sometimes cite Fibonacci-like 3:5:8 stacks for visual appeal. It is a design motif, not a required scientific constant.',
  },
  {
    question: 'How do you calculate the height of a snowman?',
    answer:
      'For stacked spheres, total height ≈ sum of diameters (decorative hats excluded). Contact flattening can shorten real height slightly.',
  },
];
