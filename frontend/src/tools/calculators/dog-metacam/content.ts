import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DOG_METACAM_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Dosing' },
  { id: 'faq', label: 'FAQ' },
];

export const DOG_METACAM_FAQS = [
  {
    question: 'What doses does this use?',
    answer:
      'Teaching labels: 0.2 mg/kg on day 1 and 0.1 mg/kg afterward. Solution volume divides by 0.5 or 1.5 mg/mL; tablets use Omni’s half-tablet chart.',
  },
  {
    question: 'Can I dose without a vet?',
    answer:
      'No. Metacam is a veterinary NSAID — this tool is educational only and is not a prescription.',
  },
] as const;
