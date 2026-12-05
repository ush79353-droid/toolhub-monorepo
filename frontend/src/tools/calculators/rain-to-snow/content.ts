import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const RTS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'rts-ratio', label: 'Rain to snow ratio' },
  { id: 'rts-conversion', label: 'Rain to snow conversion' },
  { id: 'rts-forecast', label: 'Is it going to rain or snow today?' },
  { id: 'rts-temp', label: 'What temperature does rain turn to snow?' },
  {
    id: 'rts-inch',
    label: 'How many inches of snow are equal to one inch of rain?',
  },
  { id: 'rts-faq', label: 'FAQs' },
];

export const RATIO_TABLE: readonly { ratio: string; meaning: string }[] = [
  { ratio: '5:1', meaning: 'Very wet, dense snow' },
  { ratio: '8:1', meaning: 'Wet snow' },
  { ratio: '10:1', meaning: 'Common reference estimate' },
  { ratio: '12:1', meaning: 'Moderate snow' },
  { ratio: '15:1', meaning: 'Relatively dry snow' },
  { ratio: '20:1', meaning: 'Very light, fluffy snow' },
];

export const RTS_FAQS: readonly FAQItem[] = [
  {
    question: 'At what temperature does rain turn to snow?',
    answer:
      'Precipitation type depends on the temperature profile through the atmosphere, not only the ground temperature. Snow can reach the surface slightly above freezing if the melting layer is shallow.',
  },
  {
    question: 'How many inches of snow are equal to one inch of rain?',
    answer:
      'A common reference is about 10 inches of snow per inch of liquid-equivalent precipitation (10:1), but real ratios often range from roughly 5:1 to 20:1 or beyond.',
  },
  {
    question: 'Is it going to rain or snow today?',
    answer:
      'This calculator estimates snow depth from the precipitation and ratio you supply. It does not provide a live weather forecast.',
  },
  {
    question: 'What is a snow-to-liquid ratio?',
    answer:
      'It is the estimated snowfall depth produced per unit depth of liquid-equivalent precipitation (for example 10:1 means 10 units of snow per 1 unit of liquid).',
  },
  {
    question: 'Does colder weather always produce more snow?',
    answer:
      'Colder air often favors lighter snow (higher ratios), but moisture, lift, and crystal habit also matter. Cold dry air can produce little accumulation.',
  },
  {
    question: 'How much snow will 1 inch of rain produce?',
    answer:
      'At 5:1 ≈ 5 in snow; at 10:1 ≈ 10 in; at 20:1 ≈ 20 in—illustrative estimates only.',
  },
  {
    question: 'What is considered a normal snow-to-liquid ratio?',
    answer:
      '10:1 is a widely used general estimate, not a universal constant for every storm.',
  },
  {
    question: 'Why is wet snow heavier than dry snow?',
    answer:
      'Wet snow holds more liquid water per unit volume, so density is higher and the snow-to-liquid ratio is typically lower.',
  },
];
