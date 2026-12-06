import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const RADIATION_DOSE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is Annual Dose?' },
  { id: 'how', label: 'How It Adds Up' },
  { id: 'units', label: 'Units' },
  { id: 'limits', label: 'Limits' },
  { id: 'faq', label: 'FAQ' },
];

export const RADIATION_DOSE_FAQS = [
  {
    question: 'Why does the default total 287 mrem/year?',
    answer:
      'Default natural contributions are internal 240 + cosmic sea-level 26 + terrestrial 21 mrem/year, matching the Omni Radiation Dose Calculator baseline before personal extras.',
  },
  {
    question: 'How do mrem and mSv relate?',
    answer:
      '100 mrem = 1 mSv. Both express biological-effect oriented dose quantities used in radiation protection education.',
  },
  {
    question: 'Is this my cancer risk?',
    answer:
      'No. The calculator sums educational typical factors. It does not estimate individual cancer probability or replace occupational dosimetry.',
  },
] as const;
