import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const VD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'vd-about', label: 'Voltage drop' },
  { id: 'vd-causes', label: 'Four major causes' },
  { id: 'vd-calc', label: 'Voltage drop calculation' },
  { id: 'vd-awg', label: 'Typical AWG wire sizes' },
  { id: 'vd-faq', label: 'FAQs' },
];

export const VD_FAQS: readonly FAQItem[] = [
  {
    question: 'What is voltage drop?',
    answer:
      'Voltage drop is the potential lost along a conductor due to resistance and reactance as current flows. Longer runs, smaller wire, and higher current increase drop.',
  },
  {
    question: 'Which mode should I use?',
    answer:
      'NEC data uses Chapter 9 Tables 8/9 impedance. Estimated resistance uses ρ·L/A when table sizes do not apply. Other accepts manufacturer R/X values.',
  },
  {
    question: 'Is 3% voltage drop required by the NEC?',
    answer:
      'No universal mandatory percentage applies to every circuit. Notes in the NEC discuss recommended limits as design guidance. This tool labels thresholds as informational only.',
  },
  {
    question: 'Why does three-phase use √3 instead of 2?',
    answer:
      'Balanced three-phase line-to-line drop uses √3 · I · L · (R cosφ + X sinφ). Single-phase two-wire circuits use the factor 2 for the go-and-return path.',
  },
];
