import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TIRADS_TOC: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'TI-RADS Calculator' },
  { id: 'what', label: 'What is ACR TI-RADS?' },
  { id: 'how', label: 'How points are assigned' },
  { id: 'levels', label: 'TR levels and size thresholds' },
  { id: 'tirads-faq', label: 'Frequently Asked Questions' },
];

export const TIRADS_FAQS: readonly FAQItem[] = [
  {
    question: 'Which TI-RADS version does this use?',
    answer:
      'American College of Radiology (ACR) TI-RADS 2017 (Tessler et al.). It is not EU-TIRADS or K-TIRADS.',
  },
  {
    question: 'Do echogenic foci points add together?',
    answer:
      'Yes. ACR instructs readers to select all applicable foci types and sum their points. “None or large comet-tail” is 0 and clears other foci selections here.',
  },
  {
    question: 'What happens with a total of 1 point?',
    answer:
      'ACR charts list TR2 at 2 points; an isolated 1-point total is uncommon and is managed here like TR2 (not suspicious / no FNA on the ACR chart).',
  },
  {
    question: 'Are nodule findings stored?',
    answer: 'No. Values stay in the browser session only.',
  },
];
