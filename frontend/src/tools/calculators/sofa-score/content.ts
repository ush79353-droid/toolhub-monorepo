import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SOFA_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What is the SOFA score?' },
  { id: 'variables', label: 'What variables are used?' },
  { id: 'interpret', label: 'How to interpret SOFA' },
  { id: 'sofa-faq', label: 'FAQs' },
];

export const SOFA_FAQS: readonly FAQItem[] = [
  {
    question: 'Is this original SOFA or a revised version?',
    answer:
      'This tool implements the original Vincent et al. SOFA strata (six domains, 0–4 each). It is distinct from qSOFA and from later modified SOFA variants.',
  },
];
