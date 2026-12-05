import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'pd-what', label: 'What is propagation delay?' },
  { id: 'pd-how', label: 'How do you calculate propagation delay?' },
  { id: 'pd-examples', label: 'Propagation delay calculator example' },
  { id: 'pd-why', label: 'Why does propagation delay matter?' },
];

export const PD_FAQS: readonly FAQItem[] = [
  {
    question: 'What is propagation delay?',
    answer:
      'The one-way time for an electromagnetic signal to travel a distance through a medium: t = d / v with v = c × VF.',
  },
  {
    question: 'Is propagation delay the same as latency?',
    answer:
      'No. Latency also includes transmission, processing, and queuing delay. Propagation delay is only the medium flight time.',
  },
  {
    question: 'What is velocity factor?',
    answer:
      'VF = v / c, the fraction of the vacuum speed of light that waves travel in the cable or dielectric. Typical coax VF values are ~0.66–0.85.',
  },
  {
    question: 'Why do material presets differ?',
    answer:
      'Dielectric constant and cable construction change VF. Presets are typical engineering approximations—use manufacturer data when available.',
  },
  {
    question: 'Can velocity factor exceed 1?',
    answer:
      'Not for conventional passive media. This calculator rejects VF > 1.',
  },
];
